---
title: Een eenvoudige app maken
title_meta: 'Tutorial: create a basic webforJ app'
sidebar_position: 2
description: >-
  Tutorialstap 1: maak de hoofdklasse van een webforJ- en Spring Boot-app, voeg
  interactieve webforJ- en HTML-elementcomponenten toe en stijl ze met CSS.
_i18n_title_hash: 77334ced5b31edd07d2f1ff1963a042a
_i18n_description_hash: 605dd7412a18f918843f8ca34a104fc4
_i18n_hash: d7385c22706cf76508b7e1971186f88d
---
In [Project Setup](/docs/introduction/tutorial/project-setup) heb je een webforJ-project gegenereerd. Nu is het tijd om de hoofdklasse voor het project te creëren en een interactieve interface toe te voegen met behulp van webforJ-componenten. In deze stap leer je over:

- Het instappunt voor apps die webforJ en Spring Boot gebruiken
- webforJ en HTML-elementcomponenten
- CSS gebruiken om componenten op te maken

Het voltooien van deze stap creëert een versie van [1-creating-a-basic-app](https://github.com/webforj/webforj-tutorial/tree/main/1-creating-a-basic-app).

<!-- Video hier invoegen -->

## De app uitvoeren {#running-the-app}

Terwijl je aan je app werkt, kun je [1-creating-a-basic-app](https://github.com/webforj/webforj-tutorial/tree/main/1-creating-a-basic-app) gebruiken als vergelijking. Om de app in actie te zien:

1. Navigeer naar de bovenliggende directory met het `pom.xml`-bestand, dit is `1-creating-a-basic-app` als je de versie op GitHub volgt.

2. Gebruik de volgende Maven-opdracht om de Spring Boot-app lokaal uit te voeren:
    ```bash
    mvn
    ```

De app wordt automatisch geopend in een nieuwe browserwindow op `http://localhost:8080`.

## Het instappunt {#entry-point}

Elke webforJ-app bevat een enkele klasse die <JavadocLink type="foundation" location="com/webforj/App" code='true'>App</JavadocLink> uitbreidt. Voor deze tutorial en andere gepubliceerde webforJ-projecten wordt deze meestal `Application` genoemd. Deze klasse bevindt zich in een pakket dat is genoemd naar de `groupId` die je hebt gebruikt in [Project Setup](/docs/introduction/tutorial/project-setup):

```
1-creating-a-basic-app
│   .editorconfig
│   .gitignore
│   pom.xml
│   README.md
│
├───.vscode
├───src/main/java
// highlight-next-line
│   └──com/webforj/tutorial
// highlight-next-line
│       └──Application.java
└───target
```

Binnen de `Application`-klasse gebruikt de `SpringApplication.run()`-methode de configuraties om de app te starten. De verschillende annotaties zijn voor de configuraties van de app.

```java title="Application.java"
@SpringBootApplication
@BundleEntry("css/card.css")
@AppTheme("system")
@AppProfile(name = "Customer Application", shortName = "CustomerApp")
public class Application extends App {

  public static void main(String[] args) {
    SpringApplication.run(Application.class, args);
  }
}
```

### Annotaties {#annotations}

De [`@SpringBootApplication`](https://docs.spring.io/spring-boot/api/java/org/springframework/boot/autoconfigure/SpringBootApplication.html) is een kernannotatie in Spring Boot. Je plaatst deze annotatie op de hoofklasse om deze te markeren als het startpunt van je app.

`@BundleEntry`, `@AppTheme`, en `@AppProfile` zijn slechts enkele van de <JavadocLink type="foundation" location="com/webforj/annotation/package-summary">webforJ-annotaties</JavadocLink> die beschikbaar zijn wanneer je expliciet configuraties wilt instellen.

- **`@BundleEntry`** voegt een bestand van `src/main/frontend` toe aan de frontend-bundel van de app. In deze stap laadt het het CSS-bestand dat je later zult maken in [Styling met CSS](#styling-with-css).

- **`@AppTheme`** beheert het visuele thema van de app. Als het is ingesteld op `system`, past de app automatisch het favoriete thema van de gebruiker aan: `light`, `dark`, of `dark-pure`. Voor informatie over het creëren van aangepaste thema's of het overschrijven van de standaardthema's, zie het artikel [Thema's](/docs/styling/themes).

- **`@AppProfile`** helpt configureren hoe de app zich aan de gebruiker presenteert als een [installable app](/docs/configuration/installable-apps). Minimaal heeft deze annotatie een `name` nodig voor de volledige naam van de app en een `shortName` voor gebruik wanneer de ruimte beperkt is. De `shortName` mag niet langer zijn dan 12 tekens.

## Een gebruikersinterface creëren {#creating-a-ui}

Om je UI te creëren, moet je [HTML-elementcomponenten](/docs/components/html-elements) en [webforJ-componenten](/docs/components/overview) toevoegen. Voor nu heb je alleen een single-page app, dus je voegt componenten rechtstreeks toe aan de `Application`-klasse.
Om dit te doen, overschrijf je de `App.run()`-methode en maak je een `Frame` aan om componenten toe te voegen.

```java
@Override
public void run() throws WebforjException {
  Frame mainFrame = new Frame();

  // Maak UI-componenten en voeg ze toe aan het frame

}
```

### HTML-elementen gebruiken {#using-html-elements}

Je kunt standaard HTML-elementen aan je app toevoegen met [HTML-elementcomponenten](/docs/components/html-elements).
Maak een nieuwe instantie van de component en gebruik de `add()`-methode om deze aan de `Frame` toe te voegen:

```java
// Maak de container voor de UI-elementen
Frame mainFrame = new Frame();

// Maak de HTML-component
Paragraph tutorial = new Paragraph("Tutorial Application!");

// Voeg de component toe aan de container
mainFrame.add(tutorial);
```

### webforJ-componenten gebruiken {#webforj-components-and-html-elements}

Hoewel HTML-elementen nuttig zijn voor structuur, semantiek en lichte UI-behoeften, bieden [webforJ-componenten](/docs/components/overview) complexer en dynamisch gedrag.

De onderstaande code voegt een [Button](/docs/components/button) component toe, verandert het uiterlijk met de `setTheme()`-methode en voegt een gebeurtenislus toe om een [Message Dialog](/docs/components/option-dialogs/message) component te creëren wanneer op de knop wordt geklikt.
De meeste webforJ-componentmethoden die een component wijzigen, retourneren de component zelf, zodat je meerdere methoden kunt ketenen voor compactere code.

```java
// Maak de container voor de UI-elementen
Frame mainFrame = new Frame();

// Maak de webforJ-component
Button btn = new Button("Info");

// Wijzig de webforJ-component en voeg een gebeurtenislus toe
btn.setTheme(ButtonTheme.PRIMARY)
  .addClickListener(e -> OptionDialog.showMessageDialog("Dit is een tutorial!", "Info"));

// Voeg de component toe aan de container
mainFrame.add(btn);
```

## Styling met CSS {#styling-with-css}

De meeste webforJ-componenten hebben ingebouwde methoden om veelvoorkomende stijlwijzigingen aan te brengen, zoals grootte en thematisering.

```java
// Stel de breedte van het Frame in met een CSS-sleutelwoord
mainFrame.setWidth("fit-content");

// Stel de maximale breedte van de Button in met pixels
btn.setMaxWidth(200);

// Stel het thema van de Button in op PRIMARY
btn.setTheme(ButtonTheme.PRIMARY);
```

Naast deze methoden kun je je app stylen met CSS. De sectie **Styling** van de documentatiepagina van een component bevat specifieke details over de relevante CSS-eigenschappen.

WebforJ wordt ook geleverd met een set ontworpen CSS-variabelen die DWC-tokens worden genoemd. Zie de documentatie over [Styling](/docs/styling/overview) voor gedetailleerde informatie over hoe je webforJ-componenten kunt stylen en hoe je de tokens kunt gebruiken.

### CSS aan de frontend-bundel toevoegen {#referencing-a-css-file}

Het is het beste om een afzonderlijk CSS-bestand te hebben om alles georganiseerd en onderhoudbaar te houden. Maak een bestand genaamd `card.css` aan in `src/main/frontend/css`, met de volgende CSS-klasse-definitie:

```css title="card.css"
.card {
  display: grid;
  gap: var(--dwc-space-l);
  padding: var(--dwc-space-l);
  margin: var(--dwc-space-l) auto;
  border: thin solid var(--dwc-color-default);
  border-radius: 16px;
  background-color: var(--dwc-surface-3);
  box-shadow: var(--dwc-shadow-xs);
}
```

Voeg dan het bestand toe aan de frontend-bundel vanuit `Application.java` door `@BundleEntry("css/card.css")` te gebruiken. Het pad is relatief ten opzichte van `src/main/frontend`.

:::tip Frontend-bundelaar
De Maven-configuratie van het tutorial-project start de webforJ-frontend-watcher wanneer je de app met `mvn` start, zodat wijzigingen onder `src/main/frontend` tijdens de ontwikkeling opnieuw worden opgebouwd. Voor meer informatie, zie [Frontend-bundelaar](/docs/managing-resources/bundler/overview).
:::

### CSS-klassen aan componenten toevoegen {#adding-css-classes-to-components}

Je kunt dynamisch class-namen aan componenten toevoegen of verwijderen met de methoden `addClassName()` en `removeClassName()`. Voor deze tutorial wordt er slechts één CSS-klasse gebruikt:

```java
mainFrame.addClassName("card");
```

## Voltooid `Application` {#completed-application}

Je `Application`-klasse zou er nu ongeveer zo uit moeten zien:

```java title="Application.java"
@SpringBootApplication
@BundleEntry("css/card.css")
@AppTheme("system")
@AppProfile(name = "Customer Application", shortName = "CustomerApp")
public class Application extends App {

  public static void main(String[] args) {
    SpringApplication.run(Application.class, args);
  }

  @Override
  public void run() throws WebforjException {
    Frame mainFrame = new Frame();
    Paragraph tutorial = new Paragraph("Tutorial App!");
    Button btn = new Button("Info");

    btn
      .setTheme(ButtonTheme.PRIMARY)
      .setMaxWidth(200)
      .addClickListener(e ->
        OptionDialog.showMessageDialog("Dit is een tutorial!", "Info")
      );

    mainFrame.setWidth("fit-content").addClassName("card").add(tutorial, btn);
  }
}
```

:::tip Meerdere pagina's
Voor een complexere app kun je de UI opdelen in meerdere pagina's voor betere organisatie. Dit concept wordt later in deze tutorial behandeld in [Routing en Composites](/docs/introduction/tutorial/routing-and-composites).
:::

## Volgende stap {#next-step}

Nadat je een functionele app met een basisgebruikersinterface hebt gemaakt, is de volgende stap om een gegevensmodel toe te voegen en de resultaten weer te geven in een `Table`-component in [Werken met Gegevens](/docs/introduction/tutorial/working-with-data).
