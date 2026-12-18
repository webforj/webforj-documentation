---
sidebar_position: 4
title: Transformación
title_meta: Convert field values in Java data binding
sidebar_class_name: new-content
description: >-
  Convierte entre los tipos de datos de la interfaz y del modelo en los enlaces
  de webforJ implementando la interfaz Transformer y conectándola mediante
  useTransformer.
_i18n_title_hash: 7793401b28a8b98f7f4ccce3a07c17df
_i18n_description_hash: 0ca2ed52367787afc09f3b0043208744
_i18n_hash: a8b59648aedfd51c3fbe0345af4e6fb5
---
Las transformaciones de datos convierten los tipos de datos que usan los componentes de la interfaz de usuario en los de tu modelo de datos, y viceversa. Esto garantiza que los tipos de datos sean compatibles y tengan el formato adecuado al transferir datos entre el frontend y el backend de tus aplicaciones.

:::tip
La configuración del transformador es más útil cuando el tipo de dato de la propiedad del bean no coincide con el tipo de dato que manejan los componentes de la interfaz de usuario. Si solo necesitas transformar datos del mismo tipo, lo recomendable es configurar [los getters y setters de los bindings](bindings#binding-getters-and-setters).
:::

## Configuración de transformadores {#configuring-transformers}

Puedes configurar las transformaciones de datos directamente en los bindings para definir cómo se transformarán los datos durante el proceso de binding de datos.

Puedes añadir transformadores a un binding con el método `useTransformer` de `BindingBuilder`. Los transformadores deben implementar la interfaz `Transformer`, que requiere definir métodos para ambas direcciones del flujo de datos: del modelo a la interfaz de usuario y de la interfaz de usuario al modelo.

```java
context.bind(salaryField, "salary")
  .useTransformer(new CurrencyTransformer())
  .add();
```

En el ejemplo anterior, el código configura un `CurrencyTransformer` para convertir entre el tipo de dato del modelo (por ejemplo, `BigDecimal`) y la representación de la interfaz de usuario (por ejemplo, una cadena con formato).

:::info
Cada binding está asociado a un solo transformador. Si transformar un valor requiere varios pasos, se recomienda implementar un transformador propio para realizarlos.
:::

## Implementación de un transformador {#implementing-a-transformer}

Este es un ejemplo de implementación de un transformador sencillo que convierte entre un modelo `LocalDate` y su representación como `String` en la interfaz de usuario:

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

Este transformador gestiona los campos de fecha: da formato a las fechas cuando se muestran en la interfaz de usuario y las analiza para devolverlas al modelo.

### Uso de transformadores en bindings {#using-transformers-in-bindings}

Una vez definido un transformador, puedes aplicarlo a varios bindings de tu aplicación. Este enfoque resulta especialmente útil para formatos de datos estándar que deben gestionarse de manera uniforme en distintas partes de la aplicación.

```java
BindingContext<Employee> context = new BindingContext<>(Employee.class);
context.bind(startDateField, "startDate", String.class)
  .useTransformer(new DateTransformer())
  .add();
```

:::info Especificar el tipo de la propiedad del bean

En el método `bind`, es fundamental especificar el tipo de la propiedad del bean como tercer parámetro cuando hay una discrepancia entre el tipo de dato que muestra el componente de la interfaz de usuario y el tipo de dato que se usa en el modelo. Por ejemplo, si el componente maneja `startDateField` como un `LocalDate` de Java, pero el valor se almacena como `String` en el modelo, especificar explícitamente el tipo como `String.class` indica al mecanismo de binding que procese y convierta correctamente los datos entre los dos tipos distintos que usan el componente y el bean, mediante el transformador y los validadores proporcionados.
:::

### Simplificar las transformaciones con `Transformer.of` {#simplifying-transforms-with-transformerof}

Puedes simplificar la implementación de estas transformaciones con el método `Transformer.of` que proporciona `Transformer`. Este método es azúcar sintáctico y te permite escribir un método que gestione las transformaciones directamente, en lugar de pasar una clase que implemente la interfaz `Transformer`.

En el siguiente ejemplo, el código gestiona la interacción con una casilla de verificación en una aplicación de viajes donde los usuarios pueden optar por servicios adicionales, como el alquiler de un automóvil. El estado `boolean` de la casilla debe transformarse en una representación de cadena, `"yes"` o `"no"`, que usa el modelo del backend.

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

### Mensajes de error dinámicos de transformadores <DocChip chip='since' label='25.12' /> {#dynamic-transformer-error-messages}

De forma predeterminada, el mensaje de error que se muestra cuando falla una transformación es una cadena estática. En aplicaciones compatibles con varios idiomas, puedes pasar un `Supplier<String>` para que el mensaje se resuelva cada vez que falle una transformación:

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

El proveedor se invoca solo cuando la transformación lanza una `TransformationException`. Así, el mensaje siempre refleja la configuración regional actual en el momento del error.

#### Transformadores que tienen en cuenta la configuración regional {#locale-aware-transformers}

Para crear transformadores reutilizables que necesiten acceder internamente a la configuración regional actual —por ejemplo, para dar formato a números o fechas según las convenciones regionales—, implementa la interfaz `LocaleAware`. Cuando la configuración regional cambia mediante `BindingContext.setLocale()`, el contexto propaga automáticamente la nueva configuración a los transformadores que implementan esta interfaz.

## Transformadores incluidos {#included-transformers}

webforJ incluye transformadores para pares habituales de tipos de valor de componente y de propiedad de bean, en el paquete
<JavadocLink type="data" location="com/webforj/data/transformation/transformer/package-summary" code="true">com.webforj.data.transformation.transformer</JavadocLink>.

| Transformador | Valor del componente | Propiedad del bean | Función | Desde |
|-------------|-----------------|---------------|--------------|-------|
| `DoubleIntegerTransformer` | `Double` | `Integer` | Rechaza las fracciones y los valores fuera del rango de `Integer`. | 26.10 |
| `DoubleLongTransformer` | `Double` | `Long` | Rechaza las fracciones y los valores fuera del rango de `Long`. | 26.10 |
| `DoubleFloatTransformer` | `Double` | `Float` | Rechaza los valores fuera del rango de `Float`. | 26.10 |
| `DoubleBigDecimalTransformer` | `Double` | `BigDecimal` | Escribe los dígitos del número sin ceros finales. | 26.10 |
| `LocalDateTimeInstantTransformer` | `LocalDateTime` | `Instant` | Usa la [zona horaria del contexto de binding](#time-zone). | 26.10 |
| `LocalDateTimeZonedDateTimeTransformer` | `LocalDateTime` | `ZonedDateTime` | Usa la [zona horaria del contexto de binding](#time-zone). | 26.10 |
| `HoursLocalTimeTransformer` | `Double` | `LocalTime` | Interpreta las horas con fracciones; por ejemplo, `15.75` equivale a `15:45`. | 24.10 |
| `JulianLocaleDateTransformer` | `Integer` | `LocalDate` | Interpreta un número de día juliano. | 24.10 |
| `BlankStringTransformer` | `String` | `String` | Escribe `null` si el texto está vacío o contiene solo espacios en blanco. | 26.10 |
| `StringDurationTransformer` | `String` | `Duration` | Interpreta el formato de `Duration.parse`, como `PT1H30M`. | 26.10 |
| `StringUuidTransformer` | `String` | `UUID` | Interpreta un UUID como `123e4567-e89b-12d3-a456-426614174000`. | 26.10 |

`NumberField` y `MaskedNumberField` contienen un `Double`, `DateTimeField` contiene un `LocalDateTime` y los campos de texto contienen un `String`.

### Uso de un transformador incluido {#using-an-included-transformer}

Pasa el transformador a `useTransformer`, igual que harías con un transformador propio:

```java
NumberField quantity = new NumberField("Quantity");

BindingContext<Order> context = new BindingContext<>(Order.class);
context.bind(quantity, "quantity", Integer.class)
  .useTransformer(new DoubleIntegerTransformer())
  .add();
```

Con el [binding automático](/docs/data-binding/automatic-binding), especifica su nombre en la [anotación `UseTransformer`](/docs/data-binding/automatic-binding#usetransformer-annotation):

```java
@UseTransformer(DoubleIntegerTransformer.class)
NumberField quantity = new NumberField("Quantity");
```

### Valores vacíos y mensajes de error {#empty-values-and-error-messages}

Con los transformadores añadidos en la versión 26.10, un componente vacío escribe `null` en el bean, y una propiedad con valor `null` deja el componente vacío. Para una propiedad que puede no tener valor, usa el tipo envoltorio, como `Integer` en lugar de `int`.

Cuando no se puede transformar un valor, el binding informa el mensaje del transformador; por ejemplo, `The value must be a whole number between -2147483648 and 2147483647.`. Un mensaje pasado a `useTransformer` o definido con el atributo `message` de `UseTransformer` lo reemplaza.

:::info Números grandes
Un `Double` puede representar exactamente todos los números enteros solo hasta `9007199254740992`. Si el número es mayor, el componente ya lo proporciona redondeado.
:::

### Zona horaria {#time-zone}

`DateTimeField` contiene un `LocalDateTime`, que no tiene zona horaria. `LocalDateTimeInstantTransformer` y `LocalDateTimeZonedDateTimeTransformer` usan la zona horaria de `BindingContext`. El contexto usa la zona horaria predeterminada del servidor hasta que se llama a `setZone`.

```java
DateTimeField startsAt = new DateTimeField("Starts at");

BindingContext<Meeting> context = new BindingContext<>(Meeting.class);
context.setZone(ZoneId.of("Europe/Berlin"));
context.bind(startsAt, "startsAt", Instant.class)
  .useTransformer(new LocalDateTimeInstantTransformer())
  .add();
```

Con este contexto, el 9 de noviembre de 2026 a las 14:30 en el campo se escribe como el instante `2026-11-09T13:30:00Z`, y al leer ese instante se vuelve a mostrar 14:30.
