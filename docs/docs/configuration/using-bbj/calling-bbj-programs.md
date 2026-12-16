---
title: Calling BBj programs
sidebar_position: 5
description: Call existing BBj programs from webforJ with BBjInterpreter, set their PREFIX, keep calls on the right thread, and decide when an external BBj process fits better.
---

Each browser session of a webforJ app runs on its own BBj interpreter thread. That's also true in a [standalone WAR](./standalone-war) and in [Spring Boot](./spring-boot). Java code on that thread can call a BBj program like the `CALL` verb does, pass arguments, and read the values the program returns. This reuses validated business logic without rewriting it, as long as the program can run without a screen or console.

## Calling a program {#calling-a-program}

[`BBjInterpreter.call()`](https://documentation.basis.cloud/BASISHelp/WebHelp/bbjobjects/BBjInterpreter/BBjInterpreter_call.htm) runs a program with the given arguments. It returns a list with every argument after the call, in the order of the program's `ENTER` statement, so output arguments are read from the list:

```bbj title="greet.bbj"
enter name$, greeting$
greeting$ = "Hello, " + name$
exit
```

```java
BBjInterpreter interpreter = Environment.getCurrent().getBBjAPI().getInterpreter();
List<Object> result = interpreter.call("greet.bbj", "World", "");
String greeting = (String) result.get(1);
```

`call()` throws a `BBjException` when the program can't be found or ends with an error. Treat that as a failure of the operation, and don't fall back to a default value.

## Setting the `PREFIX` {#setting-the-prefix}

The webforJ app runs with the built-in `config.bbx` of the engine, which sets no `PREFIX`. A call by bare name then fails with `Missing file greet.bbj`, even when the program exists. You can't replace that `config.bbx`, and `BBjInterpreter.eval()` evaluates expressions only, so it can't run the `PREFIX` verb. Call a small program by absolute path instead, once per session:

```bbj title="setpfx.bbj"
enter prefix$
prefix prefix$
exit
```

The `PREFIX` stays set for the interpreter of the session, so the bootstrap belongs in `onWillRun()` of the [`App`](/docs/advanced/lifecycle-listeners) class, which runs on that interpreter before the first view:

```java
@Routify(packages = "com.example.views")
public class Application extends App {

  @Override
  protected void onWillRun() {
    String home = System.getenv("BBJ_APP_HOME");
    try {
      Environment.getCurrent().getBBjAPI().getInterpreter()
          .call(home + "/progs/setpfx.bbj", home + "/progs/");
    } catch (BBjException e) {
      throw new IllegalStateException("Could not set the BBj PREFIX", e);
    }
  }
}
```

Later calls in that session then find programs by bare name. Each session has its own interpreter, so every session runs the bootstrap. When you call only a few programs that sit next to each other, an [adapter](#wrapping-a-program-in-an-adapter) that sets its own `PREFIX` avoids the bootstrap. Set other session state the program tree expects, such as global strings, in the same program.

## Calling from the right thread {#calling-from-the-right-thread}

`BBjInterpreter` methods work only on the thread of the interpreter that created the `BBjAPI`. Called from any other thread, such as a `CompletableFuture` or a Spring `@Async` method, they fail with:

```text
BBjException: Attempting to invoke method on BBjObject in a process other than the one in which it was created
```

Do slow work that doesn't need the interpreter, such as a JDBC query, on a worker thread, and hand the result back with [`Environment.runLater()`](/docs/advanced/asynchronous-updates). The task given to `runLater()` runs on the interpreter of the session, so it can call BBj programs and update components:

```java
Environment env = Environment.getCurrent();
BBjInterpreter interpreter = env.getBBjAPI().getInterpreter();

CompletableFuture.supplyAsync(() -> loadCustomerName(customerId))
    .thenAccept(name -> Environment.runLater(env, () -> {
      try {
        List<Object> result = interpreter.call("greet.bbj", name, "");
        greetingLabel.setText((String) result.get(1));
      } catch (BBjException e) {
        greetingLabel.setText("The greeting isn't available.");
      }
    }));
```

A call through `runLater()` still blocks the session while the program runs. Keep such programs short, and see [Asynchronous work and writes](./async-and-writes) for the rest of the pattern.

## Making a program safe to call {#making-a-program-safe-to-call}

Programs written for a terminal or a BBj GUI often assume things that aren't true in a webforJ session. Before calling one, check and wrap it:

- **No console or screen input**: `INPUT`, menus, message boxes, and error handlers that wait for a key stop the session. Give the program a mode without them, or wrap the logic in a new program.
- **A clear contract**: define the type and order of the arguments, what a normal return looks like, and how errors come back, for example as a status argument rather than a message on the screen. An [adapter](#wrapping-a-program-in-an-adapter) is the usual place for that contract.
- **Dependencies**: list the `config.bbx` settings, `PREFIX` folders, `ALIAS` devices, global strings, files, and Java classes the program uses, and provide them to the session. Check paths, case, and permissions as the account that runs the server.
- **Compile with the target version**: tokenized programs from older BASIS products aren't always readable by a newer runtime, and the other way round. See [converting to BBj](https://documentation.basis.cloud/BASISHelp/WebHelp/usr/converting_to_bbj_from_earlier_versions_of_basis_products.htm).

## Wrapping a program in an adapter {#wrapping-a-program-in-an-adapter}

Instead of calling a legacy program directly, call a small adapter program written for webforJ. The adapter keeps the legacy program unchanged and gives Java a fixed contract. Take this legacy program, which fails with a division error when the balance is zero:

```bbj title="creditrating.bbj"
rem Legacy credit rating, written without error handling
rem Arguments: balance (in), overdue (in), rating$ (out)
enter balance, overdue, rating$
share = overdue / balance
rating$ = "C"
if share < 0.3 then rating$ = "B"
if share < 0.1 then rating$ = "A"
exit
```

The adapter calls it and turns every outcome into a status:

```bbj title="rating-adapter.bbj"
rem Call-safe adapter for creditrating.bbj
rem Arguments: balance (in), overdue (in), rating$ (out), status$ (out: OK or ERROR: text)
enter balance, overdue, rating$, status$
old_opts$ = opts
old_prefix$ = pfx
seterr failed

rem Clear bit $08 of byte 1, so errors in called programs reach seterr, not the console
new_opts$ = old_opts$
new_opts$(1, 1) = and(new_opts$(1, 1), $f7$)
setopts new_opts$

rem Put the folder of this adapter in front of the PREFIX
here$ = pgm(-2)
p = pos("/"=here$, -1)
if pos("\"=here$, -1) > p then p = pos("\"=here$, -1)
prefix here$(1, p) + " " + old_prefix$

call "creditrating.bbj", balance, overdue, rating$
gosub restore_state
status$ = "OK"
exit

failed:
seterr 0
status$ = "ERROR: " + errmes(-1) + " (error " + str(err) + ")"
gosub restore_state
exit

restore_state:
prefix old_prefix$
setopts old_opts$
return
```

- **It finds its own programs.** `pgm(-2)` returns the path of the running program, so the adapter puts its own folder in front of the `PREFIX` and calls the legacy program by bare name. No session bootstrap is needed for programs next to the adapter.
- **It reports errors as data.** `seterr` catches errors from the adapter and from the programs it calls. For a zero balance, Java gets `ERROR: Division by zero (error 40)` in `status$` instead of a `BBjException`.
- **It controls how errors travel.** The built-in `config.bbx` of the engine sets bit `$08` of the first `SETOPTS` byte, which enables [console mode in public programs](https://documentation.basis.cloud/BASISHelp/WebHelp/commands/setopts_verb.htm). With that bit set, an error in a called program can break to the console instead of reaching the `seterr` of the caller. In a BBxServlet, the request then fails with `500 Servlet Unavailable` and the log shows `Error caused drop to console`. The adapter clears the bit while it runs.
- **It restores what it changes.** The adapter puts back the `PREFIX` and the options before it returns, so repeated calls don't change the session. Do the same for global strings and open channels.

On the Java side, treat anything other than the documented success value as a failure:

```java
public String rate(BigDecimal balance, BigDecimal overdue) throws BBjException {
  BBjInterpreter interpreter = Environment.getCurrent().getBBjAPI().getInterpreter();
  List<Object> result = interpreter.call(adapter, balance, overdue, "", "");
  String status = (String) result.get(3);
  if (!"OK".equals(status)) {
    throw new CreditRatingException(status);
  }
  return (String) result.get(2);
}
```

`adapter` is the absolute path of `rating-adapter.bbj`, built from the configuration and checked with `Files.isRegularFile()` once at startup. Never let user input choose the program.

## In-process call or external process {#in-process-call-or-external-process}

An in-process call is the right choice for short programs that read or compute. Run a separate BBj process, through the BBj launcher of a BBj installation, when the program runs long, needs a complete BBj installation with its own `config.bbx`, or must keep running when the browser session ends. In that case:

- Start it with an argument list, never through a shell command string.
- Read its standard output and error, and limit how long it runs and how much it may write.
- Give each run its own working files and a correlation ID, and confirm success with a completion record, not only the exit code.
- After a timeout that may have happened after a write, treat the result as unknown and check it before running again.

See [BBj command line options](https://documentation.basis.cloud/BASISHelp/WebHelp/usr/BBj_Components/BBjServices/Thin_Client/running_from_the_command_line.htm) and [session-specific classpaths](https://documentation.basis.cloud/BASISHelp/WebHelp/usr/BBj_Components/BBjServices/sessionspecific_classpath.htm).
