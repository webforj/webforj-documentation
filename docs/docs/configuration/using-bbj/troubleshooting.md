---
title: Troubleshooting
sidebar_position: 8
description: Error messages and symptoms when a webforJ app uses BBj, with where to look first, and a checklist before releasing such an app.
---

## Messages and symptoms {#messages-and-symptoms}

| Symptom | Cause and fix |
| --- | --- |
| `/` answers `404` after you added a BBxServlet or DWC program | With more than one app configured, the engine picks no default. Set `basis.defaultpath = "webforj"`, see [Root path](./standalone-war#root-path). |
| `NoClassDefFoundError: org/eclipse/jetty/util/MultiMap` on a BBxServlet request | `jetty-util` is missing from the WAR. See [Jetty utilities](./standalone-war#jetty-utilities). |
| A BBxServlet request returns the webforJ page in Spring Boot | BBxServlets are under `/webforjServlet/<name>`. See [BBxServlet URLs](./spring-boot#bbxservlet-urls). |
| A BBxServlet answers `503 Servlet Unavailable`, or programs aren't found | A path resolved to a folder you didn't expect. Turn on `basis.debug.config` and read the resolved paths, see [Relative paths](./environment#relative-paths). |
| `webforj.conf` or BBj programs can be downloaded from the server | They're in a folder under `webapps`, which Jetty and Tomcat publish as a web app. Move them out, see [Using a file on the server](./environment#using-a-file-on-the-server). |
| `HHH100045: Could not obtain connection metadata: java.sql.SQLException: not implemented` at startup | Harmless with the BBj Hibernate dialect, see [JPA and Hibernate](./spring-boot#jpa-and-hibernate). |
| `Could not resolve substitution to a value` at startup | An environment variable used in `webforj.conf` isn't set for the account that runs the server. |
| A BBxServlet answers `500 Servlet Unavailable`, and the log shows `Error caused drop to console` | An error in a called program broke to the console instead of reaching the caller's `seterr`. Clear bit `$08` of the first `SETOPTS` byte in the adapter, see [Wrapping a program in an adapter](./calling-bbj-programs#wrapping-a-program-in-an-adapter). |
| `BBjException: Missing file <program>` | The session has no `PREFIX`, or the program isn't in its folders. See [Setting the PREFIX](./calling-bbj-programs#setting-the-prefix). |
| `BBjException: Attempting to invoke method on BBjObject in a process other than the one in which it was created` | A `BBjInterpreter` method ran on a worker thread. Move the call into `Environment.runLater()`, see [Calling from the right thread](./calling-bbj-programs#calling-from-the-right-thread). |
| A BBj program call never returns | The program waits for console or screen input, or an error handler waits for a key. See [Making a program safe to call](./calling-bbj-programs#making-a-program-safe-to-call). |
| The app never appears or keeps loading | Check that the process runs and read the first error of the startup log: license checkout, configuration, then blocking calls on the session thread. |
| Works in the IDE but fails on the server | Compare the JDK, environment variables, `jetty.base` or `catalina.base` folder, working folder, permissions, and the configuration file in use. See [When it works in the IDE but not on the server](./standalone-war#when-it-works-in-the-ide-but-not-on-the-server). |
| JDBC connects but data is missing | Run a narrow query for a known record with the account the app uses. Check the database, dictionary, key, and the first conversion error. See [Data access](./data-access). |
| Quantities or prices are off by a factor | Compare the stored value, the SQL value, and the Java value. Look for a conversion applied twice before you change any formula. |
| A write failed during a retry, or a duplicate appeared | Find out whether the first write was rejected, committed, or is unclear, and resolve unclear ones before writing again. See [Design writes for recovery](./async-and-writes#design-writes-for-recovery). |
| Errors from `com.basis` classes after adding `BBjAdminAPI.jar` or another JAR from the BBj `lib` folder | `BBjAdminAPI.jar` repeats most classes of the engine, and other JARs from that folder can too, possibly from another build. Remove them and add only the JDBC driver, see [What the engine brings](./environment#what-the-engine-brings). |

## Before releasing {#before-releasing}

1. **Artifact and rollback**: record the WAR checksum, the versions of the JDK, container, webforJ, the JDBC driver, and BBjServices, the effective `webforj.conf`, and the BBj programs and configuration the app depends on. Keep the previous working WAR. Keep live data and recovery data outside the WAR.
2. **Identities**: the user signed in to the app, the database account, the operating system account of the server, and the operator recorded by the legacy programs are four different identities. Check authorization on the server, keep secrets and recovery folders restricted, and use HTTPS. See [production hardening](/docs/security/application-security/production-hardening).
3. **Local tests**: cover slow and failing reads, navigation while work is pending, discarded stale results, and normal browser use with keyboard input and downloads.
4. **Read-only check of the target**: check the running process, the deployed WAR, the listener, a browser session, and a representative query on the target machine. An `HTTP 200` for the app page isn't proof of a working screen or database.
5. **Writes**: test them on an isolated, consistent copy of the data. Cover rejected and unclear outcomes, a restart in the middle, and a repeated submission before you turn writes on.
