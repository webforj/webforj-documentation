---
sidebar_position: 5
title: ColorField
title_meta: Java color picker field for web forms
slug: colorfield
description: >-
  Un componente que ofrece un selector de color predeterminado del navegador
  para que los usuarios elijan un color desde un campo de entrada.
_i18n_title_hash: 60d529aefd9dd4631e2611d1e2420ab9
_i18n_description_hash: 1663b82e0808c588ccca40a27655b742
_i18n_hash: d3392930b787f31c30ac78526b8e12d9
---
<DocChip chip='shadow' />
<DocChip chip='name' label="dwc-color-chooser" />
<DocChip chip='since' label='23.02' />
<JavadocLink type="foundation" location="com/webforj/component/field/ColorField" top='true'/>

El componente `ColorField` permite a los usuarios seleccionar un color a través del selector de color nativo del navegador. Debido a que depende de la implementación incorporada del navegador, su apariencia varía entre navegadores y plataformas. Puede mostrarse como un simple campo de texto, un selector de color estándar de la plataforma o una interfaz de selector personalizada. Esta variación está a favor del usuario, ya que el control coincide con lo que ya conoce.

<!-- INTRO_END -->

## Usando `ColorField` {#using-colorfield}

<ParentLink parent="Field" />

`ColorField` extiende la clase `Field` compartida, que proporciona características comunes en todos los componentes de campo. El siguiente ejemplo permite al usuario elegir un color y muestra sus complementos tetrádicos.

<ComponentDemo
path='/webforj/colorfield'
files={[
  'src/main/java/com/webforj/samples/views/fields/colorfield/ColorFieldView.java',
  'src/main/frontend/css/fields/colorfield/colorFieldDemo.css',
]}
height='300px'
/>

El `ColorField` es mejor utilizado en escenarios donde la selección de color es una parte crucial de la interfaz de usuario o la interfaz de la aplicación. Aquí hay algunos escenarios donde puedes usar un `ColorField` de manera efectiva:

1. **Herramientas de Diseño Gráfico y Edición de Imágenes**: Los campos de color son esenciales en aplicaciones que implican personalización mediante la selección de colores.

2. **Personalización de Temas**: Si tu aplicación permite a los usuarios personalizar temas, usar un campo de color les permite elegir colores para diferentes elementos de la UI, como fondos, texto, botones, etc.

3. **Visualización de Datos**: Proporciona a los usuarios un campo de color para seleccionar colores para gráficos, diagramas, mapas de calor y otras representaciones visuales.

## Valor {#value}

El `ColorField` utiliza la clase [`java.awt.Color`](https://docs.oracle.com/en/java/javase/17/docs/api/java.desktop/java/awt/Color.html) para establecer y recuperar colores a través de los métodos `setValue()` y `getValue()`. Mientras que el componente del lado del cliente maneja exclusivamente colores RGB completamente opacos en notación hexadecimal, webforJ simplifica el proceso al convertir automáticamente los valores de `Color` en el formato correcto.

:::tip Análisis hexadecimal
Al usar el método `setText()` para asignar un valor, el `ColorField` intentará analizar la entrada como un color hexadecimal. Si el análisis falla, se lanzará una `IllegalArgumentException`.
:::

## Utilidades estáticas {#static-utilities}

La clase `ColorField` también proporciona los siguientes métodos de utilidad estática:

- `fromHex(String hex)`: Convierte una cadena de color en formato hex a un objeto `Color` que luego puede ser utilizado con esta clase o en otros lugares.

- `toHex(Color color)`: Convierte el valor dado en la representación hex correspondiente.

- `isValidHexColor(String hex)`: Verifica si el valor dado es un color hexadecimal válido de 7 caracteres.

## Mejores prácticas {#best-practices}

Para garantizar una experiencia óptima del usuario al utilizar el componente `ColorField`, considera las siguientes mejores prácticas:

- **Asistencia Contextual**: Proporciona asistencia contextual, como información sobre herramientas o una etiqueta, para aclarar que los usuarios pueden seleccionar un color y entender su propósito.

- **Proporcionar un Color Predeterminado**: Ten un color predeterminado que tenga sentido en el contexto de tu aplicación.

- **Ofrecer Colores Preestablecidos**: Incluye una paleta de colores comúnmente utilizados o de la marca junto al campo de color para una selección rápida.
