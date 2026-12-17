---
sidebar_position: 4
title: Transformation
title_meta: "Convert field values in Java data binding"
sidebar_class_name: new-content
description: Convert between UI and model data types in webforJ bindings by implementing the Transformer interface and wiring it via useTransformer.
---

Data transformations convert between the data types used in UI components and those in your data model. This keeps data types compatible and appropriately formatted when moving data between the frontend and backend of your applications.

:::tip
The transformer setting is best used when the data type of the bean property doesn't match the data type handled by the UI components. If you simply need to transform data of the same type, configuring [the bindings' getters and setters](bindings#binding-getters-and-setters) is the preferred approach.
:::

## Configuring transformers {#configuring-transformers}

You configure data transformations directly within your bindings, enabling you to define how data should be transformed during the data binding process.

You can add transformers to a binding using the `useTransformer` method on the `BindingBuilder`. Transformers must implement the `Transformer` interface, which requires defining methods for both directions of data flow: from model to UI and from UI to model.

```java
context.bind(salaryField, "salary")
  .useTransformer(new CurrencyTransformer())
  .add();
```

In the example above, the code configures a `CurrencyTransformer` to handle conversions between the model data type (for example, BigDecimal) and the UI representation (for example, a formatted string).

:::info
Each binding is associated with a single transformer. If transforming a value requires multiple steps, it's recommend to implement your own transformer for these steps.
:::

## Implementing a transformer {#implementing-a-transformer}

Here's an example of implementing a simple transformer that converts between a `LocalDate` model and a `String` UI representation:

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

This transformer handles date fields, formatting dates when displayed in the UI and parsing them back into the model.

### Using transformers in bindings {#using-transformers-in-bindings}

Once you have defined a transformer, you can apply it across multiple bindings within your app. This approach is particularly useful for standard data formats that need consistent handling across different parts of your app.

```java
BindingContext<Employee> context = new BindingContext<>(Employee.class);
context.bind(startDateField, "startDate", String.class)
  .useTransformer(new DateTransformer())
  .add();
```

:::info Specifying the Bean Property Type

In the `bind` method, specifying the type of the bean property as the third parameter is essential when there is a discrepancy between the data type displayed by the UI component and the data type used in the model. For instance, if the component handles `startDateField` as a Java `LocalDate` within the component but stored as a `String` in the model, explicitly defining the type as `String.class` tells the binding mechanism to accurately process and convert the data between the two different types used by the component and the bean using the provided transformer and validators.
:::

### Simplifying transforms with `Transformer.of` {#simplifying-transforms-with-transformerof}

It's possible to simplify the implementation of such transformations using the `Transformer.of` method provided by the `Transformer`. This method is syntactic sugar, and allows you to write a method that handles transformations inline, rather than passing a class implementing the `Transformer` interface.

In the following example, the code handles a checkbox interaction within a travel app where users can opt for additional services like car rental. The checkbox state `boolean` needs to be transformed into a string representation `"yes"` or `"no"` that the backend model uses.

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

### Dynamic transformer error messages <DocChip chip='since' label='25.12' /> {#dynamic-transformer-error-messages}

By default, the error message shown when a transformation fails is a static string. In apps that support multiple languages, you can pass a `Supplier<String>` instead so the message is resolved each time the transformation fails:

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

The supplier is invoked only when the transformation throws a `TransformationException`. This means the message always reflects the current locale at the time of failure.

#### Locale-aware transformers {#locale-aware-transformers}

For reusable transformers that need access to the current locale internally (for example, to format numbers or dates according to regional conventions), implement the `LocaleAware` interface. When the locale changes via `BindingContext.setLocale()`, the context automatically propagates the new locale to transformers that implement this interface.

## Included transformers {#included-transformers}

webforJ includes transformers for common pairs of component value and bean property type, in the
<JavadocLink type="data" location="com/webforj/data/transformation/transformer/package-summary" code="true">com.webforj.data.transformation.transformer</JavadocLink> package.

| Transformer | Component value | Bean property | What it does | Since |
|-------------|-----------------|---------------|--------------|-------|
| `DoubleIntegerTransformer` | `Double` | `Integer` | Rejects a fraction and a value outside the `Integer` range. | 26.10 |
| `DoubleLongTransformer` | `Double` | `Long` | Rejects a fraction and a value outside the `Long` range. | 26.10 |
| `DoubleFloatTransformer` | `Double` | `Float` | Rejects a value outside the `Float` range. | 26.10 |
| `DoubleBigDecimalTransformer` | `Double` | `BigDecimal` | Writes the digits of the number without trailing zeros. | 26.10 |
| `LocalDateTimeInstantTransformer` | `LocalDateTime` | `Instant` | Uses the [time zone of the binding context](#time-zone). | 26.10 |
| `LocalDateTimeZonedDateTimeTransformer` | `LocalDateTime` | `ZonedDateTime` | Uses the [time zone of the binding context](#time-zone). | 26.10 |
| `HoursLocalTimeTransformer` | `Double` | `LocalTime` | Reads hours with a fraction, so `15.75` is `15:45`. | 24.10 |
| `JulianLocaleDateTransformer` | `Integer` | `LocalDate` | Reads a Julian day number. | 24.10 |
| `BlankStringTransformer` | `String` | `String` | Writes `null` for empty or blank text. | 26.10 |
| `StringDurationTransformer` | `String` | `Duration` | Reads the format of `Duration.parse`, such as `PT1H30M`. | 26.10 |
| `StringUuidTransformer` | `String` | `UUID` | Reads a UUID such as `123e4567-e89b-12d3-a456-426614174000`. | 26.10 |

`NumberField` and `MaskedNumberField` hold a `Double`, `DateTimeField` holds a `LocalDateTime`, and the text fields hold a `String`.

### Using an included transformer {#using-an-included-transformer}

Pass the transformer to `useTransformer`, like a transformer of your own:

```java
NumberField quantity = new NumberField("Quantity");

BindingContext<Order> context = new BindingContext<>(Order.class);
context.bind(quantity, "quantity", Integer.class)
  .useTransformer(new DoubleIntegerTransformer())
  .add();
```

With [automatic binding](/docs/data-binding/automatic-binding), name it in the [`UseTransformer` annotation](/docs/data-binding/automatic-binding#usetransformer-annotation):

```java
@UseTransformer(DoubleIntegerTransformer.class)
NumberField quantity = new NumberField("Quantity");
```

### Empty values and error messages {#empty-values-and-error-messages}

With the transformers added in 26.10, an empty component writes `null` to the bean, and a `null` property leaves the component empty. For a property that may have no value, use the wrapper type, such as `Integer` instead of `int`.

When a value can't be transformed, the binding reports the message of the transformer, for example `The value must be a whole number between -2147483648 and 2147483647.` A message passed to `useTransformer`, or set with the `message` attribute of `UseTransformer`, replaces it.

:::info Large numbers
A `Double` holds every whole number exactly only up to `9007199254740992`. A larger number already arrives rounded from the component.
:::

### Time zone {#time-zone}

`DateTimeField` holds a `LocalDateTime`, which has no time zone. `LocalDateTimeInstantTransformer` and `LocalDateTimeZonedDateTimeTransformer` take the time zone of the `BindingContext`. The context uses the default time zone of the server until you call `setZone`.

```java
DateTimeField startsAt = new DateTimeField("Starts at");

BindingContext<Meeting> context = new BindingContext<>(Meeting.class);
context.setZone(ZoneId.of("Europe/Berlin"));
context.bind(startsAt, "startsAt", Instant.class)
  .useTransformer(new LocalDateTimeInstantTransformer())
  .add();
```

With this context, November 9, 2026 at 14:30 in the field writes the instant `2026-11-09T13:30:00Z`, and reading that instant shows 14:30 again.
