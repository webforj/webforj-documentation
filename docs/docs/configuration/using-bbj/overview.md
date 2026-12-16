---
title: Using BBj from webforJ
sidebar_position: 1
hide_table_of_contents: true
description: Read BBj data, call BBj programs, and serve BBxServlets from a webforJ app, in a standalone WAR, in Spring Boot, or in BBjServices.
---

<Head>
  <style>{`
  .container {
    max-width: 65em !important;
  }
  `}</style>
</Head>

A webforJ app can reach an existing BBj system in several ways: it can query the BBj database over JDBC, call BBj programs, serve BBxServlets, and use the BBj administration API. Where each piece runs decides what you have to configure, so keep four boundaries apart:

- **UI**: the webforJ app and the servlet container or BBjServices that hosts it
- **Data**: the BBjServices instance that owns the database and its dictionary
- **Legacy code**: the BBj interpreter that runs a program, with its own `config.bbx`, `PREFIX`, and classpath
- **Host**: the machine, operating system account, and license that all of these run under

A rendered page doesn't prove that the database is readable, and a working JDBC connection doesn't prove that a BBj program can run. Check each boundary on its own.

## Deployment models {#deployment-models}

| Model | What runs where | Start here |
| --- | --- | --- |
| Standalone WAR | A servlet container such as Jetty or Tomcat runs `WebforjServlet`. The webforJ engine brings its own embedded BBj runtime, which runs the app and can run BBj programs and BBxServlets. Data lives in a separate BBjServices. | [BBj environment](./environment), [Standalone WAR](./standalone-war) |
| Spring Boot | Same engine as the standalone WAR, started by Spring Boot in an embedded Tomcat. | [BBj environment](./environment), [Spring Boot](./spring-boot) |
| Hosted in BBjServices | BBjServices provides the engine, and [BBjShip](/docs/configuration/bbjship/overview) deploys the app into it. Programs run with the configuration of that BBjServices. | [BBjShip](/docs/configuration/bbjship/overview) |
| Existing BBj screens | The BBj program still owns the screen and DWC presents it in a browser. This isn't a webforJ app. | [BASIS DWC overview](https://documentation.basis.cloud/BASISHelp/WebHelp/dwc/DWC_Overview.htm) |

The standalone WAR and Spring Boot need the most configuration, because the embedded BBj runtime knows nothing about your BBj installation until you point it there.

## Topics {#topics}

<DocCardList className="topics-section" />
