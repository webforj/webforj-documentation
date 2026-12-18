---
sidebar_position: 20
title: Champs
title_meta: 'Java form fields: labels, helper text, required'
hide_giscus_comments: true
description: >-
  Partagez les propriétés de champ communes aux composants de saisie webforJ :
  libellés, aide, caractère obligatoire, vérification orthographique et
  emplacements de préfixe ou suffixe.
_i18n_title_hash: a4ca5edd20d0b5d502ebece575681f58
_i18n_description_hash: fa15a2aed7f24e5520f84440981dc662
_i18n_hash: 56462cf4d659ce15f72a624acae60f0f
---
<JavadocLink type="foundation" location="com/webforj/component/field/DwcField"/>

Le framework webforJ prend en charge onze types de composants de champ, y compris quatre champs masqués, chacun ayant des comportements et des implémentations différents adaptés à divers besoins d'entrée. Bien que chacun de ces composants ait des variations dans leurs implémentations, cet article décrit les propriétés communes parmi toutes les classes de champ.

:::info
Cette section décrit les caractéristiques communes de divers composants de champ dans webforJ, et n'est pas elle-même une classe qui peut être instanciée et utilisée.
:::

## Propriétés partagées des champs {#shared-field-properties}

### Étiquette {#label}

Une étiquette de champ est un texte descriptif ou un titre associé au champ qui peut être défini dans le constructeur ou en utilisant la méthode `setLabel()`. Les étiquettes fournissent une brève explication ou un prompt pour aider les utilisateurs à comprendre l'objectif ou l'entrée attendue pour ce champ particulier. Les étiquettes de champ sont importantes pour la convivialité et jouent un rôle crucial dans l'accessibilité, car elles permettent aux lecteurs d'écran et aux technologies d'assistance de fournir des informations précises et de faciliter la navigation au clavier.

### Texte d'aide {#helper-text}

Chaque champ peut afficher un texte d'aide sous l'entrée en utilisant la méthode `setHelperText()`. Ce texte d'aide offre un contexte ou des explications supplémentaires sur les entrées disponibles, garantissant que les utilisateurs disposent des informations nécessaires pour faire des choix éclairés.

### Requis {#required}

Vous pouvez appeler la méthode `setRequired(true)` pour exiger que les utilisateurs fournissent une valeur avant de soumettre un formulaire. Cette propriété fonctionne en tandem avec l'étiquette du champ, fournissant une indication visuelle qu'un champ est nécessaire. Cette indication visuelle aide les individus à remplir les formulaires avec précision.

:::info
Les composants de champ contiennent une validation visuelle intégrée pour informer les utilisateurs lorsqu'un champ requis est vide ou si un utilisateur a supprimé une valeur.
:::

### Vérification orthographique {#spellcheck}

En utilisant `setSpellCheck(true)`, vous pouvez permettre au navigateur ou à l'agent utilisateur de vérifier l'orthographe du texte saisi par l'utilisateur et d'identifier les erreurs éventuelles.

### Préfixe et suffixe {#prefix-and-suffix}

Les emplacements offrent des options flexibles pour améliorer la capacité des composants de champ. Vous pouvez avoir des icônes, des étiquettes, des indicateurs de chargement, la possibilité de supprimer/réinitialiser, des images de profil/avatar, et d'autres composants bénéfiques imbriqués dans un champ pour clarifier l'intention auprès des utilisateurs.
Les champs ont deux emplacements : les emplacements `prefix` et `suffix`. Utilisez les méthodes `setPrefixComponent()` et `setSuffixComponent()` pour insérer divers composants avant et après l'option affichée dans un champ. Voici un exemple utilisant le champ `TextField` :

```java
TextField textField = new TextField();
textField.setPrefixComponent(TablerIcon.create("box"));
textField.setSuffixComponent(TablerIcon.create("box"));
```

## Style {#styling}

:::info
Étant donné que tous les composants de champ sont construits à partir d'un unique composant web, ils partagent tous les
parties de Shadow et les valeurs de propriété CSS suivantes.
:::

<TableBuilder name="Field" />

## Sujets {#topics}

<DocCardList className="topics-section" />
