---
sidebar_position: 1
title: Upgrade-handleidingen
title_meta: webforJ version upgrade guides
description: >-
  Begrijp het releaseritme van webforJ voor major-, minor- en patchversies en
  vind richtlijnen voor het upgraden van apps tussen releases.
hide_table_of_contents: true
hide_giscus_comments: true
sidebar_class_name: has-new-content
_i18n_title_hash: 5ad03cf921ac69b65e2437a73e2562db
_i18n_description_hash: 8320b368881a28afe22a6ceaec88dfbf
_i18n_hash: 31ec5b4108bae52597797c3add587e4c
---
<Head>
  <style>{`
  .container {
    max-width: 65em !important;
  }
  `}</style>
</Head>

De webforJ-releasecyclus volgt een gestructureerd en voorspelbaar model om stabiliteit, prestaties en continue innovatie te waarborgen. Dit document biedt een overzicht van hoe releases worden gepland, welke soorten releases te verwachten zijn en hoe gebruikers geïnformeerd en voorbereid kunnen blijven.

<AISkillTip skill="webforj-upgrading-versions" />

## Soorten webforJ-releases {#types-of-webforj-releases}

webforJ volgt een gestructureerd release-model dat de volgende soorten releases omvat:

### 1. Grote releases {#1-major-releases}
- Vinden jaarlijks plaats.
- Introduceren significante nieuwe functies, verbeteringen en uitbreidingen.
- Kunnen configuratiewijzigingen of aanpassing van bestaande apps vereisen.
- Geïdentificeerd met versienummers zoals **webforJ 20.00, webforJ 21.00, enz.**

### 2. Kleine releases {#2-minor-releases}
- Vinden meerdere keren gedurende het jaar plaats (ongeveer elke zes tot acht weken).
- Bieden incrementele verbeteringen, optimalisaties en kleine nieuwe functies.
- Geïdentificeerd met versienummers zoals **webforJ 20.01, webforJ 20.02, enz.**

### 3. Patches en bugfix-releases {#3-patches-and-bug-fix-releases}
- Worden vrijgegeven indien nodig.
- Adresseren kritieke bugs, prestatieproblemen en beveiligingslekken.
- Geïdentificeerd met extra nummering zoals **webforJ 20.01.1, webforJ 20.01.2, enz.**

## Wat te verwachten bij elke release {#what-to-expect-with-each-release}

### Functieverbeteringen {#feature-enhancements}
- Grote en kleine releases introduceren nieuwe mogelijkheden, optimalisaties en integraties.
- Functieroadmaps worden gedeeld in release-informatie om gebruikers te helpen vooruit te plannen.

:::info Achterwaartse compatibiliteit
Hoewel er inspanningen worden geleverd om compatibiliteit te behouden, kunnen grote releases wijzigingen bevatten die aanpassingen aan apps vereisen. Gebruikers worden aangemoedigd om de release-informatie te bekijken voor verouderde functies.
:::

### Beveiligingsupdates {#security-updates}
- Beveiliging heeft prioriteit en kritieke kwetsbaarheden worden in patch-releases zo snel mogelijk aangepakt.

:::tip Snapshot builds
Snapshot builds zijn beschikbaar vóór de meeste releases. Gebruikers worden aangemoedigd om deze te testen om vroegtijdig problemen te identificeren en feedback te geven. Zie het [Snapshots](/docs/configuration/snapshots) artikel om te leren hoe je webforJ-snapshots kunt gebruiken en waar je ze kunt verkrijgen.
:::

## Hoe op de hoogte te blijven {#how-to-stay-updated}

### Release-informatie en aankondigingen {#release-notes-and-announcements}
- Elke release gaat vergezeld van gedetailleerde [release-informatie](https://github.com/webforj/webforj/releases) die nieuwe functies, bugfixes en eventuele vereiste acties beschrijft.
- Gebruikers moeten zich abonneren op de webforJ [blog](../../blog) voor tijdige updates.

:::tip Upgrade-aanbevelingen
Klanten moeten upgrades plannen op basis van zakelijke behoeften en stabiliteitsvereisten. Gebruikers worden aangemoedigd om op de laatste release te blijven om te profiteren van prestatieverbeteringen en nieuwe functies.
:::

### Ondersteuning en compatibiliteit {#support-and-compatibility}
- webforJ biedt documentatie en upgradehandleidingen voor grote releases.
- Communityforums en klantondersteuningskanalen zijn beschikbaar voor probleemoplossing en hulp.

<DocCardList className="topics-section" />
