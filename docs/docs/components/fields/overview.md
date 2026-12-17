---
sidebar_position: 20
title: Fields
title_meta: "Java form fields: labels, helper text, required"
hide_giscus_comments: true
description: Share common field properties across webforJ input components, including labels, helper text, required state, spellcheck, and prefix or suffix slots.
---

<JavadocLink type="foundation" location="com/webforj/component/field/DwcField"/>

The webforJ framework supports eleven types of field components, including four masked fields, each with different behaviors and implementations that suit various input needs.
While each of these components has variations in their implementations, this article describes the shared properties among all of the field classes.

:::info
This section describes common features of various field components in webforJ, and isn't itself a class that can be instantiated and used.
:::

## Shared field properties {#shared-field-properties}

### Label {#label}

A field label is a descriptive text or title that's associated with the field that can be defined in the constructor or by using the `setLabel()` method. Labels provide a brief explanation or prompt to help users understand the purpose or expected input for that particular field. Field labels are important for usability and play a crucial role in accessibility, as they allow screen readers and assistive technologies to provide accurate information and facilitate keyboard navigation.

### Helper text {#helper-text}

Each field can display helper text beneath the input using the `setHelperText()` method. This helper text offers additional context or explanations about the available inputs, ensuring users have the necessary information to make informed selections.

### Required {#required}

You can call the `setRequired(true)` method to require users to provide a value before submitting a form. This property works in tandem with the field label, providing a visual indication that a field is necessary. This visual cue helps individuals complete forms accurately.

:::info
Field components contain built-in visual validation to notify users when a required field is empty or if a user removed a value.
:::

### Spellcheck {#spellcheck}

By using `setSpellCheck(true)`, you can allow the browser or user agent to verify the spelling of the text entered by the user and identify any errors.

### Prefix and suffix {#prefix-and-suffix}

Slots provide flexible options for improving the capability of field components. You can have icons, labels, loading spinners, clear/reset capability, avatar/profile pictures, and other beneficial components nested within a field to further clarify intended meaning to users.
Fields have two slots: the `prefix` and `suffix` slots. Use the `setPrefixComponent()` and `setSuffixComponent()` methods to insert various components before and after the displayed option within a field. Here's an example using the `TextField` field:

```java
TextField textField = new TextField();
textField.setPrefixComponent(TablerIcon.create("box"));
textField.setSuffixComponent(TablerIcon.create("box"));
```

## Styling {#styling}

:::info
Because all field components are built from a singular web component, they all share the
following Shadow Parts and CSS Property values
:::

<TableBuilder name="Field" />

## Topics {#topics}

<DocCardList className="topics-section" />
