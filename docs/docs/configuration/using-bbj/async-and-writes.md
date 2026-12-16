---
title: Asynchronous work and writes
sidebar_position: 7
description: Keep a webforJ screen responsive while it waits for BBj, discard stale results, and design writes to BBj data so that an interrupted write can be recovered instead of repeated.
---

BBj data and programs often sit behind a slower path than the UI expects: a shared BBjServices, a large file, a legacy program. This page covers how to wait for them without blocking a session, and how to write to them without creating duplicates when something fails halfway.

## Keep the screen responsive {#keep-the-screen-responsive}

Build and show the screen first, then load slow data. Code that runs in a constructor or a route event runs on the session thread, so moving a blocking call there still blocks the screen.

- **Load on a worker, update on the session.** Run JDBC queries on a bounded executor or a Spring `@Async` method, and hand the result back with [`Environment.runLater()`](/docs/advanced/asynchronous-updates). Capture the `Environment` on the session thread and pass it to `runLater()`. Never wait for an unfinished future on the session thread.
- **BBj calls stay on the session.** [`BBjInterpreter`](./calling-bbj-programs#calling-from-the-right-thread) works only on the thread of the session, so a program call belongs inside the `runLater()` task, not on the worker.
- **Show every state.** Show loading, ready, empty, and failed states. Keep navigation and unrelated fields usable, and enable actions that depend on the data only when the data for the current input has arrived.
- **Discard stale results.** When the user changes the selection, resets the form, or leaves the page, a result that's still on its way belongs to the old request. Check that it still matches before you show it. A JDBC driver may not stop at once when a task is canceled, so the check on delivery matters more than the cancellation.

```java
private final ExecutorService executor = Executors.newSingleThreadExecutor();
private final AtomicLong currentRequest = new AtomicLong();

private void load(String lastNamePrefix) {
  long request = currentRequest.incrementAndGet();
  Environment env = Environment.getCurrent();
  status.setText("Loading customers…");
  CompletableFuture.supplyAsync(() -> query(lastNamePrefix), executor)
      .whenComplete((list, error) -> Environment.runLater(env, () -> {
        if (request != currentRequest.get()) {
          return;
        }
        if (error != null) {
          LOGGER.log(System.Logger.Level.ERROR, "Loading customers failed", error);
          status.setText("The customers couldn't be loaded.");
        } else {
          table.setItems(list);
          status.setText(switch (list.size()) {
            case 0 -> "No customer matches.";
            case 1 -> "1 customer";
            default -> list.size() + " customers";
          });
        }
      }));
}
```

A search field calls `load()` through a [`Debouncer`](/docs/advanced/debouncing), so typing doesn't send one query per key. Shut the executor down in `onDidDestroy()` of the view.

- **Spare the shared server.** Debounce search fields, reuse lists that are already loaded, page through large results, and avoid one query per row. Measure the time to the first screen and the time to the data separately. Set pool sizes, query timeouts, and socket timeouts from measured load. An asynchronous UI doesn't make the database faster.
- **Scope state correctly.** Keep state for one window out of singletons, and validate input again in the Java service, not only in the form. See [Spring scopes](/docs/integrations/spring/scopes).

## Design writes for recovery {#design-writes-for-recovery}

A legacy BBj workflow often writes to several keyed files, counters, and external systems in one step. A transaction annotation in Java doesn't make those writes atomic. Before you design a write, list every file, key, counter, and side effect the workflow touches, and check which tables support transactions or locking.

Then make every write recoverable. These states belong to your app, not to BBj or webforJ:

| State | Meaning | Safe next action |
| --- | --- | --- |
| Started | The intent is saved, the outcome isn't known yet. | After an interruption, keep the intent and hold related writes until the outcome is clear. |
| Rejected | There is proof that nothing was written. | Retry with the same request ID and input, or start a new request for changed input. |
| Committed | A receipt matching the request is confirmed and saved. | Reuse the receipt. A failed refresh or download is no reason to write again. |
| Review required | Something may have been written, but the outcome is unclear. | Compare native logs and the records before and after. Don't retry on your own. |

- Check authorization, the version and units of the input, and the identity of the operator before the write.
- Save a stable request ID and the intent before calling the native operation, and check afterward that the receipt matches that request.
- Keep this recovery data in a protected, persistent location, and test its locking and atomic writes on the target file system.
- When more than one process can write the same data, find out how they coordinate.
- Never delete an unresolved record or restore old recovery data only to make a button usable again.
- Don't stop a running native write because a browser tab closed.
