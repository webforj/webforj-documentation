---
sidebar_position: 5
title: Déclencheurs
title_meta: Validate Java form fields on change or on blur
description: >-
  Contrôlez quand webforJ valide les liaisons en activant ou désactivant la
  validation automatique, en utilisant ValueChangeMode et en déclenchant
  manuellement une nouvelle validation.
_i18n_title_hash: 84ff23e034dfdf2b03ed32a46c01b3a1
_i18n_description_hash: b2ae28f54011b30985d64a98dd939423
_i18n_hash: 97f59b66c18e6a2d02174c1ba99f88f1
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Par défaut, les liaisons revalident automatiquement les composants lorsque les utilisateurs modifient leurs données, comme entrer un nouveau texte, cocher une case ou sélectionner une nouvelle option dans un bouton radio. Si vous préférez désactiver les validations automatiques et ne les signaler que lors de l'écriture dans le modèle de données, vous pouvez configurer la liaison pour les désactiver. Cela vous donne le contrôle sur le moment et la manière dont les validations se produisent, vous permettant de gérer les validations en fonction des besoins spécifiques de l'application ou des interactions des utilisateurs.

```java
BindingContext<User> context = new BindingContext<>(User.class);
context.bind(emailField, "email")
  .useValidator(
    Validator.from(new EmailValidator(), "Message personnalisé pour une adresse email invalide"))
  .autoValidate(false)
  .add();
```

Il est également possible de désactiver les auto-validations pour l'ensemble du contexte.

```java
BindingContext<User> context = new BindingContext<>(User.class);
context.setAutoValidate(false);
```

:::tip Mode de changement de valeur
Certains composants, comme les composants de champ, implémentent l'interface `ValueChangeModeAware`, qui vous permet de contrôler le moment où le système signale un `ValueChangeEvent`. Par exemple, vous pouvez configurer les composants de champ pour qu'ils signalent les changements de valeur uniquement lors du floutage. Cette configuration réduit la fréquence des validations, optimisant les performances et améliorant l'expérience utilisateur en concentrant les validations sur les moments où l'utilisateur termine une session de saisie, plutôt que pendant la saisie active.

```java
 emailField.setValueChangeMode(ValueChangeMode.ON_BLUR);
```
:::

## Revalidation {#revalidation}

Bien que les validations se déclenchent généralement automatiquement lors de l'écriture des données, vous pouvez également les invoquer manuellement pour vérifier l'état des données sans tenter de les écrire dans le modèle. Cette approche manuelle est particulièrement utile dans les scénarios où vous souhaitez activer ou désactiver des fonctionnalités en fonction de la validité des données du formulaire sans effectuer de mise à jour.

Considérons un exemple classique de Choix de Date de Voyage, où un utilisateur doit sélectionner deux dates : la date de début et la date de fin d'un voyage. Il n'est pas valide de choisir une date de fin qui se produit avant la date de début, ou une date de début qui se produit après la date de fin. Vous pouvez résoudre ces dépendances en déclenchant manuellement les validations :

<Tabs>
<TabItem value="TripBooking" label="TripBooking.java">

```java showLineNumbers
public class TripBooking extends App {
  DateTimeField startDateField = new DateTimeField("Date de début");
  DateTimeField endDateField = new DateTimeField("Date de fin");
  FlexLayout layout = FlexLayout.create(startDateField, endDateField).vertical().build().setStyle("margin", "20px auto")
      .setMaxWidth("400px");

  LocalDateTime startDate;
  LocalDateTime endDate;

  @Override
  public void run() throws WebforjException {
    BindingContext<Trip> context = new BindingContext<>(Trip.class);
    context.bind(startDateField, "startDate")
        .useValidator(Objects::nonNull, "La date de début est requise")
        .useValidator(value -> endDate != null && value.isBefore(endDate),
            "La date de début doit être avant la date de fin")
        .add();

    context.bind(endDateField, "endDate")
        .useValidator(Objects::nonNull, "La date de fin est requise")
        .useValidator(value -> startDate != null && value.isAfter(startDate),
            "La date de fin doit être après la date de début")
        .add();

    startDateField.setValueChangeMode(ValueChangeMode.ON_BLUR);
    startDateField.addValueChangeListener(event -> {
      startDate = event.getValue();
      context.getBinding("endDate").validate();
    });

    endDateField.setValueChangeMode(ValueChangeMode.ON_BLUR);
    endDateField.addValueChangeListener(event -> {
      endDate = event.getValue();
      context.getBinding("startDate").validate();
    });

    Frame frame = new Frame();
    frame.add(layout);
  }
}
```

</TabItem>
<TabItem value="Trip" label="Trip.java">

```java showLineNumbers
public class Trip {
  private LocalDateTime startDate;
  private LocalDateTime endDate;

  public LocalDateTime getStartDate() {
    return startDate;
  }

  public void setStartDate(LocalDateTime startDate) {
    this.startDate = startDate;
  }

  public LocalDateTime getEndDate() {
    return endDate;
  }

  public void setEndDate(LocalDateTime endDate) {
    this.endDate = endDate;
  }
}
```

</TabItem>
</Tabs>
