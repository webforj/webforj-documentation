---
title: Toast
title_meta: Java toast notifications with actions and stacking
sidebar_position: 140
description: >-
  Muestra notificaciones temporales con el componente Toast y configura la
  duración, el tema y la posición mediante Toast.show o open.
_i18n_title_hash: 5109e5186f58eddfd59aab2a43505faf
_i18n_description_hash: 9d9e6834c4851439947bd51b14cc7ff7
_i18n_hash: 3cec744fd7d9d3a5070abe11525a3b65
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-toast" />
<DocChip chip='since' label='24.10' />
<JavadocLink type="toast" location="com/webforj/component/toast/Toast" top='true'/>

Un `Toast` es una notificación pequeña y temporal que aparece para informar a los usuarios sobre una acción o un evento. Los `Toast` muestran mensajes como confirmaciones de éxito, advertencias o errores sin interrumpir el flujo de trabajo actual y desaparecen automáticamente después de un tiempo determinado.

<!-- INTRO_END -->

El método `Toast.show()` crea un `Toast`, lo agrega al `Frame` y lo muestra en una sola línea de código. Pasa parámetros a `show()` para configurar el `Toast` que aparece:

```java
Toast.show("Operation completed successfully!", Theme.SUCCESS);
```

Si quieres tener un control más preciso sobre el componente, también puedes crear un `Toast` con un constructor estándar y usar el método `open()` para mostrarlo.

```java
Toast toast = new Toast("Operation completed successfully!", 3000, Theme.SUCCESS, Placement.TOP);
toast.open();
```

:::tip Limpieza automática
Un `Toast` mostrado con `Toast.show()` se destruye automáticamente cuando se cierra. En cambio, un `Toast` creado con un constructor no se destruye automáticamente, así que llama a `close()` cuando ya no lo necesites.
:::

<ComponentDemo
path='/webforj/toast'
files={[
  'src/main/java/com/webforj/samples/views/toast/ToastView.java',
  'src/main/frontend/css/toast/toastTheme.css',
]}
height='200px'
/>

:::info Comportamiento predeterminado
A diferencia de otros componentes, no es necesario agregar explícitamente un `Toast` a un contenedor como un `Frame`. Cuando llamas al método `open()`, el `Toast` se adjunta automáticamente al primer `Frame` de la aplicación.
:::

Los `Toast` son versátiles y ofrecen notificaciones discretas para proporcionar información en tiempo real. Por ejemplo:

- **Información en tiempo real** sobre acciones como enviar formularios, guardar datos o errores.
- **Temas personalizables** para diferenciar entre mensajes de éxito, error, advertencia o información.
- **Opciones de ubicación flexibles** para mostrar notificaciones en distintas áreas de la pantalla sin interrumpir el flujo de trabajo del usuario.

## Duración {#duration}

Puedes configurar las notificaciones `Toast` para que desaparezcan después de un tiempo determinado o permanezcan en pantalla hasta que se descarten, según tus necesidades. Puedes personalizar la duración con el método `setDuration()` o simplemente pasar un parámetro de duración al constructor o al método `show()`.

:::info Duración predeterminada
De forma predeterminada, un `Toast` se cierra automáticamente después de 5000 milisegundos.
:::

```java
Toast toast = new Toast("Sample Notification");
toast.setDuration(10000);
toast.open();
```

### Toast persistentes {#persistent-toasts}

Puedes crear un `Toast` persistente estableciendo una duración negativa. Las notificaciones `Toast` persistentes no se cierran automáticamente, lo que puede resultar útil para alertas críticas o en situaciones que requieren la interacción o confirmación del usuario.

:::caution
Ten cuidado con las notificaciones `Toast` persistentes y asegúrate de ofrecer al usuario una forma de descartarlas. Usa el método `close()` para ocultar el `Toast` cuando el usuario lo haya confirmado o haya completado la interacción requerida.
:::

```java
Toast toast = new Toast("Operation completed successfully!", -1, Theme.SUCCESS, Placement.TOP);
toast.open();
```

## Ubicación {#placement}

Con el componente `Toast` de webforJ, puedes elegir dónde aparece la notificación en la pantalla según el diseño y los requisitos de usabilidad de tu aplicación. De forma predeterminada, las notificaciones `Toast` aparecen en el centro de la parte inferior de la pantalla.

Puedes establecer la `placement` de una notificación `Toast` con el método `setPlacement`, usando la enumeración `Toast.Placement` con uno de los siguientes valores:

- **BOTTOM**: coloca la notificación en el centro de la parte inferior de la pantalla.
- **BOTTOM_LEFT**: coloca la notificación en la esquina inferior izquierda de la pantalla.
- **BOTTOM_RIGHT**: coloca la notificación en la esquina inferior derecha de la pantalla.
- **CENTER**: coloca la notificación en el centro de la pantalla.
- **TOP**: coloca la notificación en el centro de la parte superior de la pantalla.
- **TOP_LEFT**: coloca la notificación en la esquina superior izquierda de la pantalla.
- **TOP_RIGHT**: coloca la notificación en la esquina superior derecha de la pantalla.

Estas opciones te permiten controlar la ubicación de la notificación `Toast` según el diseño y las necesidades de usabilidad de tu aplicación.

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

Al personalizar la ubicación de las notificaciones `Toast`, puedes asegurarte de que los usuarios reciban información de forma adecuada para cada aplicación, diseño de pantalla y contexto.

## Apilamiento {#stacking}

El componente `Toast` puede mostrar varias notificaciones a la vez y apilarlas verticalmente según su ubicación. Las notificaciones más recientes aparecen más cerca del borde de ubicación y desplazan las anteriores. De este modo, los usuarios no se pierden información importante, incluso cuando hay mucha actividad.

## Acciones e interactividad {#actions-and-interactivity}

Aunque las notificaciones `Toast` no requieren la interacción del usuario de forma predeterminada, webforJ permite agregar botones u otros elementos interactivos para que sean más útiles que una simple notificación.

<ComponentDemo
path='/webforj/toastcookies'
files={['src/main/java/com/webforj/samples/views/toast/ToastCookiesView.java']}
height='350px'
/>

Al agregar este tipo de interactividad, puedes permitir que los usuarios gestionen tareas y realicen acciones sin salir de la pantalla actual, convirtiendo una notificación `Toast` en un valioso canal de interacción y participación.

## Estilos {#styling}

Puedes aplicar temas a las notificaciones `Toast` igual que a otros componentes de webforJ. Así, proporcionas a los usuarios un contexto útil sobre el tipo de información que se muestra y mantienes un estilo coherente en toda la aplicación. Puedes establecer el tema al crear el Toast o usar el método `setTheme()`.

```java
Toast toast = new Toast("Sample Notification", Theme.INFO);
```

```java
Toast toast = new Toast("Sample Notification");
toast.setTheme(Theme.INFO);
```

### Temas personalizados {#custom-themes}

Además de usar los temas integrados, puedes crear tus propios temas personalizados para las notificaciones `Toast`. Esto permite ofrecer una experiencia de usuario más personalizada y acorde con tu marca, con control total sobre el estilo general del `Toast`.

Para agregar un tema personalizado a un `Toast`, puedes definir variables CSS personalizadas que modifiquen la apariencia del componente. El siguiente ejemplo muestra cómo crear un `Toast` con un tema personalizado usando webforJ.

:::info Cómo seleccionar `Toast`
Como el `Toast` no ocupa una posición específica en el DOM, puedes seleccionarlo mediante variables CSS. Estas variables facilitan la aplicación de estilos personalizados coherentes a todas las notificaciones Toast.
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
