---
title: BBj environment
sidebar_position: 2
description: What the webforJ engine brings, which BBj JARs to add, where the webforJ configuration file is read from, and how its basis section configures the embedded BBj runtime.
---

A standalone webforJ app doesn't need a local BBj installation to run, because the `webforj-engine` dependency contains an embedded BBj runtime. That runtime runs your app, and it can also run BBj programs and BBxServlets. It doesn't know your BBj installation, though: its configuration, program folders, and data stay outside the WAR until you configure them. This page applies to a standalone WAR and to [Spring Boot](./spring-boot). An app [hosted in BBjServices](/docs/configuration/bbjship/overview) uses the configuration of that BBjServices instead.

## What the engine brings {#what-the-engine-brings}

| Part | In the engine | What it means for you |
| --- | --- | --- |
| BBj interpreter | Yes | Each browser session of the app runs on its own BBj interpreter thread. See [Calling BBj programs](./calling-bbj-programs). |
| `config.bbx` | A built-in minimal file, read from the classpath as `!!bbj/config.bbx` | The webforJ app always runs with this file. It sets no `PREFIX`, so BBj programs aren't found by bare name. |
| BBj administration API classes | Yes | Don't add `BBjAdminAPI.jar`. It contains duplicates of classes already in engine, and two copies of a class on one classpath break in ways that are hard to trace. |
| BASIS JDBC driver | No | Add `cloud.basis:bbj-jdbc-driver` to read a BBj database, see [Adding the JDBC driver](#adding-the-jdbc-driver). It shares no classes with the engine. |
| Jetty utilities | No | Add `jetty-util` when the app serves [BBxServlets](./standalone-war#bbxservlets). |

## Adding the JDBC driver {#adding-the-jdbc-driver}

The BASIS JDBC driver is published to Maven Central as `cloud.basis:bbj-jdbc-driver`, with one version per BBj release, starting with 25.11. Use the version of the BBjServices your app connects to:

```xml title="pom.xml"
<properties>
  <!-- Version of the BBjServices the app connects to -->
  <bbj.version>26.03</bbj.version>
</properties>

<dependency>
  <groupId>cloud.basis</groupId>
  <artifactId>bbj-jdbc-driver</artifactId>
  <version>${bbj.version}</version>
</dependency>
```

It's the same driver as `BBjJDBC.jar` in the `lib` folder of a BBj installation and registers the same driver class, `com.basis.jdbc.BasisDriver`.

Don't point a `system` scope dependency at `BBjJDBC.jar` in a BBj installation instead. It ties the build to one machine, and the driver isn't packaged into the WAR, so the app works in development and fails on the server.

## Where `webforj.conf` is read from {#where-webforjconf-is-read-from}

Keep `webforj.conf` in one of two places:

- **In the project**, as `src/main/resources/webforj.conf`. It's packaged into the WAR and used by default. This is enough when the settings are the same on every machine, or differ only in values that come from [environment variables](#relative-paths).
- **In a folder on the server**, such as `/etc/myapp/webforj.conf`, named with the `config` parameter. The server then uses this file instead of the one in the WAR. Choose this when an administrator maintains the settings, or when they differ between servers.

### Using a file on the server {#using-a-file-on-the-server}

Set the `config` parameter to the absolute path of the file. In `web.xml`, the path is fixed when you build the WAR:

```xml title="web.xml"
<context-param>
  <param-name>config</param-name>
  <param-value>/etc/myapp/webforj.conf</param-value>
</context-param>
```

To use the same WAR with a different path on each machine, set the parameter in the configuration of the server instead:

```xml title="Tomcat: $CATALINA_BASE/conf/Catalina/localhost/myapp.xml"
<Context>
  <Parameter name="config" value="/etc/myapp/webforj.conf" override="false"/>
</Context>
```

```xml title="Jetty: $JETTY_BASE/webapps/myapp.xml, next to myapp.war"
<?xml version="1.0"?>
<!DOCTYPE Configure PUBLIC "-//Jetty//Configure//EN"
  "https://jetty.org/configure_10_0.dtd">
<Configure class="org.eclipse.jetty.ee11.webapp.WebAppContext">
  <Set name="contextPath">/myapp</Set>
  <Set name="war"><Property name="jetty.webapps" default="."/>/myapp.war</Set>
  <Call name="setInitParameter">
    <Arg>config</Arg>
    <Arg>/etc/myapp/webforj.conf</Arg>
  </Call>
</Configure>
```

The name of the Tomcat file sets the context path, here `/myapp`. The Jetty file uses the `ee11` environment, which needs the `ee11-deploy` module. Use the package of the environment your Jetty base runs.

:::danger Keep the file out of `webapps`
Jetty and Tomcat publish folders in `webapps` as web apps. If you store `webforj.conf` in a folder there, anyone can download it, along with the BBj programs and `config.bbx` files next to it.

Without a `config` parameter, the engine also looks for `webapps/config.d/webforj.conf` on the server, or for `webapps/webforj.conf` if there is no `config.d` folder, and prefers it to the file in the WAR. Remove such a file if the app uses settings you didn't expect.
:::

### Relative paths {#relative-paths}

Relative paths in the `basis` section, such as program files, a `config.bbx`, or classpath entries, resolve differently for the two places:

- **File on the server**: against the folder of that file, so programs and `config.bbx` files can sit next to it.
- **File in the WAR**: against the `webapps` folder of the server, and not against your project or the WAR. During development, that's a `webapps` folder in the project folder, and in Spring Boot it's in a temporary folder that changes on every start.

<!-- vale Google.Acronyms = NO -->
With the file in the WAR, use absolute paths, or build them from an environment variable. `webforj.conf` uses the [HOCON](https://github.com/lightbend/config/blob/master/HOCON.md) format, which substitutes environment variables:
<!-- vale Google.Acronyms = YES -->

```ini title="webforj.conf"
basis.bbxservlets {
  orders {
    source = ${BBJ_APP_HOME}"/progs/orders.bbj"
    class = "OrdersServlet"
  }
}
```

Set `BBJ_APP_HOME` for the account that runs the servlet container, not only in your own shell. When the variable is missing, reading the configuration fails with `Could not resolve substitution to a value`.

## The `basis` section {#the-basis-section}

Settings for the embedded BBj runtime live under `basis` in `webforj.conf`. In [Spring Boot](./spring-boot) they also go into `webforj.conf`, because `application.properties` has no `basis` properties.

| Key | Purpose |
| --- | --- |
| `basis.bbxservlets.<name>` | Serves a BBj program as a BBxServlet under `/<name>`. See [BBxServlets](./standalone-war#bbxservlets). |
| `basis.webapps.<name>` | Publishes a BBj DWC program under `/<name>`, with `programName` and optional `configFile`, `workingDirectory`, `classpathName`, and `programArguments` |
| `basis.classpaths.<name>` | Defines a named session-specific classpath as a list of JAR files. The default, `bbj_default`, uses the classloader of the WAR, so JARs packaged in the WAR are visible to BBj programs without any entry here. |
| `basis.defaultpath` | The app served at the root of the context. Set it to `"webforj"` whenever you configure a BBxServlet or DWC program, see [Root path](./standalone-war#root-path). |
| `basis.debug.config` | When `true`, logs the configuration file in use and every resolved path at startup |

Turn on `basis.debug.config` while you set up an environment. The log then shows lines such as `Using configuration "!!webforj.conf"` and `BBxServlet orders = Config(...)` with the absolute paths the engine resolved, which settles most path problems at once.

## License {#license}

The embedded runtime checks out a license at startup. `webforj.license.cfg` names the folder with `blsclient.conf` and `certificate.bls`; a relative value resolves against the configuration folder described in [Relative paths](#relative-paths). See [Local BLS license](/docs/configuration/local-bls-license) for setting up the files, and check the startup log of the server for a license error rather than assuming that a reachable license server means a successful checkout.

## Checking the environment that actually runs {#checking-the-environment-that-actually-runs}

An app that works in the IDE can still fail as a service, because the service runs with another account, environment, and working folder. Check these on the target machine as the service account:

- **Versions**: the JDK, the servlet container, webforJ, the JDBC driver, and the BBjServices it connects to. Keep the exact WAR you tested with its checksum.
- **Environment**: variables such as `BBJ_APP_HOME`, the working folder, and the `jetty.base` or `catalina.base` the container sets
- **Files**: read access to programs and configuration files, with case-sensitive names on Linux
- **Configuration**: the `Using configuration` line and the resolved paths that `basis.debug.config` logs