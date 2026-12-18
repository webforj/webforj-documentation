---
title: Button
title_meta: 'Java button with icons, themes and click events'
sidebar_position: 15
description: >-
  Activa acciones al hacer clic en webforJ con el componente Button, incluidos
  temas, tamaños, iconos de prefijo y sufijo, y estado deshabilitado.
_i18n_title_hash: 87b7760f14fbff78d8819291f36ab9a0
_i18n_description_hash: c583543628d123061cd0f7d65f964bea
_i18n_hash: a4311bdb0cb2be768804e79cc05fd539
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-button" />
<DocChip chip='since' label='23.02' />
<JavadocLink type="foundation" location="com/webforj/component/button/Button" top='true'/>

Un `Button` es un elemento en el que se puede hacer clic para activar una acción. Puede mostrar texto, iconos o una combinación de ambos. Los botones admiten varios temas visuales y tamaños, y se pueden deshabilitar para impedir la interacción durante operaciones prolongadas o cuando no se cumplen determinadas condiciones.

<!-- INTRO_END -->

## Usos {#usages}

La clase `Button` es un componente versátil que se usa habitualmente en diversas situaciones en las que se deben activar interacciones y acciones del usuario. Estos son algunos casos típicos en los que podrías necesitar un botón en tu aplicación:

1. **Envío de formularios**: Los botones se suelen usar para enviar datos de formularios. Por ejemplo, en una aplicación puedes usar:

  > - Un botón «Enviar» para enviar datos al servidor
  > - Un botón «Borrar» para eliminar la información que ya está en el formulario


2. **Acciones del usuario**: Los botones permiten a los usuarios realizar acciones específicas dentro de la aplicación. Por ejemplo, puedes tener un botón con la etiqueta:

  > - «Eliminar» para iniciar la eliminación de un elemento seleccionado
  > - «Guardar» para guardar los cambios realizados en un documento o una página.

3. **Cuadros de diálogo de confirmación**: Los componentes [`Dialog`](../components/dialog), creados para diversos fines, suelen incluir botones para ofrecer a los usuarios opciones con las que confirmar o cancelar una acción, o cualquier otra funcionalidad integrada en el [`Dialog`](../components/dialog) que estés utilizando.

4. **Activadores de interacción**: Los botones pueden servir como activadores de interacciones o eventos dentro de la aplicación. Al hacer clic en un botón, los usuarios pueden iniciar acciones complejas o activar animaciones, actualizar contenido o refrescar la vista.

5. **Navegación**: Los botones se pueden usar para navegar, por ejemplo, entre distintas secciones o páginas de una aplicación. Algunos botones de navegación pueden ser:

  > - «Siguiente»: lleva al usuario a la siguiente página o sección de la aplicación o página actual.
  > - «Anterior»: devuelve al usuario a la página anterior de la aplicación o a la sección en la que se encuentra.
  > - «Atrás»: devuelve al usuario a la primera parte de la aplicación o página en la que se encuentra.

El siguiente ejemplo muestra botones para enviar formularios y borrar los datos introducidos:

<ComponentDemo
path='/webforj/button'
files={['src/main/java/com/webforj/samples/views/button/ButtonView.java']}
height='300px'
/>

## Añadir iconos a los botones <DocChip chip='since' label='24.11' /> {#adding-icons-to-buttons-docchip-chipsince-label2411-}

Incorporar un icono a un botón puede mejorar considerablemente el diseño de tu aplicación, ya que permite a los usuarios identificar rápidamente los elementos con los que pueden interactuar en la pantalla. El componente [`Icon`](./icon.md) ofrece una amplia selección de iconos.

Con los métodos `setPrefixComponent()` y `setSuffixComponent()`, puedes elegir si un `Icon` aparece antes o después del texto de un botón. También puedes usar el método `setIcon()` para añadir un `Icon` después del texto, pero antes de la ranura `suffix` del botón.

<!-- Add this back in once Icon has been merged -->
<!-- Refer to the [Icon component](../components/icon) page for more information on configuring and customizing icons. -->

:::tip
De forma predeterminada, un `Icon` hereda el tema y el tamaño del botón.
:::

A continuación se muestran ejemplos de botones con texto a la izquierda y a la derecha, así como un botón que solo contiene un icono:

<ComponentDemo
path='/webforj/buttonicon'
files={['src/main/java/com/webforj/samples/views/button/ButtonIconView.java']}
height='200px'
/>

### Nombres {#names}

El componente `Button` utiliza nombres para mejorar la accesibilidad. Si no se establece un nombre explícitamente, se utilizará la etiqueta del `Button`. Sin embargo, algunos iconos no tienen etiquetas y solo muestran elementos no textuales, como los propios iconos. En este caso, conviene utilizar el método `setName()` para garantizar que el componente `Button` creado cumpla con los estándares de accesibilidad.

## Deshabilitar un botón {#disabling-a-button}

Los componentes Button, como muchos otros, se pueden deshabilitar para indicar al usuario que una acción aún no está disponible o que ha dejado de estarlo. Al deshabilitar un botón, se reduce su opacidad. Esta opción está disponible para todos los temas y tamaños de botón.

<ComponentDemo
path='/webforj/buttondisable'
files={['src/main/java/com/webforj/samples/views/button/ButtonDisableView.java']}
/>

Puedes deshabilitar un botón en cualquier momento del código mediante la función <JavadocLink type="foundation" location="com/webforj/component/HasEnable" code='true'>setEnabled(boolean enabled)</JavadocLink>. Para mayor comodidad, también puedes deshabilitar un botón al hacer clic en él mediante la función integrada <JavadocLink type="foundation" location="com/webforj/component/button/Button" code='true' suffix='#setDisableOnClick(java.lang.Boolean)'>setDisabledOnClick(boolean enabled)</JavadocLink>.

En algunos casos, hacer clic en un botón activa una acción prolongada. Deshabilitar el botón hasta que la aplicación procese la acción evita que el usuario haga clic varias veces, especialmente en entornos con alta latencia.

:::tip
Deshabilitar el botón al hacer clic no solo ayuda a optimizar el procesamiento de las acciones, sino que también evita que el desarrollador tenga que implementar este comportamiento por su cuenta, ya que este método está optimizado para reducir las comunicaciones de ida y vuelta.
:::

## Estilos {#styling}

### Temas {#themes}

Los componentes `Button` incluyen <JavadocLink type="foundation" location="com/webforj/component/button/ButtonTheme">14 temas distintos </JavadocLink> para aplicar estilos rápidamente sin usar CSS. Estos temas son estilos predefinidos que se pueden aplicar a los botones para cambiar su apariencia y presentación visual. Ofrecen una forma rápida y uniforme de personalizar el aspecto de los botones en toda una aplicación.

Aunque cada tema puede tener muchos usos, algunos ejemplos son:

  - **Danger**: Ideal para acciones con consecuencias graves, como borrar información rellenada o eliminar permanentemente una cuenta o datos.
  - **Default**: Adecuado para acciones genéricas que no requieren atención especial en una aplicación, como activar o desactivar un ajuste.
  - **Primary**: Adecuado como llamada a la acción principal de una página, por ejemplo, para registrarse, guardar cambios o continuar a otra página.
  - **Success**: Excelente para mostrar que una acción se ha completado correctamente en una aplicación, como el envío de un formulario o la finalización de un proceso de registro. El tema de éxito se puede aplicar mediante programación una vez que se haya completado una acción correctamente.
  - **Warning**: Útil para indicar que el usuario está a punto de realizar una acción potencialmente arriesgada, como salir de una página con cambios sin guardar. Estas acciones suelen tener menos impacto que las que usarían el tema Danger.
  - **Gray**: Adecuado para acciones sutiles, como ajustes menores o acciones complementarias a una página que no forman parte de su funcionalidad principal.
  - **Info**: Adecuado para proporcionar información aclaratoria adicional al usuario.

A continuación se muestran ejemplos de botones con cada uno de los temas disponibles: <br/>

<ComponentDemo
path='/webforj/buttonthemes'
files={['src/main/java/com/webforj/samples/views/button/ButtonThemesView.java']}
height='350px'
/>

### Tamaños {#expanses}
Los siguientes valores de <JavadocLink type="foundation" location="com/webforj/component/Expanse">tamaño </JavadocLink> permiten aplicar estilos rápidamente sin usar CSS. Esto permite modificar las dimensiones del botón sin tener que establecerlas explícitamente mediante estilos. Además de simplificar la aplicación de estilos, también ayuda a mantener una apariencia uniforme en la aplicación. El tamaño predeterminado de `Button` es `Expanse.MEDIUM`.

A menudo, los distintos tamaños son adecuados para diferentes usos:
  - Los valores de tamaño **más grandes** son adecuados para botones que deben llamar la atención, destacar su funcionalidad o ser esenciales para la funcionalidad principal de una aplicación o página.
  - Los botones de tamaño **mediano**, el tamaño predeterminado, deben ser el tamaño estándar. Sus funciones no deberían ser ni más ni menos importantes que las de componentes similares.
  - Los valores de tamaño **más pequeños** deben usarse para botones que no tienen funciones esenciales en la aplicación y cumplen un papel más complementario o utilitario, en lugar de ser importantes para la interacción del usuario. Esto incluye los componentes `Button` que solo usan iconos con fines utilitarios.

A continuación se muestran los distintos tamaños disponibles para el componente `Button`: <br/>

<ComponentDemo
path='/webforj/buttonexpanses'
files={['src/main/java/com/webforj/samples/views/button/ButtonExpansesView.java']}
height='200px'
/>

<TableBuilder name="Button" />

## Prácticas recomendadas {#best-practices}

Para garantizar una experiencia de usuario óptima al utilizar el componente `Button`, ten en cuenta las siguientes prácticas recomendadas:

1. **Texto adecuado**: Usa un texto claro y conciso en el componente `Button` para indicar claramente su propósito.

2. **Estilo visual adecuado**: Ten en cuenta el estilo visual y el tema del `Button` para mantener la coherencia con el diseño de tu aplicación. Por ejemplo:
  > - Un componente `Button` «Cancelar» debe tener el tema o los estilos CSS adecuados para que los usuarios comprendan las consecuencias de cancelar una acción.
  > - Un `Button` «Confirmar» debe tener un estilo distinto al de un botón «Cancelar» y, de forma similar, destacar para que los usuarios sepan que se trata de una acción especial.

3. **Gestión eficiente de eventos**: Gestiona los eventos de `Button` de forma eficiente y proporciona información adecuada a los usuarios. Consulta [Eventos](../building-ui/events) para ver cómo añadir eventos de forma eficiente.

4. **Pruebas y accesibilidad**: Prueba el comportamiento del botón en diferentes situaciones, por ejemplo, cuando está deshabilitado o recibe el foco, para garantizar una experiencia de usuario fluida. Sigue las pautas de accesibilidad para que el componente `Button` sea usable por todos los usuarios, incluidos quienes utilizan tecnologías de asistencia.
