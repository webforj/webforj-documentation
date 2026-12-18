---
sidebar_position: 4
title: Transformatie
title_meta: Convert field values in Java data binding
sidebar_class_name: new-content
description: >-
  Converteer tussen UI- en modeldatatypen in webforJ-bindings door de
  Transformer-interface te implementeren en deze via useTransformer te koppelen.
_i18n_title_hash: 7793401b28a8b98f7f4ccce3a07c17df
_i18n_description_hash: 0ca2ed52367787afc09f3b0043208744
_i18n_hash: a8b59648aedfd51c3fbe0345af4e6fb5
---
Gegevenstransformaties zetten de gegevenstypen van UI-componenten om naar de gegevenstypen van je gegevensmodel, en omgekeerd. Zo blijven gegevenstypen compatibel en correct opgemaakt wanneer gegevens tussen de frontend en backend van je applicaties worden uitgewisseld.

:::tip
De transformerinstelling gebruik je het best wanneer het gegevenstype van de bean-eigenschap niet overeenkomt met het gegevenstype dat door de UI-componenten wordt verwerkt. Als je alleen gegevens van hetzelfde type wilt transformeren, heeft het instellen van [de getters en setters van de bindings](bindings#binding-getters-and-setters) de voorkeur.
:::

## Transformers configureren {#configuring-transformers}

Je configureert gegevenstransformaties rechtstreeks in je bindings, zodat je kunt bepalen hoe gegevens tijdens het databindingsproces worden getransformeerd.

Je kunt transformers aan een binding toevoegen met de methode `useTransformer` van `BindingBuilder`. Transformers moeten de interface `Transformer` implementeren, waarvoor methoden moeten worden gedefinieerd voor beide gegevensstromen: van het model naar de UI en van de UI naar het model.

```java
context.bind(salaryField, "salary")
  .useTransformer(new CurrencyTransformer())
  .add();
```

In het bovenstaande voorbeeld configureert de code een `CurrencyTransformer` om conversies af te handelen tussen het gegevenstype van het model (bijvoorbeeld BigDecimal) en de weergave in de UI (bijvoorbeeld een opgemaakte tekenreeks).

:::info
Elke binding is gekoppeld aan één transformer. Als een waarde meerdere transformatiestappen vereist, is het aanbevolen om hiervoor zelf een transformer te implementeren.
:::

## Een transformer implementeren {#implementing-a-transformer}

Hier volgt een voorbeeld van een eenvoudige transformer die een `LocalDate`-model omzet naar een `String`-weergave in de UI, en omgekeerd:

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

Deze transformer verwerkt datumvelden: datums worden opgemaakt wanneer ze in de UI worden weergegeven en vervolgens weer naar het model geparseerd.

### Transformers gebruiken in bindings {#using-transformers-in-bindings}

Nadat je een transformer hebt gedefinieerd, kun je deze gebruiken in meerdere bindings binnen je app. Dit is vooral handig voor standaardgegevensindelingen die in verschillende delen van je app op dezelfde manier moeten worden verwerkt.

```java
BindingContext<Employee> context = new BindingContext<>(Employee.class);
context.bind(startDateField, "startDate", String.class)
  .useTransformer(new DateTransformer())
  .add();
```

:::info Het type van de bean-eigenschap opgeven

In de methode `bind` is het essentieel om het type van de bean-eigenschap als derde parameter op te geven wanneer het gegevenstype dat door de UI-component wordt weergegeven, afwijkt van het gegevenstype dat in het model wordt gebruikt. Als de component bijvoorbeeld `startDateField` intern als een Java `LocalDate` verwerkt, maar de waarde in het model als een `String` wordt opgeslagen, zorgt het expliciet opgeven van het type als `String.class` ervoor dat het bindingsmechanisme de gegevens tussen de verschillende typen van de component en de bean correct verwerkt en converteert met behulp van de opgegeven transformer en validators.
:::

### Transformaties vereenvoudigen met `Transformer.of` {#simplifying-transforms-with-transformerof}

Je kunt de implementatie van zulke transformaties vereenvoudigen met de methode `Transformer.of` van `Transformer`. Deze methode is syntactische suiker en laat je een methode schrijven die transformaties inline afhandelt, in plaats van een klasse door te geven die de interface `Transformer` implementeert.

In het volgende voorbeeld verwerkt de code een interactie met een selectievakje in een reisapp. Gebruikers kunnen hiermee kiezen voor aanvullende diensten, zoals autoverhuur. De status `boolean` van het selectievakje moet worden omgezet naar de tekenreeks `"yes"` of `"no"` die het backendmodel gebruikt.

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

### Dynamische foutmeldingen voor transformers <DocChip chip='since' label='25.12' /> {#dynamic-transformer-error-messages}

Standaard is de foutmelding die wordt weergegeven wanneer een transformatie mislukt een statische tekenreeks. In apps die meerdere talen ondersteunen, kun je in plaats daarvan een `Supplier<String>` doorgeven. De melding wordt dan telkens opgehaald wanneer de transformatie mislukt:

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

De supplier wordt alleen aangeroepen wanneer de transformatie een `TransformationException` veroorzaakt. Zo komt de melding altijd overeen met de huidige landinstelling op het moment dat de fout optreedt.

#### Transformers die rekening houden met de landinstelling {#locale-aware-transformers}

Implementeer de interface `LocaleAware` voor herbruikbare transformers die intern toegang nodig hebben tot de huidige landinstelling, bijvoorbeeld om getallen of datums volgens regionale conventies op te maken. Wanneer de landinstelling verandert via `BindingContext.setLocale()`, geeft de context de nieuwe landinstelling automatisch door aan transformers die deze interface implementeren.

## Ingebouwde transformers {#included-transformers}

webforJ bevat transformers voor veelvoorkomende combinaties van componentwaarden en bean-eigenschappen in het pakket
<JavadocLink type="data" location="com/webforj/data/transformation/transformer/package-summary" code="true">com.webforj.data.transformation.transformer</JavadocLink>.

| Transformer | Componentwaarde | Bean-eigenschap | Beschrijving | Sinds |
|-------------|-----------------|---------------|--------------|-------|
| `DoubleIntegerTransformer` | `Double` | `Integer` | Wijst een breukwaarde en waarden buiten het bereik van `Integer` af. | 26.10 |
| `DoubleLongTransformer` | `Double` | `Long` | Wijst een breukwaarde en waarden buiten het bereik van `Long` af. | 26.10 |
| `DoubleFloatTransformer` | `Double` | `Float` | Wijst waarden buiten het bereik van `Float` af. | 26.10 |
| `DoubleBigDecimalTransformer` | `Double` | `BigDecimal` | Schrijft de cijfers van het getal zonder afsluitende nullen. | 26.10 |
| `LocalDateTimeInstantTransformer` | `LocalDateTime` | `Instant` | Gebruikt de [tijdzone van de bindingscontext](#time-zone). | 26.10 |
| `LocalDateTimeZonedDateTimeTransformer` | `LocalDateTime` | `ZonedDateTime` | Gebruikt de [tijdzone van de bindingscontext](#time-zone). | 26.10 |
| `HoursLocalTimeTransformer` | `Double` | `LocalTime` | Leest uren met een breuk, zodat `15.75` overeenkomt met `15:45`. | 24.10 |
| `JulianLocaleDateTransformer` | `Integer` | `LocalDate` | Leest een Juliaanse dagnummer. | 24.10 |
| `BlankStringTransformer` | `String` | `String` | Schrijft `null` voor lege of uit witruimte bestaande tekst. | 26.10 |
| `StringDurationTransformer` | `String` | `Duration` | Leest de indeling van `Duration.parse`, zoals `PT1H30M`. | 26.10 |
| `StringUuidTransformer` | `String` | `UUID` | Leest een UUID, zoals `123e4567-e89b-12d3-a456-426614174000`. | 26.10 |

`NumberField` en `MaskedNumberField` bevatten een `Double`, `DateTimeField` bevat een `LocalDateTime` en de tekstvelden bevatten een `String`.

### Een ingebouwde transformer gebruiken {#using-an-included-transformer}

Geef de transformer door aan `useTransformer`, net als een eigen transformer:

```java
NumberField quantity = new NumberField("Quantity");

BindingContext<Order> context = new BindingContext<>(Order.class);
context.bind(quantity, "quantity", Integer.class)
  .useTransformer(new DoubleIntegerTransformer())
  .add();
```

Geef bij [automatische binding](/docs/data-binding/automatic-binding) de naam op in de annotatie [`UseTransformer`](/docs/data-binding/automatic-binding#usetransformer-annotation):

```java
@UseTransformer(DoubleIntegerTransformer.class)
NumberField quantity = new NumberField("Quantity");
```

### Lege waarden en foutmeldingen {#empty-values-and-error-messages}

Met de transformers die zijn toegevoegd in versie 26.10 schrijft een lege component `null` naar de bean en blijft de component leeg als de eigenschap `null` is. Gebruik voor een eigenschap die geen waarde hoeft te hebben het wrapper-type, zoals `Integer` in plaats van `int`.

Wanneer een waarde niet kan worden getransformeerd, geeft de binding de melding van de transformer weer, bijvoorbeeld `The value must be a whole number between -2147483648 and 2147483647.` Een melding die aan `useTransformer` wordt doorgegeven of met het attribuut `message` van `UseTransformer` wordt ingesteld, vervangt deze.

:::info Grote getallen
Een `Double` kan elk geheel getal alleen exact bevatten tot en met `9007199254740992`. Een groter getal komt al afgerond binnen vanuit de component.
:::

### Tijdzone {#time-zone}

`DateTimeField` bevat een `LocalDateTime`, die geen tijdzone heeft. `LocalDateTimeInstantTransformer` en `LocalDateTimeZonedDateTimeTransformer` gebruiken de tijdzone van de `BindingContext`. De context gebruikt de standaardtijdzone van de server totdat je `setZone` aanroept.

```java
DateTimeField startsAt = new DateTimeField("Starts at");

BindingContext<Meeting> context = new BindingContext<>(Meeting.class);
context.setZone(ZoneId.of("Europe/Berlin"));
context.bind(startsAt, "startsAt", Instant.class)
  .useTransformer(new LocalDateTimeInstantTransformer())
  .add();
```

Met deze context schrijft 9 november 2026 om 14:30 in het veld het instant `2026-11-09T13:30:00Z`. Als je dat instant weer uitleest, wordt opnieuw 14:30 weergegeven.
