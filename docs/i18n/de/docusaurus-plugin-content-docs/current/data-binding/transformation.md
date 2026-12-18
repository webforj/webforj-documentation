---
sidebar_position: 4
title: Transformation
title_meta: Convert field values in Java data binding
sidebar_class_name: new-content
description: >-
  Wandeln Sie in webforJ-Bindings zwischen UI- und Modelldatentypen um, indem
  Sie das Transformer-Interface implementieren und es über useTransformer
  einbinden.
_i18n_title_hash: 7793401b28a8b98f7f4ccce3a07c17df
_i18n_description_hash: 0ca2ed52367787afc09f3b0043208744
_i18n_hash: a8b59648aedfd51c3fbe0345af4e6fb5
---
Datentransformationen wandeln zwischen den Datentypen um, die in UI-Komponenten und in Ihrem Datenmodell verwendet werden. Dadurch bleiben die Datentypen kompatibel und werden beim Übertragen von Daten zwischen Frontend und Backend Ihrer Anwendungen passend formatiert.

:::tip
Die Transformator-Einstellung eignet sich am besten, wenn der Datentyp der Bean-Eigenschaft nicht mit dem Datentyp übereinstimmt, den die UI-Komponenten verarbeiten. Wenn Sie lediglich Daten desselben Typs umwandeln müssen, empfiehlt sich stattdessen die Konfiguration der [Getter und Setter der Bindings](bindings#binding-getters-and-setters).
:::

## Transformatoren konfigurieren {#configuring-transformers}

Sie konfigurieren Datentransformationen direkt in Ihren Bindings und können so festlegen, wie Daten während der Datenbindung umgewandelt werden sollen.

Mit der Methode `useTransformer` auf dem `BindingBuilder` können Sie einem Binding Transformatoren hinzufügen. Transformatoren müssen das `Transformer`-Interface implementieren, für das Methoden für beide Datenflussrichtungen definiert werden müssen: vom Modell zur UI und von der UI zum Modell.

```java
context.bind(salaryField, "salary")
  .useTransformer(new CurrencyTransformer())
  .add();
```

Im obigen Beispiel konfiguriert der Code einen `CurrencyTransformer`, der Umwandlungen zwischen dem Datentyp des Modells (z. B. BigDecimal) und der UI-Darstellung (z. B. einer formatierten Zeichenfolge) übernimmt.

:::info
Jedes Binding ist einem einzelnen Transformator zugeordnet. Wenn die Umwandlung eines Werts mehrere Schritte erfordert, empfiehlt es sich, einen eigenen Transformator für diese Schritte zu implementieren.
:::

## Einen Transformator implementieren {#implementing-a-transformer}

Hier sehen Sie ein Beispiel für die Implementierung eines einfachen Transformators, der zwischen einem `LocalDate`-Modell und einer `String`-UI-Darstellung umwandelt:

```java
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

import com.webforj.data.transformation.TransformationException;
import com.webforj.data.transformation.transformer.Transformer;

public class DateTransformer implements Transformer<LocalDate, String> {
  private DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

  @Override
  public LocalDate transformToComponent(String modelValue) {
    try {
      return LocalDate.parse(modelValue, formatter);
    } catch (Exception e) {
      throw new TransformationException("Invalid date format");
    }
  }

  @Override
  public String transformToModel(LocalDate componentValue) {
    try {
      return componentValue.format(formatter);
    } catch (Exception e) {
      throw new TransformationException("Invalid date format");
    }
  }
}
```

Dieser Transformator verarbeitet Datumsfelder, indem er Datumsangaben für die Anzeige in der UI formatiert und sie zurück ins Modell parst.

### Transformatoren in Bindings verwenden {#using-transformers-in-bindings}

Nachdem Sie einen Transformator definiert haben, können Sie ihn in mehreren Bindings Ihrer App verwenden. Das ist besonders nützlich für standardisierte Datenformate, die in verschiedenen Bereichen Ihrer App einheitlich verarbeitet werden müssen.

```java
BindingContext<Employee> context = new BindingContext<>(Employee.class);
context.bind(startDateField, "startDate", String.class)
  .useTransformer(new DateTransformer())
  .add();
```

:::info Bean-Eigenschaftstyp angeben

Bei der `bind`-Methode muss der Typ der Bean-Eigenschaft als dritter Parameter angegeben werden, wenn es einen Unterschied zwischen dem von der UI-Komponente angezeigten Datentyp und dem im Modell verwendeten Datentyp gibt. Wenn die Komponente beispielsweise `startDateField` intern als Java-`LocalDate` verarbeitet, der Wert im Modell jedoch als `String` gespeichert wird, sorgt die explizite Angabe von `String.class` dafür, dass der Binding-Mechanismus die Daten zwischen den unterschiedlichen, von der Komponente und der Bean verwendeten Typen mithilfe des bereitgestellten Transformators und der Validatoren korrekt verarbeitet und umwandelt.
:::

### Transformationen mit `Transformer.of` vereinfachen {#simplifying-transforms-with-transformerof}

Die Implementierung solcher Transformationen lässt sich mit der von `Transformer` bereitgestellten Methode `Transformer.of` vereinfachen. Diese Methode ist syntaktischer Zucker und ermöglicht es Ihnen, eine Methode zu schreiben, die Transformationen direkt verarbeitet, anstatt eine Klasse zu übergeben, die das `Transformer`-Interface implementiert.

Im folgenden Beispiel verarbeitet der Code eine Checkbox-Interaktion in einer Reise-App, in der Nutzer zusätzliche Dienste wie einen Mietwagen auswählen können. Der `boolean`-Zustand der Checkbox muss in die Zeichenfolgendarstellung `"yes"` oder `"no"` umgewandelt werden, die das Backend-Modell verwendet.

```java
CheckBox carRental = new CheckBox("Car Rental");
BindingContext<Trip> context = new BindingContext<>(Trip.class, true);
context.bind(carRental, "carRental", String.class)
  .useTransformer(
      Transformer.of(
        // convert component value to model value
        bool -> Boolean.TRUE.equals(bool) ? "yes" : "no",
        // convert model value to component value
        str -> str.equals("yes")
      ),

      // in case transformation fails, show the following
      // message
      "Checkbox must be checked"
  )
  .add();
```

### Dynamische Fehlermeldungen für Transformatoren <DocChip chip='since' label='25.12' /> {#dynamic-transformer-error-messages}

Standardmäßig ist die Fehlermeldung, die bei einer fehlgeschlagenen Transformation angezeigt wird, eine statische Zeichenfolge. In Apps, die mehrere Sprachen unterstützen, können Sie stattdessen einen `Supplier<String>` übergeben, damit die Meldung bei jedem Fehlschlagen der Transformation neu aufgelöst wird:

```java {7}
context.bind(quantityField, "quantity", Integer.class)
  .useTransformer(
    Transformer.of(
      str -> Integer.parseInt(str),
      val -> String.valueOf(val)
    ),
    () -> t("validation.quantity.invalid")
  )
  .add();
```

Der Supplier wird nur aufgerufen, wenn die Transformation eine `TransformationException` auslöst. Dadurch entspricht die Meldung zum Zeitpunkt des Fehlers immer der aktuellen Spracheinstellung.

#### Sprachabhängige Transformatoren {#locale-aware-transformers}

Implementieren Sie für wiederverwendbare Transformatoren, die intern auf die aktuelle Spracheinstellung zugreifen müssen (z. B. um Zahlen oder Datumsangaben gemäß regionalen Konventionen zu formatieren), das `LocaleAware`-Interface. Wenn sich die Spracheinstellung über `BindingContext.setLocale()` ändert, überträgt der Kontext die neue Spracheinstellung automatisch an Transformatoren, die dieses Interface implementieren.

## Enthaltene Transformatoren {#included-transformers}

webforJ enthält Transformatoren für gängige Kombinationen aus Komponentenwerten und Bean-Eigenschaftstypen im Paket
<JavadocLink type="data" location="com/webforj/data/transformation/transformer/package-summary" code="true">com.webforj.data.transformation.transformer</JavadocLink>.

| Transformator | Komponentenwert | Bean-Eigenschaft | Beschreibung | Seit |
|-------------|-----------------|---------------|--------------|-------|
| `DoubleIntegerTransformer` | `Double` | `Integer` | Weist Bruchteile und Werte außerhalb des `Integer`-Wertebereichs zurück. | 26.10 |
| `DoubleLongTransformer` | `Double` | `Long` | Weist Bruchteile und Werte außerhalb des `Long`-Wertebereichs zurück. | 26.10 |
| `DoubleFloatTransformer` | `Double` | `Float` | Weist Werte außerhalb des `Float`-Wertebereichs zurück. | 26.10 |
| `DoubleBigDecimalTransformer` | `Double` | `BigDecimal` | Schreibt die Ziffern der Zahl ohne nachfolgende Nullen. | 26.10 |
| `LocalDateTimeInstantTransformer` | `LocalDateTime` | `Instant` | Verwendet die [Zeitzone des Binding-Kontexts](#time-zone). | 26.10 |
| `LocalDateTimeZonedDateTimeTransformer` | `LocalDateTime` | `ZonedDateTime` | Verwendet die [Zeitzone des Binding-Kontexts](#time-zone). | 26.10 |
| `HoursLocalTimeTransformer` | `Double` | `LocalTime` | Liest Stunden mit einem Bruchteil ein, sodass `15.75` als `15:45` interpretiert wird. | 24.10 |
| `JulianLocaleDateTransformer` | `Integer` | `LocalDate` | Liest eine Julianische Tageszahl ein. | 24.10 |
| `BlankStringTransformer` | `String` | `String` | Schreibt `null` für leeren oder aus Leerzeichen bestehenden Text. | 26.10 |
| `StringDurationTransformer` | `String` | `Duration` | Liest das Format von `Duration.parse`, z. B. `PT1H30M`. | 26.10 |
| `StringUuidTransformer` | `String` | `UUID` | Liest eine UUID ein, z. B. `123e4567-e89b-12d3-a456-426614174000`. | 26.10 |

`NumberField` und `MaskedNumberField` enthalten einen `Double`-Wert, `DateTimeField` enthält einen `LocalDateTime`-Wert und Textfelder enthalten einen `String`.

### Einen enthaltenen Transformator verwenden {#using-an-included-transformer}

Übergeben Sie den Transformator an `useTransformer`, wie Sie es auch mit einem eigenen Transformator tun würden:

```java
NumberField quantity = new NumberField("Quantity");

BindingContext<Order> context = new BindingContext<>(Order.class);
context.bind(quantity, "quantity", Integer.class)
  .useTransformer(new DoubleIntegerTransformer())
  .add();
```

Bei [automatischem Binding](/docs/data-binding/automatic-binding) geben Sie den Namen in der [`UseTransformer`-Annotation](/docs/data-binding/automatic-binding#usetransformer-annotation) an:

```java
@UseTransformer(DoubleIntegerTransformer.class)
NumberField quantity = new NumberField("Quantity");
```

### Leere Werte und Fehlermeldungen {#empty-values-and-error-messages}

Bei den in 26.10 hinzugefügten Transformatoren schreibt eine leere Komponente `null` in die Bean, und bei einer `null`-Eigenschaft bleibt die Komponente leer. Verwenden Sie für Eigenschaften, die keinen Wert enthalten müssen, den Wrapper-Typ, z. B. `Integer` statt `int`.

Wenn ein Wert nicht umgewandelt werden kann, meldet das Binding die Fehlermeldung des Transformators, z. B. `The value must be a whole number between -2147483648 and 2147483647.` Eine an `useTransformer` übergebene Meldung oder eine mit dem Attribut `message` von `UseTransformer` festgelegte Meldung ersetzt sie.

:::info Große Zahlen
Ein `Double` kann ganze Zahlen nur bis einschließlich `9007199254740992` exakt darstellen. Eine größere Zahl kommt bereits gerundet von der Komponente an.
:::

### Zeitzone {#time-zone}

`DateTimeField` enthält einen `LocalDateTime`-Wert, der keine Zeitzone hat. `LocalDateTimeInstantTransformer` und `LocalDateTimeZonedDateTimeTransformer` verwenden die Zeitzone des `BindingContext`. Der Kontext verwendet die Standardzeitzone des Servers, bis Sie `setZone` aufrufen.

```java
DateTimeField startsAt = new DateTimeField("Starts at");

BindingContext<Meeting> context = new BindingContext<>(Meeting.class);
context.setZone(ZoneId.of("Europe/Berlin"));
context.bind(startsAt, "startsAt", Instant.class)
  .useTransformer(new LocalDateTimeInstantTransformer())
  .add();
```

Mit diesem Kontext wird der 9. November 2026 um 14:30 Uhr im Feld als Instant `2026-11-09T13:30:00Z` gespeichert. Beim Auslesen dieses Instants wird wieder 14:30 Uhr angezeigt.
