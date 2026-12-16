package com.webforj.samples.verify;

import com.basis.api.admin.BBjAdminBase;
import com.basis.api.admin.BBjAdminDatabase;
import com.basis.api.admin.BBjAdminFactory;
import com.basis.bbj.proxies.BBjAPI;
import com.basis.bbj.proxies.BBjInterpreter;
import com.basis.startup.type.BBjException;
import com.webforj.App;
import com.webforj.Environment;
import com.webforj.annotation.Routify;
import com.webforj.component.Composite;
import com.webforj.component.html.elements.Div;
import com.webforj.component.html.elements.Paragraph;
import com.webforj.component.table.Table;
import java.lang.System.Logger.Level;
import java.math.BigDecimal;
import java.net.InetAddress;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Compile checks for the snippets in docs/configuration/using-bbj.
 *
 * <p>The snippets need a BBj program tree, a BBjServices instance, and a database, which the
 * documentation app doesn't have. This class therefore has no {@code @Route} and runs nothing: it
 * only proves that the snippets compile against the webforJ version of this repository. The
 * behavior was checked against a running BBjServices when the pages were written.
 */
public class VerifyUsingBbjSnippets extends Composite<Div> {

  private final Paragraph greetingLabel = new Paragraph();
  private final Paragraph status = new Paragraph();
  private final ExecutorService executor = Executors.newFixedThreadPool(2);
  private final String customerId = "000001";
  private final String host = "localhost";
  private final String user = "user";
  private final String password = "password";

  // calling-bbj-programs.md: Calling a program
  String verifyCallingAProgram() throws BBjException {
    BBjAPI api = Environment.getCurrent().getBBjAPI();
    BBjInterpreter interpreter = api.getInterpreter();
    List<Object> result = interpreter.call("greet.bbj", "World", "");
    String greeting = (String) result.get(1);
    return greeting;
  }

  // calling-bbj-programs.md: Setting the PREFIX
  @Routify(packages = "com.example.views")
  public static class Application extends App {

    @Override
    protected void onWillRun() {
      String home = System.getenv("BBJ_APP_HOME");
      try {
        Environment.getCurrent()
            .getBBjAPI()
            .getInterpreter()
            .call(home + "/progs/setpfx.bbj", home + "/progs/");
      } catch (BBjException e) {
        throw new IllegalStateException("Could not set the BBj PREFIX", e);
      }
    }
  }

  // calling-bbj-programs.md: Calling from the right thread
  void verifyCallingFromTheRightThread() {
    Environment env = Environment.getCurrent();
    BBjInterpreter interpreter = env.getBBjAPI().getInterpreter();

    CompletableFuture.supplyAsync(() -> loadCustomerName(customerId))
        .thenAccept(
            name ->
                Environment.runLater(
                    env,
                    () -> {
                      try {
                        List<Object> result = interpreter.call("greet.bbj", name, "");
                        greetingLabel.setText((String) result.get(1));
                      } catch (BBjException e) {
                        greetingLabel.setText("The greeting isn't available.");
                      }
                    }));
  }

  // calling-bbj-programs.md: Wrapping a program in an adapter
  private final String adapter = "/opt/app/bbj/progs/rating-adapter.bbj";

  public String rate(BigDecimal balance, BigDecimal overdue) throws BBjException {
    BBjAPI api = Environment.getCurrent().getBBjAPI();
    BBjInterpreter interpreter = api.getInterpreter();
    List<Object> result = interpreter.call(adapter, balance, overdue, "", "");
    String status = (String) result.get(3);
    if (!"OK".equals(status)) {
      throw new CreditRatingException(status);
    }
    return (String) result.get(2);
  }

  static class CreditRatingException extends RuntimeException {
    CreditRatingException(String status) {
      super(status);
    }
  }

  // data-access.md: The dictionary is a contract
  record Customer(
      String number, String name, String company, BigDecimal balance, BigDecimal overdue) {}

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

  // data-access.md: Connecting
  void verifyConnecting() throws Exception {
    String url = "jdbc:basis:" + host + "?database=ChileCompany";
    try (Connection connection = DriverManager.getConnection(url, user, password);
        PreparedStatement statement =
            connection.prepareStatement(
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
  }

  // data-access.md: Admin API
  void verifyAdminApi() throws Exception {
    BBjAdminBase admin =
        BBjAdminFactory.getBBjAdmin(InetAddress.getByName(host), 2002, false, user, password);
    try {
      BBjAdminDatabase database = admin.getDatabase("ChileCompany");
      String dictionary = database.getString(BBjAdminDatabase.DICTIONARY);
      String readOnly = database.getString(BBjAdminDatabase.READ_ONLY);
    } finally {
      admin.release();
    }
  }

  // async-and-writes.md: Keep the screen responsive
  private static final System.Logger LOGGER = System.getLogger("verify");
  private final Table<Customer> table = new Table<>();
  private final AtomicLong currentRequest = new AtomicLong();

  private void load(String lastNamePrefix) {
    long request = currentRequest.incrementAndGet();
    Environment env = Environment.getCurrent();
    status.setText("Loading customers…");
    CompletableFuture.supplyAsync(() -> query(lastNamePrefix), executor)
        .whenComplete(
            (list, error) ->
                Environment.runLater(
                    env,
                    () -> {
                      if (request != currentRequest.get()) {
                        return;
                      }
                      if (error != null) {
                        LOGGER.log(Level.ERROR, "Loading customers failed", error);
                        status.setText("The customers couldn't be loaded.");
                      } else {
                        table.setItems(list);
                        status.setText(
                            switch (list.size()) {
                              case 0 -> "No customer matches.";
                              case 1 -> "1 customer";
                              default -> list.size() + " customers";
                            });
                      }
                    }));
  }

  private List<Customer> query(String lastNamePrefix) {
    return List.of();
  }

  private String loadCustomerName(String customerId) {
    return "Customer " + customerId;
  }
}
