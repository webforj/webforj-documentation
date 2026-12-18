---
title: Toast
title_meta: Java toast notifications with actions and stacking
sidebar_position: 140
description: >-
  Affichez des notifications temporaires avec le composant Toast, en configurant
  la durée, le thème et la position via Toast.show ou open.
_i18n_title_hash: 5109e5186f58eddfd59aab2a43505faf
_i18n_description_hash: 9d9e6834c4851439947bd51b14cc7ff7
_i18n_hash: 3cec744fd7d9d3a5070abe11525a3b65
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-toast" />
<DocChip chip='since' label='24.10' />
<JavadocLink type="toast" location="com/webforj/component/toast/Toast" top='true'/>

Un `Toast` est une notification temporaire de petite taille qui apparaît pour informer les utilisateurs d’une action ou d’un événement. Les Toast affichent des messages tels que des confirmations de réussite, des avertissements ou des erreurs, sans interrompre le flux de travail en cours, puis disparaissent automatiquement après une durée définie.

<!-- INTRO_END -->

La méthode `Toast.show()` crée un `Toast`, l’ajoute au `Frame` et l’affiche en une seule ligne de code. Passez des paramètres à `show()` pour configurer le `Toast` affiché :

```java
Toast.show("Operation completed successfully!", Theme.SUCCESS);
```

Si vous souhaitez contrôler le composant plus précisément, vous pouvez également créer un `Toast` à l’aide d’un constructeur standard et utiliser la méthode `open()` pour l’afficher.

```java
Toast toast = new Toast("Operation completed successfully!", 3000, Theme.SUCCESS, Placement.TOP);
toast.open();
```

:::tip Nettoyage automatique
Un `Toast` affiché avec `Toast.show()` est automatiquement détruit lorsqu’il se ferme. Ce n’est pas le cas d’un `Toast` créé avec un constructeur : appelez donc `close()` lorsque vous n’en avez plus besoin.
:::

<ComponentDemo
path='/webforj/toast'
files={[
  'src/main/java/com/webforj/samples/views/toast/ToastView.java',
  'src/main/frontend/css/toast/toastTheme.css',
]}
height='200px'
/>

:::info Comportement par défaut
Contrairement aux autres composants, un `Toast` n’a pas besoin d’être explicitement ajouté à un conteneur tel qu’un `Frame`. Lorsque vous appelez la méthode `open()`, le `Toast` est automatiquement rattaché au premier `Frame` de l’application.
:::

Les Toast sont polyvalents et fournissent des notifications discrètes pour informer les utilisateurs en temps réel. Par exemple :

- **Retour en temps réel** pour des actions telles que l’envoi de formulaires, l’enregistrement de données ou les erreurs.
- **Thèmes personnalisables** pour distinguer les messages de réussite, d’erreur, d’avertissement ou d’information.
- **Options de placement flexibles** pour afficher les notifications à différents endroits de l’écran sans interrompre le flux de travail de l’utilisateur.

## Durée {#duration}

Vous pouvez configurer les notifications `Toast` pour qu’elles disparaissent après une durée définie ou restent affichées jusqu’à leur fermeture, selon vos besoins. Vous pouvez personnaliser leur durée avec la méthode `setDuration()`, ou simplement fournir un paramètre de durée au constructeur ou à la méthode `show()`.

:::info Durée par défaut
Par défaut, un `Toast` se ferme automatiquement au bout de 5000 millisecondes.
:::

```java
Toast toast = new Toast("Sample Notification");
toast.setDuration(10000);
toast.open();
```

### Toast persistants {#persistent-toasts}

Vous pouvez créer un `Toast` persistant en définissant une durée négative. Les notifications `Toast` persistantes ne se ferment pas automatiquement, ce qui peut être utile pour les alertes critiques ou lorsqu’une interaction ou une confirmation de l’utilisateur est nécessaire.

:::caution
Utilisez les notifications `Toast` persistantes avec précaution et veillez à permettre à l’utilisateur de les fermer. Utilisez la méthode `close()` pour masquer le `Toast` une fois que l’utilisateur en a pris connaissance ou a effectué l’interaction requise.
:::

```java
Toast toast = new Toast("Operation completed successfully!", -1, Theme.SUCCESS, Placement.TOP);
toast.open();
```

## Placement {#placement}

Avec le composant `Toast` de webforJ, vous pouvez choisir où la notification apparaît à l’écran, selon les besoins de conception et d’ergonomie de votre application. Par défaut, les notifications `Toast` apparaissent en bas au centre de l’écran.

Vous pouvez définir le `placement` d’une notification Toast avec la méthode `setPlacement`, en utilisant l’énumération `Toast.Placement` et l’une des valeurs suivantes :

- **BOTTOM** : place la notification en bas au centre de l’écran.
- **BOTTOM_LEFT** : place la notification dans le coin inférieur gauche de l’écran.
- **BOTTOM_RIGHT** : place la notification dans le coin inférieur droit de l’écran.
- **CENTER** : place la notification au centre de l’écran.
- **TOP** : place la notification en haut au centre de l’écran.
- **TOP_LEFT** : place la notification dans le coin supérieur gauche de l’écran.
- **TOP_RIGHT** : place la notification dans le coin supérieur droit de l’écran.

Ces options vous permettent de placer les notifications `Toast` en fonction des besoins de conception et d’ergonomie de votre application.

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

En personnalisant le placement de vos notifications `Toast`, vous pouvez vous assurer que les utilisateurs reçoivent les informations de manière appropriée, quels que soient l’application, la disposition de l’écran et le contexte.

## Empilement {#stacking}

Le composant `Toast` peut afficher plusieurs notifications simultanément et les empiler verticalement selon leur placement. Les nouvelles notifications apparaissent plus près du bord correspondant à leur emplacement et repoussent les anciennes. Les utilisateurs ne risquent ainsi pas de manquer des informations importantes, même lorsque de nombreuses choses se passent en même temps.

## Actions et interactivité {#actions-and-interactivity}

Bien que les notifications `Toast` ne nécessitent pas d’interaction de la part de l’utilisateur par défaut, webforJ permet d’y ajouter des boutons ou d’autres éléments interactifs pour les rendre plus utiles que de simples notifications.

<ComponentDemo
path='/webforj/toastcookies'
files={['src/main/java/com/webforj/samples/views/toast/ToastCookiesView.java']}
height='350px'
/>

En ajoutant ce type d’interactivité, vous permettez aux utilisateurs de gérer des tâches et d’effectuer des actions sans quitter l’écran actuel, transformant ainsi une notification `Toast` en un canal d’interaction et d’engagement précieux.

## Styles {#styling}

Vous pouvez appliquer des thèmes aux notifications `Toast`, comme aux autres composants webforJ, afin de donner aux utilisateurs des indications utiles sur le type d’information affiché et de garantir une apparence cohérente dans toute votre application. Vous pouvez définir le thème lors de la création du Toast ou utiliser la méthode `setTheme()`.

```java
Toast toast = new Toast("Sample Notification", Theme.INFO);
```

```java
Toast toast = new Toast("Sample Notification");
toast.setTheme(Theme.INFO);
```

### Thèmes personnalisés {#custom-themes}

En plus des thèmes intégrés, vous pouvez créer vos propres thèmes personnalisés pour les notifications `Toast`. Vous pouvez ainsi proposer une expérience utilisateur plus personnalisée et fidèle à votre marque, tout en contrôlant pleinement l’apparence générale du `Toast`.

Pour appliquer un thème personnalisé à un `Toast`, vous pouvez définir des variables CSS personnalisées qui modifient l’apparence du composant. L’exemple suivant montre comment créer un `Toast` avec un thème personnalisé à l’aide de webforJ.

:::info Ciblage de `Toast`
Comme le `Toast` ne se trouve pas à un emplacement précis dans le DOM, vous pouvez le cibler à l’aide de variables CSS. Ces variables facilitent l’application de styles personnalisés cohérents à toutes les notifications Toast.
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
