---
title: Button
title_meta: 'Java button with icons, themes and click events'
sidebar_position: 15
description: >-
  Déclenchez des actions au clic dans webforJ avec le composant Button : thèmes,
  tailles, icônes avant et après le texte, et état désactivé.
_i18n_title_hash: 87b7760f14fbff78d8819291f36ab9a0
_i18n_description_hash: c583543628d123061cd0f7d65f964bea
_i18n_hash: a4311bdb0cb2be768804e79cc05fd539
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-button" />
<DocChip chip='since' label='23.02' />
<JavadocLink type="foundation" location="com/webforj/component/button/Button" top='true'/>

Un `Button` est un élément cliquable qui déclenche une action lorsqu’on appuie dessus. Il peut afficher du texte, des icônes ou une combinaison des deux. Les boutons prennent en charge plusieurs thèmes visuels et tailles. Ils peuvent également être désactivés pour empêcher toute interaction pendant les opérations de longue durée ou lorsque certaines conditions ne sont pas remplies.

<!-- INTRO_END -->

## Utilisations {#usages}

La classe `Button` est un composant polyvalent, couramment utilisé dans diverses situations où il faut déclencher des interactions ou des actions de l’utilisateur. Voici quelques cas d’utilisation typiques d’un bouton dans votre application :

1. **Envoi de formulaires** : les boutons servent souvent à envoyer les données d’un formulaire. Par exemple, dans une application, vous pouvez utiliser :

  > - Un bouton « Envoyer » pour transmettre les données au serveur
  > - Un bouton « Effacer » pour supprimer les informations déjà saisies dans le formulaire


2. **Actions de l’utilisateur** : les boutons permettent aux utilisateurs d’effectuer des actions spécifiques dans l’application. Par exemple, vous pouvez proposer un bouton intitulé :

  > - « Supprimer » pour lancer la suppression d’un élément sélectionné
  > - « Enregistrer » pour enregistrer les modifications apportées à un document ou à une page.

3. **Boîtes de dialogue de confirmation** : les composants [`Dialog`](../components/dialog), créés pour divers usages, contiennent souvent des boutons proposant aux utilisateurs de confirmer ou d’annuler une action, ou d’accéder à toute autre fonctionnalité intégrée au [`Dialog`](../components/dialog) utilisé.

4. **Déclencheurs d’interaction** : les boutons peuvent déclencher des interactions ou des événements dans l’application. En cliquant sur un bouton, les utilisateurs peuvent lancer des actions complexes ou déclencher des animations, actualiser du contenu ou mettre à jour l’affichage.

5. **Navigation** : les boutons peuvent servir à naviguer entre différentes sections ou pages d’une application. Parmi les boutons de navigation, on peut trouver :

  > - « Suivant » : conduit l’utilisateur à la page ou à la section suivante de l’application ou de la page en cours.
  > - « Précédent » : ramène l’utilisateur à la page précédente de l’application ou à la section précédente.
  > - « Retour » : ramène l’utilisateur à la première partie de l’application ou de la page en cours.

L’exemple suivant montre des boutons permettant d’envoyer un formulaire et d’effacer les champs saisis :

<ComponentDemo
path='/webforj/button'
files={['src/main/java/com/webforj/samples/views/button/ButtonView.java']}
height='300px'
/>

## Ajouter des icônes aux boutons <DocChip chip='since' label='24.11' /> {#adding-icons-to-buttons-docchip-chipsince-label2411-}

L’ajout d’une icône à un bouton peut considérablement améliorer la conception de votre application et permettre aux utilisateurs de repérer rapidement les éléments activables à l’écran. Le composant [`Icon`](./icon.md) propose un grand choix d’icônes.

Les méthodes `setPrefixComponent()` et `setSuffixComponent()` vous permettent de choisir si une icône `Icon` apparaît avant ou après le texte d’un bouton. Vous pouvez également utiliser la méthode `setIcon()` pour ajouter une icône `Icon` après le texte, mais avant le slot `suffix` du bouton.

<!-- Ajoutez ceci à nouveau une fois Icon fusionné -->
<!-- Consultez la page [du composant Icon](../components/icon) pour en savoir plus sur la configuration et la personnalisation des icônes. -->

:::tip
Par défaut, une icône `Icon` hérite du thème et de la taille du bouton.
:::

Vous trouverez ci-dessous des exemples de boutons avec du texte à gauche et à droite, ainsi qu’un bouton contenant uniquement une icône :

<ComponentDemo
path='/webforj/buttonicon'
files={['src/main/java/com/webforj/samples/views/button/ButtonIconView.java']}
height='200px'
/>

### Noms {#names}

Le composant `Button` utilise un nom à des fins d’accessibilité. Si aucun nom n’est explicitement défini, le libellé du `Button` est utilisé à sa place. Cependant, certaines icônes n’ont pas de libellé et affichent uniquement des éléments non textuels, tels que des icônes. Dans ce cas, il est préférable d’utiliser la méthode `setName()` pour garantir que le composant `Button` créé respecte les normes d’accessibilité.

## Désactiver un bouton {#disabling-a-button}

Comme beaucoup d’autres composants, les boutons peuvent être désactivés pour indiquer à l’utilisateur qu’une action n’est pas encore disponible ou ne l’est plus. Un bouton désactivé apparaît plus transparent. Cette option est disponible pour tous les thèmes et toutes les tailles de bouton.

<ComponentDemo
path='/webforj/buttondisable'
files={['src/main/java/com/webforj/samples/views/button/ButtonDisableView.java']}
/>

Vous pouvez désactiver un bouton à tout moment dans le code à l’aide de la fonction <JavadocLink type="foundation" location="com/webforj/component/HasEnable" code='true'>setEnabled(boolean enabled)</JavadocLink>. Pour plus de commodité, un bouton peut également être désactivé au clic à l’aide de la fonction intégrée <JavadocLink type="foundation" location="com/webforj/component/button/Button" code='true' suffix='#setDisableOnClick(java.lang.Boolean)'>setDisabledOnClick(boolean enabled)</JavadocLink>.

Dans certains cas, le clic sur un bouton déclenche une action de longue durée. Désactiver le bouton jusqu’à ce que votre application ait traité l’action empêche l’utilisateur de cliquer plusieurs fois dessus, en particulier dans les environnements où la latence est élevée.

:::tip
La désactivation au clic contribue non seulement à optimiser le traitement des actions, mais évite aussi au développeur d’avoir à implémenter ce comportement lui-même, car cette méthode a été optimisée pour réduire les communications aller-retour.
:::

## Style {#styling}

### Thèmes {#themes}

Les composants `Button` proposent <JavadocLink type="foundation" location="com/webforj/component/button/ButtonTheme">14 thèmes distincts </JavadocLink> intégrés, pour appliquer rapidement un style sans utiliser CSS. Ces thèmes sont des styles prédéfinis qui peuvent être appliqués aux boutons pour modifier leur apparence et leur présentation visuelle. Ils permettent de personnaliser rapidement et de manière cohérente l’apparence des boutons dans toute une application.

Chaque thème peut servir à de nombreux usages. En voici quelques exemples :

  - **Danger** : idéal pour les actions aux conséquences graves, comme effacer des informations saisies ou supprimer définitivement un compte ou des données.
  - **Default** : adapté aux actions génériques d’une application qui ne nécessitent pas d’attention particulière, comme activer ou désactiver un paramètre.
  - **Primary** : adapté à l’action principale d’une page, comme s’inscrire, enregistrer des modifications ou passer à une autre page.
  - **Success** : idéal pour signaler la réussite d’une opération dans une application, comme l’envoi d’un formulaire ou la fin d’une inscription. Le thème Success peut être appliqué par programmation après la réussite d’une action.
  - **Warning** : utile pour indiquer qu’un utilisateur s’apprête à effectuer une action potentiellement risquée, comme quitter une page contenant des modifications non enregistrées. Ces actions ont généralement moins d’impact que celles associées au thème Danger.
  - **Gray** : convient aux actions discrètes, comme les paramètres mineurs ou les actions complémentaires à une page, qui ne font pas partie de ses fonctionnalités principales.
  - **Info** : convient pour fournir à l’utilisateur des informations complémentaires ou des précisions.

Vous trouverez ci-dessous des exemples de boutons utilisant chacun des thèmes pris en charge : <br/>

<ComponentDemo
path='/webforj/buttonthemes'
files={['src/main/java/com/webforj/samples/views/button/ButtonThemesView.java']}
height='350px'
/>

### Tailles {#expanses}
Les valeurs <JavadocLink type="foundation" location="com/webforj/component/Expanse"> de taille </JavadocLink> suivantes permettent d’appliquer rapidement un style sans utiliser CSS. Elles permettent de modifier les dimensions du bouton sans avoir à les définir explicitement à l’aide d’un style. En plus de simplifier la mise en forme, elles contribuent à assurer la cohérence de votre application. La taille par défaut de `Button` est `Expanse.MEDIUM`.

Selon l’usage, différentes tailles peuvent être appropriées :
  - Les tailles **plus grandes** conviennent aux boutons qui doivent attirer l’attention, mettre en valeur une fonctionnalité ou jouer un rôle essentiel dans les fonctionnalités principales d’une application ou d’une page.
  - Les boutons de taille **moyenne**, qui est la taille par défaut, constituent la taille standard. Leurs fonctions ne doivent être ni plus ni moins importantes que celles des composants similaires.
  - Les tailles **plus petites** conviennent aux boutons dont le comportement n’est pas essentiel à l’application et qui jouent un rôle complémentaire ou utilitaire, plutôt qu’un rôle important dans les interactions avec l’utilisateur. C’est notamment le cas des composants `Button` utilisés uniquement avec des icônes à des fins utilitaires.

Vous trouverez ci-dessous les différentes tailles prises en charge par le composant `Button` : <br/>

<ComponentDemo
path='/webforj/buttonexpanses'
files={['src/main/java/com/webforj/samples/views/button/ButtonExpansesView.java']}
height='200px'
/>

<TableBuilder name="Button" />

## Bonnes pratiques {#best-practices}

Pour garantir une expérience utilisateur optimale avec le composant `Button`, tenez compte des bonnes pratiques suivantes :

1. **Libellé adapté** : utilisez un texte clair et concis dans votre composant `Button` pour indiquer clairement sa fonction.

2. **Style visuel adapté** : choisissez le style visuel et le thème du `Button` de manière à assurer la cohérence avec la conception de votre application. Par exemple :
  > - Un composant `Button` « Annuler » doit utiliser un thème ou un style CSS adapté pour que les utilisateurs comprennent bien qu’ils sont sur le point d’annuler une action.
  > - Un `Button` « Confirmer » doit avoir un style différent de celui d’un bouton « Annuler », tout en se démarquant lui aussi pour indiquer aux utilisateurs qu’il s’agit d’une action particulière.

3. **Gestion efficace des événements** : gérez efficacement les événements du `Button` et fournissez un retour adapté aux utilisateurs. Consultez la section [Événements](../building-ui/events) pour découvrir comment ajouter des événements efficacement.

4. **Tests et accessibilité** : testez le comportement du bouton dans différents scénarios, notamment lorsqu’il est désactivé ou reçoit le focus, afin de garantir une expérience utilisateur fluide.
Suivez les directives d’accessibilité pour que le `Button` soit utilisable par tous, y compris par les personnes qui utilisent des technologies d’assistance.
