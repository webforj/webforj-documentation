---
sidebar_position: 4
title: Kontekstitulokset
title_meta: Show form errors and focus invalid fields in Java
description: >-
  Tarkastele ValidationResult-tulosta BindingContext-kirjoituksen jälkeen,
  reagoi BindingContextValidateEvent-tapahtumaan ja kohdista fokus
  automaattisesti ensimmäiseen validointivirheeseen.
_i18n_title_hash: e7d8a9375af19d900fa8a28d7b45dd54
_i18n_description_hash: 529756d0434ff4cbcebbf992f81dc7fe
_i18n_hash: b86bc425ad8c1537e99a44fa34a93b3a
---
When you write data from the UI to the model, the `write` method of the `BindingContext` triggers the validations. The validation results determine whether the data is acceptable.

## Validointitulosten käsittely {#processing-validation-results}

You can process validation results to provide feedback to the user. If a validation fails, you can prevent the data update in the model and display error messages associated with each failed validation.

```java
ValidationResult result = context.write(hero);
if (!result.isValid()) {
  displayErrors(result.getMessages());
} else {
  proceedWithUpdate();
}
```

<!-- vale off -->
## Kontekstin validointitila {#context-validation-state}
<!-- vale on -->

Whenever the context validates the components, it fires a `BindingContextValidateEvent`. This event delivers the `ValidationResult` for all bindings that have changed simultaneously. You can use these results to trigger actions and respond appropriately, such as enabling or disabling the submit button based on the overall form validity.

```java
BindingContext<User> context = new BindingContext<>(User.class);

// Listen to the BindingContextValidateEvent which is fired on each user interaction.
context.addValidateListener(event -> {
  submit.setEnabled(event.isValid());
});
```

## Automaattinen fokusiväli {#auto-focus-violation}

When dealing with forms that require validation across multiple fields, automatically focusing the first field with an error can significantly improve user experience. This feature helps users immediately identify and correct errors, streamlining the form completion process.

The `BindingContext` simplifies the process of setting up auto-focus on the first component with a validation error. By using the `setAutoFocusFirstViolation` method, you can enable this feature with minimal code, ensuring that the user interface becomes more intuitive and responsive to input errors.

```java
BindingContext<User> context = new BindingContext<>(User.class);
context.setAutoFocusFirstViolation(true);
```

:::info Fokus-tietoinen
This feature works only for the components the implements the `FocusAcceptorAware` concern.
:::
