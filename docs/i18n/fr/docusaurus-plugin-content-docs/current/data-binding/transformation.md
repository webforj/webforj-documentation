---
sidebar_position: 4
title: Transformation
title_meta: Convert field values in Java data binding
sidebar_class_name: new-content
description: >-
  Convertissez les types de données entre l’interface utilisateur et le modèle
  dans les liaisons webforJ en implémentant l’interface Transformer et en la
  configurant via useTransformer.
_i18n_title_hash: 7793401b28a8b98f7f4ccce3a07c17df
_i18n_description_hash: 0ca2ed52367787afc09f3b0043208744
_i18n_hash: a8b59648aedfd51c3fbe0345af4e6fb5
---
Les transformations de données convertissent les types de données utilisés par les composants d’interface utilisateur en ceux de votre modèle de données, et inversement. Elles assurent la compatibilité et le formatage approprié des types de données lors de leur transfert entre le frontend et le backend de vos applications.

:::tip
Le paramètre de transformation est particulièrement utile lorsque le type de données de la propriété du bean ne correspond pas au type de données traité par les composants d’interface utilisateur. Si vous avez simplement besoin de transformer des données d’un même type, il est préférable de configurer [les getters et les setters des liaisons](bindings#binding-getters-and-setters).
:::

## Configuration des transformateurs {#configuring-transformers}

Configurez les transformations de données directement dans vos liaisons afin de définir la manière dont les données doivent être transformées pendant le processus de liaison de données.

Vous pouvez ajouter des transformateurs à une liaison à l’aide de la méthode `useTransformer` de `BindingBuilder`. Les transformateurs doivent implémenter l’interface `Transformer`, qui nécessite de définir des méthodes pour les deux sens du flux de données : du modèle vers l’interface utilisateur et de l’interface utilisateur vers le modèle.

```java
context.bind(salaryField, "salary")
  .useTransformer(new CurrencyTransformer())
  .add();
```

Dans l’exemple ci-dessus, le code configure un `CurrencyTransformer` pour gérer les conversions entre le type de données du modèle (par exemple, `BigDecimal`) et sa représentation dans l’interface utilisateur (par exemple, une chaîne formatée).

:::info
Chaque liaison est associée à un seul transformateur. Si la transformation d’une valeur nécessite plusieurs étapes, il est recommandé d’implémenter votre propre transformateur pour les effectuer.
:::

## Implémentation d’un transformateur {#implementing-a-transformer}

Voici un exemple d’implémentation d’un transformateur simple qui convertit un modèle `LocalDate` en une représentation `String` dans l’interface utilisateur, et inversement :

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

Ce transformateur traite les champs de date, en formatant les dates affichées dans l’interface utilisateur et en les analysant pour les convertir à nouveau dans le modèle.

### Utilisation des transformateurs dans les liaisons {#using-transformers-in-bindings}

Une fois un transformateur défini, vous pouvez l’appliquer à plusieurs liaisons dans votre application. Cette approche est particulièrement utile pour les formats de données standard qui doivent être traités de manière cohérente dans différentes parties de votre application.

```java
BindingContext<Employee> context = new BindingContext<>(Employee.class);
context.bind(startDateField, "startDate", String.class)
  .useTransformer(new DateTransformer())
  .add();
```

:::info Spécification du type de la propriété du bean

Dans la méthode `bind`, il est essentiel de spécifier le type de la propriété du bean en troisième paramètre lorsque le type de données affiché par le composant d’interface utilisateur diffère de celui utilisé dans le modèle. Par exemple, si le composant traite `startDateField` comme un `LocalDate` Java, mais que la valeur est stockée sous forme de `String` dans le modèle, indiquer explicitement le type `String.class` permet au mécanisme de liaison de traiter et de convertir correctement les données entre les deux types utilisés par le composant et le bean, à l’aide du transformateur et des validateurs fournis.
:::

### Simplification des transformations avec `Transformer.of` {#simplifying-transforms-with-transformerof}

Il est possible de simplifier l’implémentation de telles transformations à l’aide de la méthode `Transformer.of` fournie par `Transformer`. Cette méthode est du sucre syntaxique qui permet d’écrire une méthode gérant les transformations directement, plutôt que de passer une classe implémentant l’interface `Transformer`.

Dans l’exemple suivant, le code traite l’interaction avec une case à cocher dans une application de voyage où les utilisateurs peuvent choisir des services supplémentaires, comme la location d’une voiture. L’état `boolean` de la case à cocher doit être transformé en une représentation sous forme de chaîne, `"yes"` ou `"no"`, utilisée par le modèle backend.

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

### Messages d’erreur dynamiques des transformateurs <DocChip chip='since' label='25.12' /> {#dynamic-transformer-error-messages}

Par défaut, le message d’erreur affiché lorsqu’une transformation échoue est une chaîne statique. Dans les applications prenant en charge plusieurs langues, vous pouvez passer un `Supplier<String>` à la place afin que le message soit résolu à chaque échec de transformation :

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

Le fournisseur n’est appelé que lorsque la transformation lève une `TransformationException`. Le message reflète ainsi toujours la langue et la région actives au moment de l’échec.

#### Transformateurs tenant compte de la langue et de la région {#locale-aware-transformers}

Pour les transformateurs réutilisables qui doivent accéder en interne à la langue et à la région actives (par exemple, pour formater les nombres ou les dates selon les conventions régionales), implémentez l’interface `LocaleAware`. Lorsque la langue et la région sont modifiées via `BindingContext.setLocale()`, le contexte propage automatiquement les nouvelles valeurs aux transformateurs qui implémentent cette interface.

## Transformateurs inclus {#included-transformers}

webforJ inclut des transformateurs pour les paires courantes de types de valeur de composant et de propriété de bean, dans le package
<JavadocLink type="data" location="com/webforj/data/transformation/transformer/package-summary" code="true">com.webforj.data.transformation.transformer</JavadocLink>.

| Transformateur | Valeur du composant | Propriété du bean | Fonctionnement | Depuis |
|-------------|-----------------|---------------|--------------|-------|
| `DoubleIntegerTransformer` | `Double` | `Integer` | Rejette les fractions et les valeurs hors de la plage de `Integer`. | 26.10 |
| `DoubleLongTransformer` | `Double` | `Long` | Rejette les fractions et les valeurs hors de la plage de `Long`. | 26.10 |
| `DoubleFloatTransformer` | `Double` | `Float` | Rejette les valeurs hors de la plage de `Float`. | 26.10 |
| `DoubleBigDecimalTransformer` | `Double` | `BigDecimal` | Écrit les chiffres du nombre sans zéros finaux. | 26.10 |
| `LocalDateTimeInstantTransformer` | `LocalDateTime` | `Instant` | Utilise le [fuseau horaire du contexte de liaison](#time-zone). | 26.10 |
| `LocalDateTimeZonedDateTimeTransformer` | `LocalDateTime` | `ZonedDateTime` | Utilise le [fuseau horaire du contexte de liaison](#time-zone). | 26.10 |
| `HoursLocalTimeTransformer` | `Double` | `LocalTime` | Lit les heures avec une fraction ; ainsi, `15.75` correspond à `15:45`. | 24.10 |
| `JulianLocaleDateTransformer` | `Integer` | `LocalDate` | Lit un numéro de jour julien. | 24.10 |
| `BlankStringTransformer` | `String` | `String` | Écrit `null` pour un texte vide ou composé uniquement d’espaces. | 26.10 |
| `StringDurationTransformer` | `String` | `Duration` | Lit le format de `Duration.parse`, par exemple `PT1H30M`. | 26.10 |
| `StringUuidTransformer` | `String` | `UUID` | Lit un UUID, par exemple `123e4567-e89b-12d3-a456-426614174000`. | 26.10 |

`NumberField` et `MaskedNumberField` contiennent un `Double`, `DateTimeField` contient un `LocalDateTime`, et les champs de texte contiennent une `String`.

### Utilisation d’un transformateur inclus {#using-an-included-transformer}

Passez le transformateur à `useTransformer`, comme vous le feriez pour un transformateur que vous avez créé :

```java
NumberField quantity = new NumberField("Quantity");

BindingContext<Order> context = new BindingContext<>(Order.class);
context.bind(quantity, "quantity", Integer.class)
  .useTransformer(new DoubleIntegerTransformer())
  .add();
```

Avec la [liaison automatique](/docs/data-binding/automatic-binding), indiquez son nom dans l’[annotation `UseTransformer`](/docs/data-binding/automatic-binding#usetransformer-annotation) :

```java
@UseTransformer(DoubleIntegerTransformer.class)
NumberField quantity = new NumberField("Quantity");
```

### Valeurs vides et messages d’erreur {#empty-values-and-error-messages}

Avec les transformateurs ajoutés en 26.10, un composant vide écrit `null` dans le bean, et une propriété `null` laisse le composant vide. Pour une propriété qui peut ne pas avoir de valeur, utilisez le type enveloppe, par exemple `Integer` au lieu de `int`.

Lorsqu’une valeur ne peut pas être transformée, la liaison signale le message du transformateur, par exemple `The value must be a whole number between -2147483648 and 2147483647.`. Un message passé à `useTransformer`, ou défini à l’aide de l’attribut `message` de `UseTransformer`, le remplace.

:::info Nombres élevés
Un `Double` ne représente exactement tous les nombres entiers que jusqu’à `9007199254740992`. Un nombre supérieur arrive déjà arrondi depuis le composant.
:::

### Fuseau horaire {#time-zone}

`DateTimeField` contient un `LocalDateTime`, qui n’a pas de fuseau horaire. `LocalDateTimeInstantTransformer` et `LocalDateTimeZonedDateTimeTransformer` utilisent le fuseau horaire du `BindingContext`. Le contexte utilise le fuseau horaire par défaut du serveur jusqu’à l’appel de `setZone`.

```java
DateTimeField startsAt = new DateTimeField("Starts at");

BindingContext<Meeting> context = new BindingContext<>(Meeting.class);
context.setZone(ZoneId.of("Europe/Berlin"));
context.bind(startsAt, "startsAt", Instant.class)
  .useTransformer(new LocalDateTimeInstantTransformer())
  .add();
```

Avec ce contexte, le 9 novembre 2026 à 14:30 dans le champ écrit l’instant `2026-11-09T13:30:00Z`, et la lecture de cet instant affiche à nouveau 14:30.
