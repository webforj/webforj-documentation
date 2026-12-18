---
title: Sélecteur de fichiers
title_meta: Java file chooser dialog for files on the server
sidebar_position: 10
description: >-
  Ouvrez une boîte de dialogue FileChooserDialog bloquante pour sélectionner des
  fichiers ou répertoires sur le serveur, avec modes et chemins initiaux.
_i18n_title_hash: a673521f69c30df2ae8266bd6ccfecec
_i18n_description_hash: ef5caf0c5d7f27a4a2b2151d9cbad0e2
_i18n_hash: c86dfab4207241cab3bb28da3e1236ab
---
<DocChip chip='shadow' />
<DocChip chip='since' label='24.02' />
<JavadocLink type="foundation" location="com/webforj/component/optiondialog/FileChooserDialog" top='true'/>

`FileChooserDialog` est une boîte de dialogue modale conçue pour permettre à l'utilisateur de sélectionner un fichier ou un répertoire à partir du système de fichiers du serveur. La boîte de dialogue bloque l'exécution de l'application jusqu'à ce que l'utilisateur effectue une sélection ou ferme la boîte de dialogue.

<!-- INTRO_END -->

## Usages {#usages}

Le `FileChooserDialog` fournit un moyen de sélectionner des fichiers ou des répertoires à partir du système de fichiers, permettant aux utilisateurs de choisir des répertoires pour enregistrer des données ou effectuer des opérations sur des fichiers.

<ComponentDemo
path='/webforj/filechooserdialogbasic'
files={['src/main/java/com/webforj/samples/views/optiondialog/filechooser/FileChooserDialogBasicView.java']}
height='600px'
/>

## Résultat {#result}

Le `FileChooserDialog` retourne le fichier ou le répertoire sélectionné sous forme de chaîne. Si l'utilisateur ferme la boîte de dialogue sans faire de sélection, le résultat sera `null`.

:::info
La chaîne résultante sera retournée par la méthode `show()`, ou la méthode équivalente `OptionDialog` comme montré ci-dessous.
:::

```java showLineNumbers
String result = OptionDialog.showFileChooserDialog(
  "Sélectionnez un fichier", "/home/user", FileChooserDialog.SelectionMode.FILES);

if (result != null) {
  OptionDialog.showMessageDialog("Vous avez sélectionné : " + result, "Sélection effectuée");
} else {
  OptionDialog.showMessageDialog("Aucune sélection faite", "Sélection annulée");
}
```

## Mode de sélection {#selection-mode}

Le `FileChooserDialog` prend en charge différents modes de sélection, vous permettant d'adapter la méthode de sélection à vos besoins spécifiques :

1. **FILES** : Permet la sélection de fichiers uniquement.
2. **DIRECTORIES** : Permet la sélection de répertoires uniquement.
3. **FILES_AND_DIRECTORIES** : Permet la sélection à la fois de fichiers et de répertoires.

## Chemin initial {#initial-path}

Le `FileChooserDialog` vous permet de spécifier un chemin initial que la boîte de dialogue ouvrira lorsqu'elle sera affichée. Cela peut fournir aux utilisateurs un point de départ pour leur sélection de fichier.

```java showLineNumbers
FileChooserDialog dialog = new FileChooserDialog("Sélectionnez un fichier", "/home/user");
String result = dialog.show();
```

## Restriction {#restriction}

Vous pouvez restreindre la boîte de dialogue à un répertoire spécifique, empêchant les utilisateurs de naviguer en dehors de celui-ci en utilisant la méthode `setRestricted(boolean restricted)`.

```java showLineNumbers
FileChooserDialog dialog = new FileChooserDialog("Sélectionnez un fichier", "/home/user");
dialog.setRestricted(true);
dialog.show();
```

## Filtres {#filters}

Lorsque le mode de sélection est `FILES`, le `FileChooserDialog` vous permet de définir des filtres pour limiter les types de fichiers listés. Vous pouvez configurer des filtres en utilisant la méthode `setFilters(List<FileChooserFilter> filters)`.

<ComponentDemo
path='/webforj/filechooserdialogfilters'
files={['src/main/java/com/webforj/samples/views/optiondialog/filechooser/FileChooserDialogFiltersView.java']}
height='600px'
/>

### Filtres personnalisés {#custom-filters}

Vous pouvez permettre aux utilisateurs d'ajouter des filtres personnalisés en activant la fonctionnalité de filtres personnalisés à l'aide de la méthode `setCustomFilters(boolean customFilters)`. Les filtres personnalisés seront sauvegardés dans le stockage local du navigateur par défaut et restaurés lorsque la boîte de dialogue sera affichée à nouveau.

```java showLineNumbers
FileChooserDialog dialog = new FileChooserDialog("Sélectionnez un fichier", "/home/user");
dialog.setCustomFilters(true);
String result = dialog.show();
```

## Internationalisation (i18n) {#internationalization-i18n}

Les titres, descriptions, étiquettes et messages au sein du composant sont entièrement personnalisables à l'aide de la classe `FileChooserI18n`. Cette flexibilité vous permet d'adapter l'interface de la boîte de dialogue pour répondre à des exigences de localisation spécifiques ou à des préférences de personnalisation.

```java showLineNumbers
FileChooserDialog dialog = new FileChooserDialog("Sélectionnez un fichier", "/Users/habof/bbx");
FileChooserI18n i18n = new FileChooserI18n();
i18n.setChoose("Choisir");
i18n.setCancel("Annuler");
dialog.setI18n(i18n);
```

## Meilleures pratiques {#best-practices}

1. **Invitations claires et concises** : Assurez-vous que le message d'invitation explique clairement ce que l'utilisateur est invité à sélectionner.
2. **Modes de sélection appropriés** : Choisissez des modes de sélection qui correspondent à l'action requise de l'utilisateur pour garantir des sélections précises et pertinentes.
3. **Chemins initiaux logiques** : Définissez des chemins initiaux qui fournissent aux utilisateurs un point de départ utile pour leur sélection.
4. **Restreindre la navigation dans les répertoires** : Restreignez la boîte de dialogue à un répertoire spécifique lorsque cela est nécessaire pour empêcher les utilisateurs de naviguer vers des zones non autorisées.
