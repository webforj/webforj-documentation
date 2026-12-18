---
title: Button
title_meta: 'Java button with icons, themes and click events'
sidebar_position: 15
description: >-
  Activeer klikacties in webforJ met de Button-component, inclusief thema’s,
  afmetingen, prefix- en suffixpictogrammen en de uitgeschakelde status.
_i18n_title_hash: 87b7760f14fbff78d8819291f36ab9a0
_i18n_description_hash: c583543628d123061cd0f7d65f964bea
_i18n_hash: a4311bdb0cb2be768804e79cc05fd539
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-button" />
<DocChip chip='since' label='23.02' />
<JavadocLink type="foundation" location="com/webforj/component/button/Button" top='true'/>

Een `Button` is een klikbaar element dat bij indrukken een actie uitvoert. Het kan tekst, pictogrammen of een combinatie van beide weergeven. Knoppen ondersteunen meerdere visuele thema's en groottes, en kunnen worden uitgeschakeld om interactie te voorkomen tijdens langlopende bewerkingen of wanneer niet aan bepaalde voorwaarden is voldaan.

<!-- INTRO_END -->

## Gebruikssituaties {#usages}

De klasse `Button` is een veelzijdige component die vaak wordt gebruikt in allerlei situaties waarin gebruikersinteracties en acties moeten worden geactiveerd. Hier zijn enkele veelvoorkomende scenario's waarin je een knop nodig kunt hebben in je applicatie:

1. **Formulieren verzenden**: Knoppen worden vaak gebruikt om formuliergegevens te verzenden. In een applicatie kun je bijvoorbeeld het volgende gebruiken:

  > - Een knop 'Verzenden' om gegevens naar de server te sturen
  > - Een knop 'Wissen' om alle informatie die al in het formulier staat te verwijderen


2. **Gebruikersacties**: Knoppen worden gebruikt om gebruikers specifieke acties binnen de applicatie te laten uitvoeren. Je kunt bijvoorbeeld een knop hebben met het label:

  > - 'Verwijderen' om het verwijderen van een geselecteerd item te starten
  > - 'Opslaan' om wijzigingen aan een document of pagina op te slaan.

3. **Bevestigingsvensters**: Knoppen zijn vaak opgenomen in [`Dialog`](../components/dialog)-componenten die voor verschillende doeleinden zijn gebouwd. Ze bieden gebruikers opties om een actie te bevestigen of te annuleren, of om andere functionaliteit te gebruiken die is ingebouwd in de [`Dialog`](../components/dialog) die je gebruikt.

4. **Interactie activeren**: Knoppen kunnen interacties of gebeurtenissen binnen de applicatie activeren. Door op een knop te klikken, kunnen gebruikers complexe acties starten of animaties activeren, inhoud vernieuwen of de weergave bijwerken.

5. **Navigatie**: Knoppen kunnen worden gebruikt voor navigatie, bijvoorbeeld om tussen verschillende secties of pagina's binnen een applicatie te schakelen. Navigatieknoppen kunnen onder andere zijn:

  > - 'Volgende' - Brengt de gebruiker naar de volgende pagina of sectie van de huidige applicatie of pagina.
  > - 'Vorige' - Brengt de gebruiker terug naar de vorige pagina van de applicatie of de sectie waarin die zich bevindt.
  > - 'Terug' - Brengt de gebruiker terug naar het eerste deel van de applicatie of de pagina waarin die zich bevindt.

Het volgende voorbeeld toont knoppen waarmee je een formulier kunt verzenden en invoer kunt wissen:

<ComponentDemo
path='/webforj/button'
files={['src/main/java/com/webforj/samples/views/button/ButtonView.java']}
height='300px'
/>

## Pictogrammen aan knoppen toevoegen <DocChip chip='since' label='24.11' /> {#adding-icons-to-buttons-docchip-chipsince-label2411-}

Een pictogram aan een knop toevoegen kan het ontwerp van je app aanzienlijk verbeteren, zodat gebruikers snel acties op het scherm kunnen herkennen. De component [`Icon`](./icon.md) biedt een ruime keuze aan pictogrammen.

Met de methoden `setPrefixComponent()` en `setSuffixComponent()` bepaal je of een `Icon` vóór of na de tekst op een knop wordt weergegeven. Je kunt ook de methode `setIcon()` gebruiken om een `Icon` na de tekst, maar vóór de `suffix`-slot van de knop toe te voegen.

<!-- Voeg dit weer toe zodra Icon is samengevoegd -->
<!-- Raadpleeg de pagina [Icon-component](../components/icon) voor meer informatie over het configureren en aanpassen van pictogrammen. -->

:::tip
Standaard neemt een `Icon` het thema en de grootte van de knop over.
:::

Hieronder zie je voorbeelden van knoppen met tekst links en rechts, en een knop met alleen een pictogram:

<ComponentDemo
path='/webforj/buttonicon'
files={['src/main/java/com/webforj/samples/views/button/ButtonIconView.java']}
height='200px'
/>

### Namen {#names}

De component `Button` gebruikt namen voor toegankelijkheid. Als er niet expliciet een naam is ingesteld, wordt het label van de `Button` gebruikt. Sommige pictogrammen hebben echter geen label en geven alleen niet-tekstuele elementen weer, zoals pictogrammen. In dat geval kun je het beste de methode `setName()` gebruiken om ervoor te zorgen dat de gemaakte component `Button` voldoet aan de toegankelijkheidsnormen.

## Een knop uitschakelen {#disabling-a-button}

Net als veel andere componenten kunnen `Button`-componenten worden uitgeschakeld om aan te geven dat een bepaalde actie nog niet of niet meer beschikbaar is. Een uitgeschakelde knop wordt transparanter. Dit is mogelijk voor alle knopthema's en -groottes.

<ComponentDemo
path='/webforj/buttondisable'
files={['src/main/java/com/webforj/samples/views/button/ButtonDisableView.java']}
/>

Je kunt een knop op elk moment in de code uitschakelen met de functie <JavadocLink type="foundation" location="com/webforj/component/HasEnable" code='true'>setEnabled(boolean enabled)</JavadocLink>. Voor extra gemak kan een knop ook na een klik worden uitgeschakeld met de ingebouwde functie <JavadocLink type="foundation" location="com/webforj/component/button/Button" code='true' suffix='#setDisableOnClick(java.lang.Boolean)'>setDisabledOnClick(boolean enabled)</JavadocLink>.

In sommige gevallen start een klik op een knop een langlopende actie. Door de knop uit te schakelen totdat je app de actie heeft verwerkt, voorkom je dat de gebruiker meerdere keren op de knop klikt. Dit is vooral nuttig in omgevingen met hoge latentie.

:::tip
Uitschakelen na een klik helpt niet alleen om de verwerking van acties te optimaliseren, maar voorkomt ook dat de ontwikkelaar dit gedrag zelf moet implementeren. Deze methode is geoptimaliseerd om het aantal heen-en-terugcommunicaties te beperken.
:::

## Stijlen {#styling}

### Thema's {#themes}

`Button`-componenten hebben <JavadocLink type="foundation" location="com/webforj/component/button/ButtonTheme">14 afzonderlijke thema's </JavadocLink> ingebouwd, zodat je ze snel kunt stijlen zonder CSS. Deze vooraf gedefinieerde stijlen kunnen op knoppen worden toegepast om hun uiterlijk en visuele presentatie te wijzigen. Ze bieden een snelle en consistente manier om het uiterlijk van knoppen in een applicatie aan te passen.

Elk thema kent veel toepassingsmogelijkheden. Enkele voorbeelden zijn:

  - **Danger**: Geschikt voor acties met ernstige gevolgen, zoals het wissen van ingevulde informatie of het permanent verwijderen van een account of gegevens.
  - **Default**: Geschikt voor algemene acties in een applicatie die geen speciale aandacht vereisen, zoals het omschakelen van een instelling.
  - **Primary**: Geschikt als de belangrijkste 'call-to-action' op een pagina, bijvoorbeeld om je aan te melden, wijzigingen op te slaan of naar een andere pagina te gaan.
  - **Success**: Ideaal om aan te geven dat een onderdeel van de applicatie succesvol is voltooid, bijvoorbeeld wanneer een formulier is verzonden of een aanmeldproces is afgerond. Je kunt het succes-thema programmatisch toepassen zodra een actie succesvol is voltooid.
  - **Warning**: Geschikt om aan te geven dat een gebruiker op het punt staat een mogelijk riskante actie uit te voeren, zoals weg navigeren van een pagina met niet-opgeslagen wijzigingen. Deze acties hebben vaak minder impact dan acties waarvoor het thema Danger wordt gebruikt.
  - **Gray**: Geschikt voor subtiele acties, zoals kleine instellingen of acties die een pagina aanvullen en geen deel uitmaken van de hoofdfunctionaliteit.
  - **Info**: Geschikt voor aanvullende verduidelijkende informatie voor de gebruiker.

Hieronder zie je voorbeeldknoppen waarop elk ondersteund thema is toegepast: <br/>

<ComponentDemo
path='/webforj/buttonthemes'
files={['src/main/java/com/webforj/samples/views/button/ButtonThemesView.java']}
height='350px'
/>

### Grootten {#expanses}
De volgende waarden voor <JavadocLink type="foundation" location="com/webforj/component/Expanse">groottes </JavadocLink> maken snelle styling mogelijk zonder CSS. Hiermee kun je de afmetingen van een Button aanpassen zonder ze expliciet met stijlen in te stellen. Dit vereenvoudigt niet alleen het stijlen, maar helpt ook om een uniforme uitstraling in je applicatie te creëren en te behouden. De standaardgrootte van `Button` is `Expanse.MEDIUM`.

Verschillende groottes zijn vaak geschikt voor verschillende toepassingen:
  - Grotere waarden zijn geschikt voor knoppen die de aandacht moeten trekken, functionaliteit moeten benadrukken of essentieel zijn voor de kernfunctionaliteit van een applicatie of pagina.
  - Knoppen met de grootte **Medium**, de standaardgrootte, zijn de gebruikelijke standaard. Deze knoppen zijn niet belangrijker of minder belangrijk dan vergelijkbare componenten.
  - Kleinere waarden zijn geschikt voor knoppen die geen essentieel gedrag in de applicatie hebben en een aanvullende of praktische rol vervullen, in plaats van een belangrijke rol te spelen in de interactie met de gebruiker. Dit geldt ook voor `Button`-componenten die alleen pictogrammen bevatten voor praktische doeleinden.

Hieronder zie je de verschillende groottes die door de component `Button` worden ondersteund: <br/>

<ComponentDemo
path='/webforj/buttonexpanses'
files={['src/main/java/com/webforj/samples/views/button/ButtonExpansesView.java']}
height='200px'
/>

<TableBuilder name="Button" />

## Aanbevolen werkwijzen {#best-practices}

Houd rekening met de volgende aanbevolen werkwijzen voor een optimale gebruikerservaring met de component `Button`:

1. **Duidelijke tekst**: Gebruik duidelijke en beknopte tekst in je component `Button`, zodat het doel ervan meteen duidelijk is.

2. **Passende visuele vormgeving**: Houd rekening met de visuele vormgeving en het thema van de `Button`, zodat deze aansluit bij het ontwerp van je applicatie. Bijvoorbeeld:
  > - Een component `Button` met het label 'Annuleren' moet het juiste thema of de juiste CSS-stijl gebruiken, zodat gebruikers zeker weten dat ze een actie willen annuleren.
  > - Een `Button` met het label 'Bevestigen' heeft een andere stijl dan een knop 'Annuleren', maar moet net zo duidelijk opvallen, zodat gebruikers weten dat het om een speciale actie gaat.

3. **Efficiënte gebeurtenisafhandeling**: Handel `Button`-gebeurtenissen efficiënt af en geef gebruikers passende feedback. Raadpleeg [Gebeurtenissen](../building-ui/events) voor meer informatie over efficiënte manieren om gebeurtenissen toe te voegen.

4. **Testen en toegankelijkheid**: Test het gedrag van de Button in verschillende situaties, bijvoorbeeld wanneer deze is uitgeschakeld of focus krijgt, zodat de gebruikerservaring soepel verloopt. Volg de richtlijnen voor toegankelijkheid om de `Button` bruikbaar te maken voor iedereen, ook voor mensen die hulptechnologieën gebruiken.
