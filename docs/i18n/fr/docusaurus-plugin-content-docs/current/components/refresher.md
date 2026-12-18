---
title: Révision
title_meta: Pull to refresh in a Java web app
sidebar_position: 101
description: >-
  Activez l’actualisation par glissement dans les zones défilables avec
  Refresher, ses états de traction, relâchement et actualisation, et ses
  libellés i18n.
_i18n_title_hash: 0bdb4a2e7c3469c1f5e907b4cdfbadff
_i18n_description_hash: 35001ca44a2b196c0a0858ee4ffa2b90
_i18n_hash: 9bb531347032e46ccbb9e7fa28c403f8
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-refresher" />
<DocChip chip='since' label='25.00' />
<JavadocLink type="refresher" location="com/webforj/component/refresher/Refresher" top='true'/>

Le pull-to-refresh est un modèle commun dans les interfaces mobiles et adaptées aux tactiles, et le composant `Refresher` l'apporte aux conteneurs défilables dans webforJ. Lorsque les utilisateurs glissent vers le bas au-delà d'un seuil configurable, il passe par des états visuels : `pull`, `release` et `refreshing`, chacun avec une icône personnalisable et un texte localisé. Il se marie bien avec [`InfiniteScroll`](../components/infinitescroll) pour recharger ou réinitialiser le contenu via des entrées gestuelles.

<!-- INTRO_END -->

## Instantiation et internationalisation {#instantiation-and-internationalization}

Ajoutez un `Refresher` en l'instanciant et en enregistrant un auditeur de rafraîchissement. Lorsque les opérations de rafraîchissement sont terminées, appelez `finish()` pour réinitialiser le composant à son état inactif.

:::info Comment activer le `Refresher`
Pour activer le `Refresher`, **cliquez et faites glisser vers le bas** depuis le haut de la zone défilable. Bien que ce geste soit familier sur mobile, il est moins courant sur bureau—assurez-vous de maintenir et de tirer avec votre souris.
:::

<ComponentDemo
path='/webforj/refresher'
frame='mobile'
files={[
  'src/main/java/com/webforj/samples/views/refresher/RefresherView.java',
  'src/main/frontend/css/refresher/refresher.css',
]}
/>

Cette approche est couramment utilisée pour rafraîchir des listes paginées ou redémarrer le chargement d'un défilement infini.

### Internationalisation {#internationalization}

Chaque étiquette d'état peut également être localisée à l'aide de l'objet `RefresherI18n`. Les trois états sont :

- Pull : Texte de geste initial (par exemple, "Tirez vers le bas pour rafraîchir")
- Release : Seuil de déclenchement atteint (par exemple, "Relâchez pour rafraîchir")
- Refresh : État de chargement (par exemple, "Rafraîchissement en cours")

Cela permet un support multilingue et des ajustements de marque au besoin.

<ComponentDemo
path='/webforj/refresheri18n'
frame='mobile'
files={[
  'src/main/java/com/webforj/samples/views/refresher/RefresherI18nView.java',
  'src/main/frontend/css/refresher/refresher.css',
]}
/>

## Personnalisation des icônes {#icon-customization}

Vous pouvez changer les [`Icons`](../components/icon) utilisés pour les étapes `pull`/`release` et `refreshing` en utilisant soit une [`Icon`](../components/icon) prédéfinie, soit une [URL d'icône](../managing-resources/assets-protocols). Celles-ci sont utiles lorsque vous souhaitez appliquer une marque ou une animation personnalisée.

<ComponentDemo
path='/webforj/refreshericon'
frame='mobile'
files={[
  'src/main/java/com/webforj/samples/views/refresher/RefresherIconView.java',
  'src/main/frontend/css/refresher/refresher.css',
]}
/>

## Configuration du comportement de pull {#pull-behavior-configuration}

### Seuil {#threshold}

Définissez jusqu'où l'utilisateur doit tirer vers le bas (en pixels) avant de déclencher le rafraîchissement :

```java
refresher.setThreshold(80); // par défaut : 80px
```

### Maximum du seuil {#threshold-maximum}

Pour définir la distance maximale de tirage autorisée, utilisez la méthode `setThresholdMax()` :

```java
refresher.setThresholdMax(160);
```

Ces seuils contrôlent la sensibilité du geste et la courbe de résistance.

## Gestion des états {#state-management}

Le composant `Refresher` maintient son propre état interne et communique les changements d'état par le biais d'événements. Lorsqu'un utilisateur tire vers le bas au-delà du seuil défini, le `Refresher` émet un événement de rafraîchissement auquel vous pouvez répondre en enregistrant un auditeur `onRefresh()`.

À l'intérieur de cet auditeur, vous êtes censé effectuer l'opération nécessaire, comme récupérer de nouvelles données ou réinitialiser une liste, puis appeler explicitement :

```java
refresher.finish();
```
:::warning Manque de `finish()`
Si vous oubliez d'appeler `finish()`, le rafraîchisseur restera dans l'état de chargement indéfiniment.
:::

Vous pouvez également désactiver le `Refresher` par programmation à tout moment pour empêcher l'utilisateur de déclencher un comportement de rafraîchissement :

```java
refresher.setEnabled(false);
```

Ceci est utile lorsque les rafraîchissements doivent être temporairement interdits—par exemple, pendant un écran de chargement ou pendant qu'un autre processus critique est en cours d'exécution.

## Style {#styling}

### Thèmes {#themes}

Le composant `Refresher` prend en charge plusieurs thèmes pour distinguer visuellement les différents états ou pour correspondre à l'apparence et à la convivialité de votre application. Les thèmes peuvent être appliqués à l'aide de la méthode `setTheme()`.

L'exemple suivant fait défiler tous les thèmes disponibles chaque fois que vous tirez pour rafraîchir, vous donnant un aperçu en direct de l'apparence du `Refresher` à travers différents thèmes :

<ComponentDemo
path='/webforj/refresherthemes'
frame='mobile'
files={[
  'src/main/java/com/webforj/samples/views/refresher/RefresherThemesView.java',
  'src/main/frontend/css/refresher/refresher.css',
]}
/>

<TableBuilder name="Refresher" />
