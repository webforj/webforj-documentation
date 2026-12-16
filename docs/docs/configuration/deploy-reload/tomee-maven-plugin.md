---
title: TomEE
sidebar_position: 42
sidebar_class_name: new-content
description: Run a webforJ app on Apache TomEE with the TomEE Maven plugin, with live reload after a context reload or a hotswap of class changes during development.
---

The TomEE Maven plugin runs the app in an Apache TomEE server straight from the project. While TomEE runs, the plugin copies compiled classes into the running app. A class change then reaches the app in one of two ways:

- **Context reload**: the server restarts the app, and live reload reloads the browser once the app serves again.
- **Hotswap**: a [hotswap tool](/docs/configuration/deploy-reload/hotswap) updates the classes in the running app without a restart, and the browser updates the page.

## Requirements {#requirements}

- webforJ 25.10 or later. With webforJ 25.00 to 25.03, TomEE refuses the reload with `Unauthorized Access by Principal Denied`, and the plugin logs `Can't lookup Deployer`.
- On Java 24 and later, TomEE 10.1.1 or later. Older TomEE versions don't start their Enterprise Java Beans (EJB) container on these Java versions and log `Setting a system-wide Policy object is not supported`. The reload then fails with `Can't lookup Deployer`. Plugin version 10.2.0 runs a TomEE version that works.
- The `webforj-devtools` dependency in the development profile, as for [Jetty](/docs/configuration/deploy-reload/maven-jetty-plugin#requirements), and live reload turned on:

```ini title="webforj.conf"
webforj.devtools.livereload.enabled = true
```

A project created from an [archetype](/docs/introduction/getting-started) has both and runs on Jetty. To run it on TomEE, replace the `jetty-ee11-maven-plugin` with the plugin below and change the default goal:

```xml title="pom.xml"
<defaultGoal>package webforj:watch tomee:run</defaultGoal>
```

The plugin deploys the packaged war, so the goal is `package` instead of `compile`. Run `mvn`, then open the app under the path set in `context`, for example `http://localhost:8080/app/`.

## Context reload {#context-reload}

```xml title="pom.xml"
<plugin>
  <groupId>org.apache.tomee.maven</groupId>
  <artifactId>tomee-maven-plugin</artifactId>
  <version>10.2.0</version>
  <configuration>
    <user>tomee</user>
    <password>tomee</password>
    <tomeeClassifier>webprofile</tomeeClassifier>
    <context>/app</context>
    <synchronization>
      <extensions>
        <extension>.class</extension>
      </extensions>
    </synchronization>
    <reloadOnUpdate>true</reloadOnUpdate>
    <systemVariables>
      <tomee.remote.support>true</tomee.remote.support>
      <openejb.system.apps>true</openejb.system.apps>
      <tomee.serialization.class.blacklist>
        -
      </tomee.serialization.class.blacklist>
    </systemVariables>
  </configuration>
</plugin>
```

The `synchronization` block copies changed `.class` files into the running app, and `reloadOnUpdate` reloads the app after each copy. The plugin triggers the reload through the Deployer bean of TomEE, which the three `systemVariables` make reachable from the plugin.

Compile a change, in an IDE or with `mvn compile` in a second terminal. The TomEE log shows `Reloading Context with name [/app] is completed`. The browser holds the page while TomEE reloads the app, then reloads it with the change. The app state and the session don't survive the reload.

## Hotswap {#hotswap}

The webforJ build plugin attaches a hotswap tool only to runs of the Spring Boot and Jetty plugins. For TomEE, the build plugin prepares the HotswapAgent configuration, and the TomEE plugin passes the agent to TomEE. Point both at the same agent jar, the `hotswap-agent` artifact of the `org.hotswapagent` group:

```xml title="pom.xml"
<properties>
  <hotswap.agent>/path/to/hotswap-agent.jar</hotswap.agent>
  <hotswap.config>
    ${project.build.directory}/hotswap/hotswap-agent.properties
  </hotswap.config>
  <hotswap.options>
    autoHotswap=true,LOGGER=error,propertiesFilePath=${hotswap.config}
  </hotswap.options>
</properties>
```

```xml title="pom.xml"
<plugin>
  <groupId>com.webforj</groupId>
  <artifactId>webforj-maven-plugin</artifactId>
  <version>${webforj.version}</version>
  <extensions>true</extensions>
  <configuration>
    <hotswap>
      <hotswapAgent>
        <path>${hotswap.agent}</path>
      </hotswapAgent>
    </hotswap>
  </configuration>
</plugin>
```

In the TomEE plugin configuration from [context reload](#context-reload), add `args` and `javaagents`, and set `reloadOnUpdate` to `false`, so a copied class is swapped instead of reloading the app:

```xml title="pom.xml"
<configuration>
  <!-- other settings as in the context reload configuration -->
  <args>
    -javaagent:${hotswap.agent}=${hotswap.options}
    -Dwebforj.hotswap.tool=hotswapAgent
    -Dwebforj.hotswap.level=limited
  </args>
  <javaagents>
    <javaagent>
      com.webforj:webforj-hotswap-observer:${webforj.version}
    </javaagent>
  </javaagents>
  <reloadOnUpdate>false</reloadOnUpdate>
</configuration>
```

The `webforj:watch` goal writes `hotswap-agent.properties`, so keep it in the goal before `tomee:run`. The build log still warns `hotswap is configured but the build has no supported application runner`, because the build plugin doesn't attach the tool itself. The TomEE log confirms the attachment with `HotswapAgent detected, registered for class redefinition events`.

When an IDE compiles only the changed view class, the page updates in place and the app state stays. `mvn compile` recompiles every class of the project, including the app class, so the page reloads in full. See [applying a change](/docs/configuration/deploy-reload/hotswap#applying-a-change).

### Class structure changes {#class-structure-changes}

With these arguments, method body edits apply. For a new field or a new method, add `-XX:+AllowEnhancedClassRedefinition` to `args`, and set `-Dwebforj.hotswap.level=full`.

### Agent log messages {#agent-log-messages}

HotswapAgent logs `ERROR` lines on TomEE that don't affect the updates: `URI is not hierarchical` from its Tomcat plugin at startup, and `flushBeanIntrospectorCaches() exception` from its JDK plugin on each update.

## Plugin version 10.3.0 {#plugin-version-10-3-0}

Plugin version 10.3.0 always requires the role `tomee-admin` or `openejb-admin` for calls to the Deployer bean, and refuses the reload with `to invoke this EJB you need to get the right permission`. The plugin doesn't send `user` and `password` with the reload, so a user with the role in `tomcat-users.xml` doesn't help. To use 10.3.0 with a context reload during development, use one of these settings.

Turn off the role check in `systemVariables`:

```xml title="pom.xml"
<systemVariables>
  <!-- other variables as before -->
  <openejb.internal.beans.security.enabled>
    false
  </openejb.internal.beans.security.enabled>
</systemVariables>
```

Or give the role to callers without a login. TomEE runs these callers as the default user of its security service, in a group of the same name, so a default user named `tomee-admin` passes the check. The plugin writes `inlinedTomEEXml` to the `tomee.xml` of the server:

```xml title="pom.xml"
<inlinedTomEEXml>
  <tomee>
    <SecurityService id="Tomcat Security Service">
      DefaultUser = tomee-admin
    </SecurityService>
  </tomee>
</inlinedTomEEXml>
```

:::warning Development only
Both settings let any caller without a login use the internal beans of TomEE, including the Deployer. The default user setting also gives every such caller the role `tomee-admin` in your own beans. Don't use either on a server that's reachable by others.
:::
