---
sidebar_position: 4
title: 转换
title_meta: Convert field values in Java data binding
sidebar_class_name: new-content
description: 在 webforJ 绑定中转换 UI 与模型数据类型，只需实现 Transformer 接口并通过 useTransformer 进行配置。
_i18n_title_hash: 7793401b28a8b98f7f4ccce3a07c17df
_i18n_description_hash: 0ca2ed52367787afc09f3b0043208744
_i18n_hash: a8b59648aedfd51c3fbe0345af4e6fb5
---
数据转换可在 UI 组件使用的数据类型与数据模型中的数据类型之间进行转换。这样可以确保数据类型兼容，并在应用的前端与后端之间传递数据时采用合适的格式。

:::tip
当 bean 属性的数据类型与 UI 组件处理的数据类型不匹配时，最适合使用转换器设置。如果只需转换相同类型的数据，建议配置[绑定的 getter 和 setter](bindings#binding-getters-and-setters)。
:::

## 配置转换器 {#configuring-transformers}

你可以直接在绑定中配置数据转换，从而定义数据绑定过程中应如何转换数据。

你可以使用 `BindingBuilder` 上的 `useTransformer` 方法向绑定添加转换器。转换器必须实现 `Transformer` 接口，该接口要求定义数据流两个方向的方法：从模型到 UI，以及从 UI 到模型。

```java
context.bind(salaryField, "salary")
  .useTransformer(new CurrencyTransformer())
  .add();
```

在上述示例中，代码配置了一个 `CurrencyTransformer`，用于在模型数据类型（例如 BigDecimal）与 UI 表示形式（例如格式化后的字符串）之间进行转换。

:::info
每个绑定都关联一个转换器。如果转换某个值需要多个步骤，建议自行实现一个转换器来处理这些步骤。
:::

## 实现转换器 {#implementing-a-transformer}

以下示例展示了如何实现一个简单的转换器，在 `LocalDate` 模型与 `String` UI 表示形式之间进行转换：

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

此转换器用于处理日期字段：在 UI 中显示日期时对其进行格式化，并在写回模型时将其解析为日期。

### 在绑定中使用转换器 {#using-transformers-in-bindings}

定义转换器后，你可以在应用的多个绑定中使用它。这种方法特别适用于需要在应用不同部分保持一致处理方式的标准数据格式。

```java
BindingContext<Employee> context = new BindingContext<>(Employee.class);
context.bind(startDateField, "startDate", String.class)
  .useTransformer(new DateTransformer())
  .add();
```

:::info 指定 Bean 属性类型

在 `bind` 方法中，当 UI 组件显示的数据类型与模型使用的数据类型不一致时，必须将 bean 属性的类型指定为第三个参数。例如，如果组件在内部将 `startDateField` 作为 Java `LocalDate` 处理，但模型中将其存储为 `String`，则明确指定类型为 `String.class`，即可告知绑定机制使用提供的转换器和验证器，准确处理并转换组件与 bean 使用的两种不同类型的数据。
:::

### 使用 `Transformer.of` 简化转换 {#simplifying-transforms-with-transformerof}

你可以使用 `Transformer` 提供的 `Transformer.of` 方法简化此类转换的实现。此方法是一种语法糖，让你可以直接编写内联处理转换的方法，而不必传入实现 `Transformer` 接口的类。

在以下示例中，代码处理旅行应用中的复选框交互，用户可以选择租车等附加服务。需要将复选框状态 `boolean` 转换为后端模型使用的字符串表示形式 `"yes"` 或 `"no"`。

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

### 动态转换器错误消息 <DocChip chip='since' label='25.12' /> {#dynamic-transformer-error-messages}

默认情况下，转换失败时显示的错误消息是静态字符串。在支持多种语言的应用中，你可以传入 `Supplier<String>`，以便在每次转换失败时解析消息：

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

只有当转换抛出 `TransformationException` 时，才会调用 supplier。这意味着错误发生时，消息始终会反映当前区域设置。

#### 区域设置感知型转换器 {#locale-aware-transformers}

对于需要在内部访问当前区域设置的可复用转换器（例如根据地区惯例格式化数字或日期），请实现 `LocaleAware` 接口。通过 `BindingContext.setLocale()` 更改区域设置时，上下文会自动将新的区域设置传递给实现了此接口的转换器。

## 内置转换器 {#included-transformers}

webforJ 在
<JavadocLink type="data" location="com/webforj/data/transformation/transformer/package-summary" code="true">com.webforj.data.transformation.transformer</JavadocLink>
包中提供了适用于常见组件值与 bean 属性类型组合的转换器。

| 转换器 | 组件值 | Bean 属性 | 功能 | 起始版本 |
|-------------|-----------------|---------------|--------------|-------|
| `DoubleIntegerTransformer` | `Double` | `Integer` | 遇到小数或超出 `Integer` 范围的值时拒绝转换。 | 26.10 |
| `DoubleLongTransformer` | `Double` | `Long` | 遇到小数或超出 `Long` 范围的值时拒绝转换。 | 26.10 |
| `DoubleFloatTransformer` | `Double` | `Float` | 遇到超出 `Float` 范围的值时拒绝转换。 | 26.10 |
| `DoubleBigDecimalTransformer` | `Double` | `BigDecimal` | 写入数字各位，不保留末尾的零。 | 26.10 |
| `LocalDateTimeInstantTransformer` | `LocalDateTime` | `Instant` | 使用[绑定上下文的时区](#time-zone)。 | 26.10 |
| `LocalDateTimeZonedDateTimeTransformer` | `LocalDateTime` | `ZonedDateTime` | 使用[绑定上下文的时区](#time-zone)。 | 26.10 |
| `HoursLocalTimeTransformer` | `Double` | `LocalTime` | 读取带小数的小时数，因此 `15.75` 表示 `15:45`。 | 24.10 |
| `JulianLocaleDateTransformer` | `Integer` | `LocalDate` | 读取儒略日数。 | 24.10 |
| `BlankStringTransformer` | `String` | `String` | 遇到空字符串或空白文本时写入 `null`。 | 26.10 |
| `StringDurationTransformer` | `String` | `Duration` | 读取 `Duration.parse` 使用的格式，例如 `PT1H30M`。 | 26.10 |
| `StringUuidTransformer` | `String` | `UUID` | 读取 UUID，例如 `123e4567-e89b-12d3-a456-426614174000`。 | 26.10 |

`NumberField` 和 `MaskedNumberField` 保存 `Double`，`DateTimeField` 保存 `LocalDateTime`，文本字段则保存 `String`。

### 使用内置转换器 {#using-an-included-transformer}

像使用自定义转换器一样，将转换器传递给 `useTransformer`：

```java
NumberField quantity = new NumberField("Quantity");

BindingContext<Order> context = new BindingContext<>(Order.class);
context.bind(quantity, "quantity", Integer.class)
  .useTransformer(new DoubleIntegerTransformer())
  .add();
```

使用[自动绑定](/docs/data-binding/automatic-binding)时，可在 [`UseTransformer` 注解](/docs/data-binding/automatic-binding#usetransformer-annotation)中指定转换器名称：

```java
@UseTransformer(DoubleIntegerTransformer.class)
NumberField quantity = new NumberField("Quantity");
```

### 空值与错误消息 {#empty-values-and-error-messages}

在 26.10 中添加的转换器会在组件为空时向 bean 写入 `null`，而属性为 `null` 时则会让组件保持空状态。对于可能没有值的属性，请使用包装类型，例如用 `Integer` 代替 `int`。

值无法转换时，绑定会报告转换器提供的消息，例如 `The value must be a whole number between -2147483648 and 2147483647.`。传递给 `useTransformer` 的消息，或通过 `UseTransformer` 的 `message` 属性设置的消息，会取代该消息。

:::info 大数值
只有不超过 `9007199254740992` 的整数，`Double` 才能精确表示。更大的数值从组件传入时已经经过舍入。
:::

### 时区 {#time-zone}

`DateTimeField` 保存的是不含时区信息的 `LocalDateTime`。`LocalDateTimeInstantTransformer` 和 `LocalDateTimeZonedDateTimeTransformer` 使用 `BindingContext` 的时区。在调用 `setZone` 之前，上下文会使用服务器的默认时区。

```java
DateTimeField startsAt = new DateTimeField("Starts at");

BindingContext<Meeting> context = new BindingContext<>(Meeting.class);
context.setZone(ZoneId.of("Europe/Berlin"));
context.bind(startsAt, "startsAt", Instant.class)
  .useTransformer(new LocalDateTimeInstantTransformer())
  .add();
```

在此上下文中，字段中的时间为 2026 年 11 月 9 日 14:30 时，写入的时刻为 `2026-11-09T13:30:00Z`；读取该时刻后，显示的时间也会是 14:30。
