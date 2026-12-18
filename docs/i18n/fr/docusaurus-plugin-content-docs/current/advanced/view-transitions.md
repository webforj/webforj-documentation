---
sidebar_class_name: experimental-content
sidebar_position: 40
title: Transitions de vue
title_meta: 'View Transition API in Java: fade, slide and zoom'
description: >-
  Animez les changements du DOM avec l’API View Transition du navigateur :
  fondu, glissement, zoom et transformation partagée entre les états des
  composants.
_i18n_title_hash: 649968b224df3ec9d6f81f66ca245e03
_i18n_description_hash: d609022b4c4300896558734622593f10
_i18n_hash: 3440413f572744ea709085a2975c0023
---
<JavadocLink type="foundation" location="com/webforj/ViewTransition" top='true'/>

<DocChip chip='since' label='25.11' />
<DocChip chip='experimental' />

Les transitions de vue offrent des transitions animées lorsque le [DOM](/docs/glossary#dom) change, réduisant ainsi les perturbations visuelles et maintenant le contexte spatial pendant la navigation ou les mises à jour de contenu. webforJ s'intègre à l'[API de transition de vue](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) du navigateur pour gérer la complexité de la coordination des animations entre les anciens et les nouveaux états.

<!-- INTRO_END -->

<ComponentDemo
path='/webforj/viewtransitionchat'
files={[
  'src/main/java/com/webforj/samples/views/viewtransitions/ViewTransitionChatView.java',
  'src/main/frontend/css/viewtransitions/chat.css',
  'src/main/java/com/webforj/samples.views.viewtransitions.components.ChatCard.java',
  'src/main/frontend/css/viewtransitions/components/chat-card.css',
  'src/main/java/com/webforj/samples/views/viewtransitions/components/DemoHeader.java',
  'src/main/frontend/css/viewtransitions/components/demo-header.css',
]}
height='450px'
/>

<ExperimentalWarning />

Utilisez `Page.getCurrent().startViewTransition()` pour créer une transition, qui renvoie un constructeur pour configurer la transition :

```java
Page.getCurrent().startViewTransition()
  .onUpdate(done -> {
    container.remove(oldView);
    container.add(newView);
    done.run();
  })
  .start();
```

Le processus de transition capture un instantané de l'état actuel, applique vos modifications du DOM dans le rappel `onUpdate`, puis anime de l'ancien instantané au nouveau contenu. Vous devez appeler `done.run()` pour signaler quand vos modifications sont complètes.

:::warning Le rappel `onUpdate` est requis
Appeler `start()` sans définir un rappel de mise à jour lance une `IllegalStateException`.
:::

## Application des transitions {#applying-transitions}

webforJ fournit des types de transition prédéfinis que vous pouvez appliquer aux composants entrant ou sortant du DOM :

| Constante | Effet |
|----------|--------|
| `ViewTransition.NONE` | Pas d'animation |
| `ViewTransition.FADE` | Crossfade entre l'ancien et le nouveau contenu |
| `ViewTransition.SLIDE_LEFT` | Le contenu s'écoule à gauche (comme une navigation vers l'avant) |
| `ViewTransition.SLIDE_RIGHT` | Le contenu s'écoule à droite (comme une navigation arrière) |
| `ViewTransition.SLIDE_UP` | Le contenu s'écoule vers le haut |
| `ViewTransition.SLIDE_DOWN` | Le contenu s'écoule vers le bas |
| `ViewTransition.ZOOM` | L'ancien contenu rétrécit, le nouveau contenu grandit |
| `ViewTransition.ZOOM_OUT` | L'ancien contenu grandit, le nouveau contenu rétrécit |

Utilisez `enter()` pour animer un composant en cours d'ajout et `exit()` pour animer un composant en cours de suppression :

```java
// Animer un composant entrant dans le DOM
Page.getCurrent().startViewTransition()
  .enter(chatPanel, ViewTransition.ZOOM)
  .onUpdate(done -> {
    container.add(chatPanel);
    done.run();
  })
  .start();

// Animer un composant sortant du DOM
Page.getCurrent().startViewTransition()
  .exit(chatPanel, ViewTransition.FADE)
  .onUpdate(done -> {
    container.remove(chatPanel);
    done.run();
  })
  .start();
```

## Transitions de composants partagés {#shared-component-transitions}

Les transitions de composants partagés créent un effet de morphing où un composant semble se transformer de sa position dans l'ancienne vue à sa position dans la nouvelle vue. Cela est réalisé en donnant aux composants le même nom de transition en utilisant la méthode `setViewTransitionName()`, disponible sur tout composant qui implémente l'interface <JavadocLink type="foundation" location="com/webforj/concern/HasStyle" code='true'>HasStyle</JavadocLink>.

```java
// Dans la vue de la carte
image.setViewTransitionName("blog-image");

// Dans la vue de détail - même nom crée le morph
image.setViewTransitionName("blog-image");
```

Lors de la transition entre ces vues, le navigateur anime le composant entre les positions, créant une expérience visuelle connectée.

:::tip Utilisez des noms uniques
Lorsque vous travaillez avec des listes ou des composants répétés, incluez un identifiant unique dans le nom de la transition. Chaque composant nécessite son propre nom distinct pour se morph correctement avec son composant correspondant dans la nouvelle vue. Utiliser le même nom pour plusieurs composants visibles provoque un comportement indéfini.
:::

<ComponentDemo
path='/webforj/viewtransitionmorph'
files={[
  'src/main/java/com/webforj/samples/views/viewtransitions/ViewTransitionMorphView.java',
  'src/main/frontend/css/viewtransitions/morph.css',
  'src/main/java/com/webforj/samples/views/viewtransitions/components/BlogCard.java',
  'src/main/java/com/webforj/samples/views/viewtransitions/components/BlogDetail.java',
  'src/main/frontend/css/viewtransitions/components/blog-card.css',
  'src/main/java/com/webforj/samples/views/viewtransitions/components/DemoHeader.java',
  'src/main/frontend/css/viewtransitions/components/demo-header.css',
]}
height='650px'
/>

### Réorganisation de la liste {#list-reordering}

Un cas d'utilisation courant pour les transitions de composants partagés consiste à animer les éléments de liste lorsque leur ordre change. En attribuant un `view-transition-name` unique à chaque élément, le navigateur anime automatiquement les composants vers leurs nouvelles positions :

```java
// Chaque carte obtient un nom de transition unique basé sur son ID
card.setViewTransitionName("card-" + item.id());

// Lors du mélange, mettez simplement à jour le DOM - le navigateur gère l'animation
Page.getCurrent().startViewTransition()
  .onUpdate(done -> {
    renderList();
    done.run();
  })
  .start();
```

<ComponentDemo
path='/webforj/viewtransitionshuffle'
files={[
  'src/main/java/com/webforj/samples/views/viewtransitions/ViewTransitionShuffleView.java',
  'src/main/frontend/css/viewtransitions/shuffle.css',
  'src/main/java/com/webforj/samples/views/viewtransitions/components/ShuffleCard.java',
  'src/main/frontend/css/viewtransitions/components/shuffle-card.css',
  'src/main/java/com/webforj/samples/views/viewtransitions/components/DemoHeader.java',
  'src/main/frontend/css/viewtransitions/components/demo-header.css',
]}
height='550px'
/>

## Animations CSS personnalisées {#custom-css-animations}

Pour un contrôle total sur les animations, vous pouvez définir des keyframes CSS personnalisées. webforJ ajoute des suffixes `-enter` ou `-exit` à vos noms de transition, que vous utilisez pour cibler les pseudo-éléments de transition de vue :

```css
/* Définir des keyframes pour les composants entrants */
@keyframes flip-enter {
  from {
    opacity: 0;
    transform: perspective(1000px) rotateX(-90deg);
  }
  to {
    opacity: 1;
    transform: perspective(1000px) rotateX(0deg);
  }
}

/* Appliquez au pseudo-élément de transition de vue */
::view-transition-new(flip-in-enter) {
  animation: flip-enter 450ms cubic-bezier(0.34, 1.56, 0.64, 1);
  transform-origin: top center;
}

::view-transition-old(flip-in-enter) {
  display: none;
}
```

Référez votre animation personnalisée en passant son nom (sans le suffixe) à `enter()` ou `exit()` :

```java
// Utilisez "flip-in" - webforJ ajoute automatiquement le suffixe "-enter"
Page.getCurrent().startViewTransition()
  .enter(notification, "flip-in")
  .onUpdate(done -> {
    stage.add(notification);
    done.run();
  })
  .start();

// Utilisez "blur-out" pour sortir - webforJ ajoute le suffixe "-exit"
Page.getCurrent().startViewTransition()
  .exit(notification, "blur-out")
  .onUpdate(done -> {
    stage.remove(notification);
    done.run();
  })
  .start();
```

<ComponentDemo
path='/webforj/viewtransitionenterexit'
files={[
  'src/main/java/com/webforj/samples/views/viewtransitions/ViewTransitionEnterExitView.java',
  'src/main/frontend/css/viewtransitions/enterexit.css',
  'src/main/java/com/webforj/samples/views/viewtransitions/components/NotificationCard.java',
  'src/main/frontend/css/viewtransitions/components/notification-card.css',
  'src/main/java/com/webforj/samples/views/viewtransitions/components/DemoHeader.java',
  'src/main/frontend/css/viewtransitions/components/demo-header.css',
]}
height='400px'
/>

## Personnalisation CSS {#css-customization}

Chaque type de transition prédéfini expose des propriétés CSS personnalisées pour un ajustement fin :

<Accordion disableGutters>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <strong>Fondu</strong>
  </AccordionSummary>
  <AccordionDetails>
    <div>
      | Variable | Par défaut | Description |
      |----------|---------|-------------|
      | `--vt-fade-duration` | `200ms` | Durée de l'animation |
      | `--vt-fade-easing` | `cubic-bezier(0.4, 0, 0.2, 1)` | Fonction d'assouplissement |
    </div>
  </AccordionDetails>
</Accordion>

<Accordion disableGutters>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <strong>Glissière à gauche</strong>
  </AccordionSummary>
  <AccordionDetails>
    <div>
      | Variable | Par défaut | Description |
      |----------|---------|-------------|
      | `--vt-slide-left-duration` | `200ms` | Durée de l'animation |
      | `--vt-slide-left-easing` | `cubic-bezier(0.4, 0, 0.2, 1)` | Fonction d'assouplissement |
      | `--vt-slide-left-distance` | `30%` | Distance de glissement |
    </div>
  </AccordionDetails>
</Accordion>

<Accordion disableGutters>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <strong>Glissière à droite</strong>
  </AccordionSummary>
  <AccordionDetails>
    <div>
      | Variable | Par défaut | Description |
      |----------|---------|-------------|
      | `--vt-slide-right-duration` | `200ms` | Durée de l'animation |
      | `--vt-slide-right-easing` | `cubic-bezier(0.4, 0, 0.2, 1)` | Fonction d'assouplissement |
      | `--vt-slide-right-distance` | `30%` | Distance de glissement |
    </div>
  </AccordionDetails>
</Accordion>

<Accordion disableGutters>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <strong>Glissière vers le haut</strong>
  </AccordionSummary>
  <AccordionDetails>
    <div>
      | Variable | Par défaut | Description |
      |----------|---------|-------------|
      | `--vt-slide-up-duration` | `200ms` | Durée de l'animation |
      | `--vt-slide-up-easing` | `cubic-bezier(0.4, 0, 0.2, 1)` | Fonction d'assouplissement |
      | `--vt-slide-up-distance` | `30%` | Distance de glissement |
    </div>
  </AccordionDetails>
</Accordion>

<Accordion disableGutters>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <strong>Glissière vers le bas</strong>
  </AccordionSummary>
  <AccordionDetails>
    <div>
      | Variable | Par défaut | Description |
      |----------|---------|-------------|
      | `--vt-slide-down-duration` | `200ms` | Durée de l'animation |
      | `--vt-slide-down-easing` | `cubic-bezier(0.4, 0, 0.2, 1)` | Fonction d'assouplissement |
      | `--vt-slide-down-distance` | `30%` | Distance de glissement |
    </div>
  </AccordionDetails>
</Accordion>

<Accordion disableGutters>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <strong>Zoom</strong>
  </AccordionSummary>
  <AccordionDetails>
    <div>
      | Variable | Par défaut | Description |
      |----------|---------|-------------|
      | `--vt-zoom-duration` | `200ms` | Durée de l'animation |
      | `--vt-zoom-easing` | `cubic-bezier(0.4, 0, 0.2, 1)` | Fonction d'assouplissement |
      | `--vt-zoom-scale` | `0.8` | Facteur de mise à l'échelle (ancien zoom réduit à cela, nouveau zoom affiché à partir de cela) |
    </div>
  </AccordionDetails>
</Accordion>

<Accordion disableGutters>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <strong>Zoom arrière</strong>
  </AccordionSummary>
  <AccordionDetails>
    <div>
      | Variable | Par défaut | Description |
      |----------|---------|-------------|
      | `--vt-zoom-out-duration` | `200ms` | Durée de l'animation |
      | `--vt-zoom-out-easing` | `cubic-bezier(0.4, 0, 0.2, 1)` | Fonction d'assouplissement |
      | `--vt-zoom-out-scale` | `1.2` | Facteur de mise à l'échelle (ancien zoom affiché à partir de cela, nouveau zoom réduit à cela) |
    </div>
  </AccordionDetails>
</Accordion>

<Accordion disableGutters>
  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
    <strong>Surcharger les variables</strong>
  </AccordionSummary>
  <AccordionDetails>
    <div>
      Pour personnaliser, surchargez ces variables dans votre CSS :

      ```css
      :root {
        --vt-fade-duration: 300ms;
        --vt-slide-left-distance: 50%;
      }
      ```

      Pour une personnalisation avancée, ciblez directement les pseudo-éléments de transition de vue :

      ```css
      ::view-transition-old(vt-slide-left-exit) {
        animation-duration: 400ms;
      }

      ::view-transition-new(vt-slide-left-enter) {
        animation-timing-function: ease-out;
      }
      ```
    </div>
  </AccordionDetails>
</Accordion>
<br />
