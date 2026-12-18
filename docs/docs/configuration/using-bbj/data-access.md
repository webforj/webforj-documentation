---
title: Data access
sidebar_position: 6
description: Read a BBj database from webforJ over JDBC, treat the data dictionary as a contract, and inspect database settings from Java.
---

A webforJ app reads BBj data through the BASIS JDBC driver, which connects to the SQL engine of a BBjServices instance. What the app receives depends on the database definition and its data dictionary in that BBjServices, not only on the files underneath. Treat the dictionary as a contract you verify, not as something the connection proves.

## Connecting {#connecting}

Add the driver as described in [Adding the JDBC driver](./environment#adding-the-jdbc-driver). The driver class is `com.basis.jdbc.BasisDriver`, and a URL has the form `jdbc:basis:<host>[:<port>]?database=<name>`. Enterprise Manager shows the exact values for each database in its JDBC How-To. See [connecting with the JDBC driver](https://documentation.basis.cloud/BASISHelp/WebHelp/b3odbc/connecting_to_the_jdbc_driver.htm) for the other connection options.

Start with a narrow, read-only probe from the machine that runs the app, using the database account the app uses:

```java
String url = "jdbc:basis:" + host + "?database=ChileCompany";
try (Connection connection = DriverManager.getConnection(url, user, password);
    PreparedStatement statement = connection.prepareStatement(
        "SELECT CUST_NUM, FIRST_NAME FROM CUSTOMER WHERE CUST_NUM = ?")) {
  statement.setString(1, "000001");
  try (ResultSet rows = statement.executeQuery()) {
    if (rows.next()) {
      String number = rows.getString("CUST_NUM");
      String firstName = rows.getString("FIRST_NAME");
      System.out.println(number + " " + firstName);
    } else {
      System.out.println("No customer 000001");
    }
  }
}
```

Give the app an account with the least access it needs. `readonly=true` in the URL is a setting of the connection: it doesn't take away write access from the account, and it doesn't stop stored procedures or triggers that write. See the [database settings](https://documentation.basis.cloud/Javadoc/com/basis/api/admin/BBjAdminDatabase.html) for the read-only options of the database itself.

## The dictionary is a contract {#the-dictionary-is-a-contract}

- **Check known records, not only the connection.** Compare a few records you know with what the query returns: field names, types, key layout, blank and padded values, and date formats. A table list or connection metadata doesn't show whether the dictionary matches the data files.
- **Find where values are converted.** A [SQL value processor](https://documentation.basis.cloud/BASISHelp/WebHelp/b3odbc/SQL/SQL_Custom_Value_Processors.htm) can turn raw bytes into another SQL type or unit before Java receives them. Its class must be on the classpath of the SQL engine in BBjServices, not in your WAR. Programs that read the native files directly don't see that conversion.
- **Apply scale once.** Compare the stored value, the SQL value, and the value in Java before you multiply or divide anything. Use `BigDecimal` for quantities and money.
- **Keep keys as strings.** Customer numbers such as `000001` lose their leading zeros as numbers. Keep every key segment, including ones the UI doesn't show.
- **Select only the columns you need.** Reading every mapped column also runs conversions on legacy fields that may hold unusable data.
- **Read through read-only interfaces.** Give code that only reads no way to write. With Spring Data, declare repositories without `save` or `delete`, see [JPA and Hibernate](./spring-boot#jpa-and-hibernate).
- **Fail at startup, not on the first screen.** Open a connection while the app starts, so that a wrong password or an unreachable server stops the start, see [Checking the database at startup](./spring-boot#checking-the-database-at-startup).
- **Tell empty data from failure.** No row, a row with zeros, and a failed query are three different outcomes. Never turn a query error into an empty result, and never take an empty result as permission to create a record.

Format dates and decimal separators in the UI, not in the query.

Mapping a row then looks like this. The text columns are fixed-width `CHAR` columns padded with blanks, the customer number stays a string, and amounts stay `BigDecimal`:

```java
private static Customer toCustomer(ResultSet row) throws SQLException {
  // CHAR columns are padded with blanks, so trim the text values
  String number = row.getString("CUST_NUM").trim();
  String firstName = row.getString("FIRST_NAME").trim();
  String lastName = row.getString("LAST_NAME").trim();
  String company = row.getString("COMPANY").trim();
  BigDecimal balance = row.getBigDecimal("CURRENT_BAL");
  BigDecimal over90 = row.getBigDecimal("OVER_90");
  BigDecimal over120 = row.getBigDecimal("OVER_120");
  String name = firstName + " " + lastName;
  return new Customer(number, name, company, balance, over90.add(over120));
}
```

<!-- vale Google.Headings = NO -->
<!-- vale Google.WordListCase = NO -->
## Admin API {#admin-api}
<!-- vale Google.Headings = YES -->

The [BBj Admin API](https://documentation.basis.cloud/BASISHelp/WebHelp/javadocs/Getting_Started_With_the_Admin_API.htm) gives Java code the database definitions, settings, and other configuration of a BBjServices instance. It's useful for checking the environment, for example which dictionary a database uses. The classes are already part of the webforJ engine, so don't add `BBjAdminAPI.jar`.

```java
BBjAdminBase admin = BBjAdminFactory.getBBjAdmin(
    InetAddress.getByName(host), 2002, false, user, password);
try {
  BBjAdminDatabase database = admin.getDatabase("ChileCompany");
  String dictionary = database.getString(BBjAdminDatabase.DICTIONARY);
  String readOnly = database.getString(BBjAdminDatabase.READ_ONLY);
} finally {
  admin.release();
}
```

`2002` is the default admin port, and the `boolean` turns on SSL. The account needs admin access to BBjServices, so keep it away from the account the app uses for its data, and don't call the Admin API on every request.
<!-- vale Google.WordListCase = YES -->
