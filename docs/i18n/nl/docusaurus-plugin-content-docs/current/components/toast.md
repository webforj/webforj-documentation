---
title: Toast
title_meta: Java toast notifications with actions and stacking
sidebar_position: 140
description: >-
  Toon tijdelijke meldingen met de Toast-component en configureer de duur, het
  thema en de plaatsing via Toast.show of open.
_i18n_title_hash: 5109e5186f58eddfd59aab2a43505faf
_i18n_description_hash: 9d9e6834c4851439947bd51b14cc7ff7
_i18n_hash: 3cec744fd7d9d3a5070abe11525a3b65
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-toast" />
<DocChip chip='since' label='24.10' />
<JavadocLink type="toast" location="com/webforj/component/toast/Toast" top='true'/>

Een `Toast` is een kleine, tijdelijke melding die gebruikers feedback geeft over een actie of gebeurtenis. Toasts tonen berichten zoals bevestigingen van geslaagde acties, waarschuwingen of fouten zonder de huidige workflow te onderbreken. Ze verdwijnen automatisch na een ingestelde tijd.

<!-- INTRO_END -->

De methode `Toast.show()` maakt een `Toast` aan, voegt deze toe aan het `Frame` en geeft deze weer met één regel code. Geef parameters door aan `show()` om de weergegeven `Toast` te configureren:

```java
Toast.show("Operation completed successfully!", Theme.SUCCESS);
```

Als je meer controle over de component wilt, kun je ook een `Toast` maken met een standaardconstructor en de methode `open()` gebruiken om deze weer te geven.

```java
Toast toast = new Toast("Operation completed successfully!", 3000, Theme.SUCCESS, Placement.TOP);
toast.open();
```

:::tip Automatische opruiming
Een `Toast` die met `Toast.show()` wordt weergegeven, wordt automatisch vernietigd zodra deze wordt gesloten. Een `Toast` die met een constructor is gemaakt, wordt niet automatisch vernietigd. Roep daarom `close()` aan wanneer je deze niet meer nodig hebt.
:::

<ComponentDemo
path='/webforj/toast'
files={[
  'src/main/java/com/webforj/samples/views/toast/ToastView.java',
  'src/main/frontend/css/toast/toastTheme.css',
]}
height='200px'
/>

:::info Standaardgedrag
In tegenstelling tot andere componenten hoeft een `Toast` niet expliciet aan een container zoals een `Frame` te worden toegevoegd. Wanneer je de methode `open()` aanroept, wordt de `Toast` automatisch gekoppeld aan het eerste app-`Frame`.
:::

Toasts zijn veelzijdig en bieden subtiele meldingen voor realtime feedback. Bijvoorbeeld:

- **Realtime feedback** voor acties zoals het verzenden van formulieren, het opslaan van gegevens of fouten.
- **Aanpasbare thema's** om berichten over geslaagde acties, fouten, waarschuwingen of informatie van elkaar te onderscheiden.
- **Flexibele plaatsing** om meldingen op verschillende plekken op het scherm weer te geven zonder de workflow van de gebruiker te onderbreken.

## Duur {#duration}

Je kunt instellen dat `Toast`-meldingen na een bepaalde tijd verdwijnen of op het scherm blijven staan totdat ze worden gesloten, afhankelijk van je behoeften. Je kunt de duur aanpassen met de methode `setDuration()`, of eenvoudigweg een duurparameter opgeven aan de constructor of de methode `show()`.

:::info Standaardduur
Een `Toast` wordt standaard automatisch gesloten na 5000 milliseconden.
:::

```java
Toast toast = new Toast("Sample Notification");
toast.setDuration(10000);
toast.open();
```

### Blijvende toasts {#persistent-toasts}

Je kunt een blijvende `Toast` maken door een negatieve duur in te stellen. Blijvende `Toast`-meldingen worden niet automatisch gesloten. Dit kan handig zijn voor kritieke waarschuwingen of wanneer een interactie of bevestiging van de gebruiker vereist is.

:::caution
Wees voorzichtig met blijvende `Toast`-meldingen en zorg dat de gebruiker een manier heeft om de melding te sluiten. Gebruik de methode `close()` om de `Toast` te verbergen zodra de gebruiker de melding heeft bevestigd of de vereiste interactie heeft voltooid.
:::

```java
Toast toast = new Toast("Operation completed successfully!", -1, Theme.SUCCESS, Placement.TOP);
toast.open();
```

## Plaatsing {#placement}

Met de `Toast`-component van webforJ kun je kiezen waar de melding op het scherm verschijnt, passend bij het ontwerp en de gebruikseisen van je app. Standaard verschijnen `Toast`-meldingen midden onderaan het scherm.

Je kunt de `placement` van een Toast-melding instellen met de methode `setPlacement` en de enum `Toast.Placement`, met een van de volgende waarden:

- **BOTTOM**: Plaatst de melding midden onderaan het scherm.
- **BOTTOM_LEFT**: Plaatst de melding linksonder op het scherm.
- **BOTTOM_RIGHT**: Plaatst de melding rechtsonder op het scherm.
- **CENTER**: Plaatst de melding midden op het scherm.
- **TOP**: Plaatst de melding midden bovenaan het scherm.
- **TOP_LEFT**: Plaatst de melding linksboven op het scherm.
- **TOP_RIGHT**: Plaatst de melding rechtsboven op het scherm.

Met deze opties kun je de plaatsing van de `Toast`-melding afstemmen op het ontwerp en de gebruikseisen van je app.

```java
Toast toast = new Toast("Sample Notification");
toast.setPlacement(Toast.Placement.TOP_LEFT);
toast.open();
```

<ComponentDemo
path='/webforj/toastplacement'
files={['src/main/java/com/webforj/samples/views/toast/ToastPlacementView.java']}
height='600px'
/>

Door de plaatsing van je `Toast`-meldingen aan te passen, kun je ervoor zorgen dat gebruikers informatie ontvangen op een manier die past bij de app, schermindeling en context.

## Stapelen {#stacking}

De `Toast`-component kan meerdere meldingen tegelijk weergeven en deze verticaal stapelen op basis van hun plaatsing. Nieuwere meldingen verschijnen dichter bij de rand waar ze worden geplaatst en duwen oudere meldingen verder weg. Zo missen gebruikers geen belangrijke informatie, zelfs niet wanneer er veel tegelijk gebeurt.

## Acties en interactiviteit {#actions-and-interactivity}

Hoewel `Toast`-meldingen standaard geen interactie van de gebruiker vereisen, kun je met webforJ knoppen of andere interactieve elementen toevoegen om ze nuttiger te maken dan eenvoudige meldingen.

<ComponentDemo
path='/webforj/toastcookies'
files={['src/main/java/com/webforj/samples/views/toast/ToastCookiesView.java']}
height='350px'
/>

Door dit soort interactiviteit toe te voegen, kun je gebruikers taken laten afhandelen en acties laten uitvoeren zonder dat ze hun huidige scherm hoeven te verlaten. Zo wordt een `Toast`-melding een waardevol kanaal voor interactie en betrokkenheid.

## Stijlen {#styling}

Je kunt `Toast`-meldingen van een thema voorzien, net als andere webforJ-componenten. Zo geef je gebruikers waardevolle context over het soort informatie dat wordt weergegeven en zorg je voor een consistente stijl in je app. Je kunt het thema instellen wanneer je de Toast maakt of de methode `setTheme()` gebruiken.

```java
Toast toast = new Toast("Sample Notification", Theme.INFO);
```

```java
Toast toast = new Toast("Sample Notification");
toast.setTheme(Theme.INFO);
```

### Aangepaste thema's {#custom-themes}

Naast de ingebouwde thema's kun je ook eigen thema's maken voor `Toast`-meldingen. Zo kun je de gebruikerservaring verder personaliseren en afstemmen op je merk, met volledige controle over de algehele vormgeving van de `Toast`.

Je kunt een aangepast thema aan een `Toast` toevoegen door aangepaste CSS-variabelen te definiëren die het uiterlijk van de component aanpassen. In het volgende voorbeeld zie je hoe je met webforJ een `Toast` met een aangepast thema maakt.

:::info `Toast` selecteren
Omdat de `Toast` zich niet op een vaste plek in de DOM bevindt, kun je deze met CSS-variabelen selecteren. Met deze variabelen pas je eenvoudig consistente aangepaste stijlen toe op alle Toast-meldingen.
:::

<ComponentDemo
path='/webforj/toasttheme'
files={[
  'src/main/java/com/webforj/samples/views/toast/ToastThemeView.java',
  'src/main/frontend/css/toast/toastTheme.css',
]}
height='200px'
/>

<TableBuilder name="Toast" />
