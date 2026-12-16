---
title: Spring Boot
sidebar_position: 4
description: Use BBj from a webforJ Spring Boot app, with the BBj JDBC driver and Hibernate dialect, basis settings in the webforJ configuration file, and BBxServlets under the webforJ servlet path.
---

A [Spring Boot](/docs/integrations/spring/spring-boot) app runs the same engine as a [standalone WAR](./standalone-war), started in an embedded Tomcat. Spring Boot takes care of the servlet registration and packaging, so the BBj side needs less setup. A few things still differ from a plain Spring Boot app.

## Dependencies {#dependencies}

Add the JDBC driver from Maven Central, see [Adding the JDBC driver](./environment#adding-the-jdbc-driver). Add `jetty-util` without a version only when the app serves BBxServlets. Don't add `BBjAdminAPI.jar`, see [What the engine brings](./environment#what-the-engine-brings).

```xml title="pom.xml"
<dependency>
  <groupId>cloud.basis</groupId>
  <artifactId>bbj-jdbc-driver</artifactId>
  <version>26.03</version>
</dependency>
<dependency>
  <groupId>org.eclipse.jetty</groupId>
  <artifactId>jetty-util</artifactId>
</dependency>
```

## BBj database as a data source {#bbj-database-as-a-data-source}

With `spring-boot-starter-jdbc` or `spring-boot-starter-data-jpa` on the classpath, configure the BBj database like any other JDBC data source. Take the driver class and URL from the JDBC How-To of the database in Enterprise Manager, and supply credentials from the environment rather than from the file:

```properties title="application.properties"
spring.datasource.driver-class-name=com.basis.jdbc.BasisDriver
spring.datasource.url=jdbc:basis:bbj-host?database=ChileCompany
spring.datasource.username=${BBJ_DB_USER}
spring.datasource.password=${BBJ_DB_PASSWORD}
spring.datasource.hikari.maximum-pool-size=5
spring.datasource.hikari.connection-timeout=10000
```

Size the pool for what the BBjServices instance can serve, not for the number of browser sessions. [Data access](./data-access) covers what to check before you trust the data.

### Checking the database at startup {#checking-the-database-at-startup}

The pool opens its first connection only when something asks for one, so a wrong password or an unreachable server otherwise shows up on the first screen that loads data. Open a connection while Spring creates its beans instead:

```java
@Component
class BbjDatabaseCheck implements InitializingBean {

  private static final Logger LOGGER = LoggerFactory.getLogger(BbjDatabaseCheck.class);
  private final DataSource dataSource;

  BbjDatabaseCheck(DataSource dataSource) {
    this.dataSource = dataSource;
  }

  @Override
  public void afterPropertiesSet() throws SQLException {
    try (Connection connection = dataSource.getConnection()) {
      DatabaseMetaData metadata = connection.getMetaData();
      LOGGER.info("Connected to {} {}",
          metadata.getDatabaseProductName(), metadata.getDatabaseProductVersion());
    }
  }
}
```

An exception from `afterPropertiesSet()` stops the start before the web server accepts requests, and the log shows `Error creating bean with name 'bbjDatabaseCheck'` with the cause, such as `Incorrect login for user`. An `ApplicationRunner` isn't a substitute, because it runs after the web server has started. Don't fall back to sample or cached data when the database is missing.

<!-- vale Google.Headings = NO -->
## JPA and Hibernate {#jpa-and-hibernate}
<!-- vale Google.Headings = YES -->

BASIS publishes a Hibernate dialect for BBj as `cloud.basis:bbj-hibernate-dialect-6`. Use the version of your BBjServices, like the driver:

```xml title="pom.xml"
<dependency>
  <groupId>cloud.basis</groupId>
  <artifactId>bbj-hibernate-dialect-6</artifactId>
  <version>26.03</version>
</dependency>
```

```properties title="application.properties"
spring.jpa.database-platform=cloud.basis.hibernate.dialect.BBjDialect
spring.jpa.hibernate.ddl-auto=none
spring.jpa.open-in-view=false
```

The dialect is built against Hibernate 6. It also works with the Hibernate 7 of Spring Boot 4, including paged queries. At startup, Hibernate logs `HHH100045: Could not obtain connection metadata: java.sql.SQLException: not implemented`, which you can ignore.

Keep `ddl-auto` at `none`. The tables belong to the BBj dictionary and the legacy programs, and Hibernate must never create or change them. Map each entity to the dictionary names exactly, and keep keys as strings, see [The dictionary is a contract](./data-access#the-dictionary-is-a-contract):

```java
@Entity
@Table(name = "CUSTOMER")
public class CustomerEntity {

  @Id
  @Column(name = "CUST_NUM")
  private String customerNumber;

  @Column(name = "FIRST_NAME")
  private String firstName;

  public String getCustomerNumber() {
    return customerNumber;
  }

  public String getFirstName() {
    return firstName;
  }
}
```

For data the app only reads, extend `Repository` instead of `JpaRepository` and declare only the queries you need. The repository then has no `save` or `delete` method that someone could call by mistake:

```java
public interface CustomerRepository extends Repository<CustomerEntity, String> {

  Optional<CustomerEntity> findById(String customerNumber);

  Page<CustomerEntity> findAll(Pageable pageable);
}
```

## `basis` settings go in `webforj.conf` {#basis-settings-go-in-webforjconf}

The `webforj.*` settings of Spring Boot cover the webforJ app only, and there are no `basis.*` properties in `application.properties`. Put the [`basis` section](./environment#the-basis-section) in `src/main/resources/webforj.conf`. The engine merges that file with the settings from Spring, and the settings from Spring win where both set the same key.

```ini title="src/main/resources/webforj.conf"
basis.defaultpath = "webforj"
basis.bbxservlets {
  rating {
    source = ${BBJ_APP_HOME}"/progs/RatingServlet.bbj"
    class = "RatingServlet"
  }
}
```

The startup log confirms the merge with `Using explicitly provided configuration with "!!webforj.conf"`. A file named with the [`config` parameter](./environment#where-webforjconf-is-read-from) replaces the one from the classpath, also in Spring Boot, and the log then names that file.

:::warning Relative paths point to a temporary folder
The embedded Tomcat of Spring Boot sets `catalina.base` to a new temporary folder on each start, such as `/tmp/tomcat.8080.<number>`. [Relative paths](./environment#relative-paths) in the `basis` section then resolve to `webapps` in that folder, where nothing exists. Use absolute paths or environment variables only.
:::

<!-- vale Google.Headings = NO -->
## BBxServlet URLs {#bbxservlet-urls}
<!-- vale Google.Headings = YES -->

Spring Boot registers `WebforjServlet` with an extra mapping, `/webforjServlet/*`, and the engine treats that mapping as its base path. A BBxServlet named `rating` is therefore served at `/webforjServlet/rating`. A request to `/rating` reaches the webforJ app instead, which answers with its own page and not with an error.

The log line `Using virtual servlet context "/webforjServlet"` shows the base path when `basis.debug.config` is on. If you change [`webforj.servlet-mapping`](/docs/integrations/spring/spring-boot), check that line again before you publish BBxServlet URLs to other systems.

## Scopes {#scopes}

Keep per-session BBj state, such as the result of a [program call](./calling-bbj-programs), in route or session scoped beans and not in singletons. See [Spring scopes](/docs/integrations/spring/scopes).
