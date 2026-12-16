---
title: Standalone WAR
sidebar_position: 3
description: Run a webforJ WAR in Jetty or Tomcat next to BBj, serve BBxServlets from it, and avoid the path and classpath problems that stop servlets from starting.
---

A standalone webforJ app is a WAR whose `web.xml` maps `WebforjServlet` to `/*`. Any servlet container that supports Jakarta Servlet 6 can run it, and the embedded BBj runtime of the engine can run BBxServlets and BBj programs in the same WAR. Read [BBj environment](./environment) first: it explains where `webforj.conf` comes from and how relative paths resolve, which causes most of the problems on this page.

## Project setup {#project-setup}

Start from a project made with [startforJ](https://docs.webforj.com/startforj) or the `webforj-archetype-hello-world` archetype. Its `web.xml` already maps the servlet:

```xml title="src/main/webapp/WEB-INF/web.xml"
<servlet>
  <servlet-name>WebforjServlet</servlet-name>
  <servlet-class>com.webforj.servlet.WebforjServlet</servlet-class>
  <load-on-startup>1</load-on-startup>
</servlet>
<servlet-mapping>
  <servlet-name>WebforjServlet</servlet-name>
  <url-pattern>/*</url-pattern>
</servlet-mapping>
```

See [Property configuration](/docs/configuration/properties) for the other `web.xml` and `webforj.conf` settings. Add the JDBC driver if your app reads a BBj database, as described in [Adding the JDBC driver](./environment#adding-the-jdbc-driver).

<!-- vale Google.Headings = NO -->
## BBxServlets {#bbxservlets}
<!-- vale Google.Headings = YES -->

A BBxServlet is a BBj class whose method handles an HTTP request. In BBjServices you register it in Enterprise Manager. In a standalone WAR, `WebforjServlet` serves it under `/<name>` when you add it to `basis.bbxservlets` in `webforj.conf`:

```ini title="webforj.conf"
webforj.entry = com.webforj.samples.bbj.Application

basis.defaultpath = "webforj"
basis.bbxservlets {
  rating {
    source = ${BBJ_APP_HOME}"/progs/RatingServlet.bbj"
    class = "RatingServlet"
  }
}
```

```bbj title="progs/RatingServlet.bbj"
rem BBxServlet that serves the legacy credit rating over HTTP
rem GET /rating?balance=1200&overdue=150 answers with A, B or C
class public RatingServlet

  method public void service(BBxServletContext context!)
    request! = context!.getRequest()
    response! = context!.getResponse()
    response!.setContentType("text/plain")
    out! = response!.getOutputStream()

    balance$ = str(request!.getParameter("balance"))
    overdue$ = str(request!.getParameter("overdue"))
    if balance$ = "" or overdue$ = "" then goto bad_request
    balance = num(balance$, err=bad_request)
    overdue = num(overdue$, err=bad_request)

    here$ = pgm(-2)
    p = pos("/"=here$, -1)
    if pos("\"=here$, -1) > p then p = pos("\"=here$, -1)
    rating$ = "", status$ = ""
    call here$(1, p) + "rating-adapter.bbj", balance, overdue, rating$, status$

    if status$ <> "OK" then
      response!.setStatus(422)
      out!.write(status$)
      methodret
    endif
    out!.write(rating$)
    methodret

    bad_request:
    response!.setStatus(400)
    out!.write("Pass balance and overdue as numbers")
  methodend

classend
```

With the app deployed at the root context, `GET /rating?balance=1200&overdue=150` answers `B`. The servlet calls the same [adapter](./calling-bbj-programs#wrapping-a-program-in-an-adapter) as the webforJ view, so the legacy program behaves the same over HTTP and in the UI. A missing parameter isn't an error for `num()`, which returns `0` for it, so the servlet checks for empty values first.

| Key | Meaning |
| --- | --- |
| `source` | The BBj program file. Required. |
| `class` | The BBj class in that file. Required. |
| `methodName` | The method that handles a request, `service` by default |
| `configFile` | The `config.bbx` for the servlet, with its `PREFIX`, `ALIAS` lines, and other settings. Without it, the servlet gets the built-in minimal file of the engine. |
| `workingDir` | The working folder of the program. Without it, it's the working folder of the server process. |
| `sscp` | A session-specific classpath, by name, from `basis.classpaths` |

All paths resolve as described in [Relative paths](./environment#relative-paths), so keep them absolute.

### Jetty utilities {#jetty-utilities}

The BBxServlet support in the engine uses classes from the Jetty utilities library, which isn't part of the engine. Without it, a request to a BBxServlet fails with:

```text
java.lang.NoClassDefFoundError: org/eclipse/jetty/util/MultiMap
```

Tomcat doesn't provide the library, and Jetty hides its own copy from web apps, so add it to the WAR in both cases:

```xml title="pom.xml"
<dependency>
  <groupId>org.eclipse.jetty</groupId>
  <artifactId>jetty-util</artifactId>
  <version>12.1.8</version>
</dependency>
```

Use a Jetty 12 version. In Spring Boot, leave out the version, because the Spring Boot dependency management already sets one.

### Root path {#root-path}

With only the webforJ app configured, the engine serves it at the root of the context. Once `webforj.conf` also configures a BBxServlet or a DWC program, the engine no longer picks a default, and `/` answers with `404`. Set the default explicitly:

```ini title="webforj.conf"
basis.defaultpath = "webforj"
```

`webforj` is the name of the webforJ app inside the engine. The startup log shows the outcome as `Default path = "webforj"` when `basis.debug.config` is on.

<!-- vale Google.Headings = NO -->
## Running in Jetty and Tomcat {#running-in-jetty-and-tomcat}
<!-- vale Google.Headings = YES -->

- **Development**: an archetype project runs the WAR with the Jetty Maven plugin through `mvn`. The working folder is the project folder, which also becomes the server base folder for [where `webforj.conf` is read from](./environment#where-webforjconf-is-read-from).
- **Jetty**: deploy the WAR to `$JETTY_BASE/webapps` and name an external `webforj.conf` with a context XML file next to it, see [Where `webforj.conf` is read from](./environment#where-webforjconf-is-read-from). Tested with Jetty 12.1 and the `ee11-deploy` module.
- **Tomcat**: deploy the WAR to `$CATALINA_BASE/webapps` and name an external `webforj.conf` in `$CATALINA_BASE/conf/Catalina/localhost/<app>.xml`. The WAR must contain `jetty-util`, as Tomcat has no Jetty classes. Tested with Tomcat 11.
- **Not under `webapps`**: on both servers, a `webapps/config.d` folder is published as a web app. Your configuration and BBj sources in it can then be downloaded.
- **Context path**: a BBxServlet named `rating` is served at `/<context path>/rating`. A WAR deployed as `myapp.war` serves it at `/myapp/rating`.

## When it works in the IDE but not on the server {#when-it-works-in-the-ide-but-not-on-the-server}

1. Turn on `basis.debug.config` and read the startup log of the server. Check which configuration file the engine uses and the absolute paths it resolved.
2. Compare the server base folder and working folder of the service with those of your development run.
3. Check that the environment variables used in `webforj.conf` are set for the service account.
4. Check that `jetty-util` and the JDBC driver are in `WEB-INF/lib` of the deployed WAR, and that `BBjAdminAPI.jar` isn't. A `system` scope dependency isn't packaged, so the driver is then missing on the server only.
5. Check file permissions and case-sensitive file names as the service account.
6. Check the license checkout in the startup log, see [License](./environment#license).
7. Check that `webforj.conf`, `config.bbx`, and BBj programs can't be downloaded from the server.
