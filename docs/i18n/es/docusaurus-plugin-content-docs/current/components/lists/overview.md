---
sidebar_position: 20
title: Listas
title_meta: 'Java select lists: ChoiceBox, ComboBox, ListBox'
hide_giscus_comments: true
description: >-
  Gestiona las funciones de listas compartidas de ChoiceBox, ComboBox y ListBox,
  incluidos los objetos ListItem y las API para agregar, eliminar y seleccionar
  elementos.
_i18n_title_hash: 691d1860ec58dd973e803e209697d065
_i18n_description_hash: a401d26e16368b8848c0f4541af5b7ed
_i18n_hash: 79a006a2c6a0435414d931e5bfb161bd
---
<JavadocLink type="foundation" location="com/webforj/component/list/DwcList"/>

:::info
Esta sección describe características comunes de todos los componentes de lista y no es una clase que se pueda instanciar o utilizar directamente.
:::

Hay tres tipos de listas disponibles para usarse dentro de tus aplicaciones: [`ListBox`](listbox), [`ChoiceBox`](choicebox) y [`ComboBox`](combobox). Estos componentes muestran una lista de elementos clave-valor y proporcionan métodos para agregar, eliminar, seleccionar y gestionar los elementos dentro de la lista.

Esta página describe las características compartidas y el comportamiento de todos los componentes de lista, mientras que los detalles específicos de cada uno se cubren en sus respectivas páginas.

## Usando `ListItem` {#using-listitem}

Los componentes de lista se componen de objetos <JavadocLink type="foundation" location="com/webforj/component/list/ListItem"  code="true">ListItem</JavadocLink>, que representan elementos individuales dentro de una lista. Cada <JavadocLink type="foundation" location="com/webforj/component/list/ListItem"  code="true">ListItem</JavadocLink> está asociado con una clave y un texto de visualización únicos. Las características importantes de la clase <JavadocLink type="foundation" location="com/webforj/component/list/ListItem"  code="true">ListItem</JavadocLink> incluyen:

- Un <JavadocLink type="foundation" location="com/webforj/component/list/ListItem"  code="true">ListItem</JavadocLink> encapsula una clave única `Object` y un texto `String` que se mostrará dentro del componente de lista.
- Puedes construir un <JavadocLink type="foundation" location="com/webforj/component/list/ListItem"  code="true">ListItem</JavadocLink> proporcionando una clave y un texto, o especificando solo el texto, que también se utiliza como clave.

Las claves deben ser únicas dentro de una lista. Agregar un segundo elemento solo con texto que tenga el mismo texto lanzará una `IllegalArgumentException`. Para mostrar etiquetas duplicadas, proporciona claves distintas para esos elementos.

## Gestionando objetos `ListItem` con la API {#managing-listitem-objects-with-the-api}

Los diversos componentes de lista ofrecen varios métodos para gestionar la lista de elementos y mantener un estado coherente entre la lista y el cliente. Al utilizar estos métodos, puedes gestionar eficazmente los elementos dentro de la lista. La API te permite interactuar y manipular la lista para satisfacer los requisitos de tu aplicación.

### Agregando elementos {#adding-items}

- **Agregando un elemento**:

   - Para agregar un `ListItem` a la lista, puedes utilizar el <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#add(com.webforj.component.list.ListItem)' code="true">add(ListItem item)</JavadocLink> método.
   - También puedes agregar un nuevo `ListItem` especificando la clave y el texto usando el <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#add(java.lang.Object,java.lang.String)' code="true">add(Object key, String text)</JavadocLink> o el <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#add(java.lang.String)' code="true">add(String text)</JavadocLink> método.

- **Insertando un elemento en un índice específico:**

   - Para insertar un elemento en un índice específico, utiliza el <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#insert(int,com.webforj.component.list.ListItem)' code="true">insert(int index, ListItem item)</JavadocLink> método.
   - Puedes insertar un elemento con clave y texto usando el <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#insert(int,java.lang.Object,java.lang.String)' code="true">insert(int index, Object key, String text)</JavadocLink> o el <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#insert(int,java.lang.String)' code="true">insert(int index, String text)</JavadocLink> método.

- **Insertando múltiples elementos:**

   - Puedes insertar múltiples elementos en un índice especificado utilizando el <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#insert(int,java.util.List)' code="true">insert(int index, List< ListItem > items)</JavadocLink> método.

:::tip
Para optimizar el rendimiento, en lugar de activar un mensaje del servidor al cliente cada vez que utilizas el método `add()`, es más eficiente crear primero una lista de objetos <JavadocLink type="foundation" location="com/webforj/component/list/ListItem"  code="true">ListItem</JavadocLink>. Una vez que tengas esta lista, podrás agregar todos a la vez utilizando el método `insert(int index, List<ListItem> items)`. Este enfoque reduce la comunicación entre el servidor y el cliente, mejorando la eficiencia general. Para pautas detalladas sobre esto y otras mejores prácticas en la arquitectura webforJ, consulta [Interacción Cliente/Servidor](/docs/architecture/client-server).
:::

### Eliminando elementos {#removing-items}

- **Eliminando un elemento:**

   - Para eliminar un elemento de la lista, utiliza el <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#remove(int)' code="true">remove(int index)</JavadocLink> o el <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#remove(java.lang.Object)' code="true">remove(Object key)</JavadocLink> método.

- **Eliminando todos los elementos:**
   - Puedes eliminar todos los elementos de la lista utilizando <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#removeAll()' code="true">removeAll()</JavadocLink>.

### Seleccionando elementos {#selecting-items}

Todos los tipos de listas implementan la interfaz `SelectableList`. Esta interfaz permite múltiples formas de seleccionar el actual `ListItem`.

#### Con un `ListItem` dado {#with-a-given-listitem}

<JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#select(com.webforj.component.list.ListItem)' code="true">select(ListItem item)</JavadocLink> toma un `ListItem` como parámetro para seleccionar.

```java {4}
ListBox demoList = new ListBox();
ListItem demoItem = new ListItem("demo","Elemento de demostración");
demoList.add(demoItem);
demoList.select(demoItem);
```

#### Con una clave dada de un `ListItem` {#with-a-given-key-of-a-listitem}

<JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#selectKey(java.lang.Object)' code="true">selectKey(Object key)</JavadocLink> toma una clave de un `ListItem` como parámetro para seleccionar.

```java {3}
ListBox demoList = new ListBox();
demoList.add("demo","Elemento de demostración");
demoList.selectKey("demo");
```

#### Con un índice dado de un `ListItem` {#with-a-given-index-of-a-listitem}

<JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#selectIndex(int)' code="true">selectIndex(int index)</JavadocLink> toma un índice de un `ListItem` como parámetro para seleccionar.

```java {3}
ListBox demoList = new ListBox();
demoList.add("demo","Elemento de demostración");
demoList.selectIndex(0);
```

### Otras operaciones de lista {#other-list-operations}

- **Accediendo y actualizando elementos:**

   - Para acceder a elementos por clave o índice, utiliza <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#getByKey(java.lang.Object)' code="true">getByKey(Object key)</JavadocLink> o <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#getByIndex(int)' code="true">getByIndex(int index)</JavadocLink>.
   - Puedes actualizar el texto de un elemento utilizando el <JavadocLink type="foundation" location="com/webforj/component/list/ListItem" suffix='#setText(java.lang.String)' code="true">setText(String text)</JavadocLink> método dentro de la clase <JavadocLink type="foundation" location="com/webforj/component/list/ListItem"  code="true">ListItem</JavadocLink>.

- **Recuperando información sobre la lista:**
   - Puedes obtener el tamaño de la lista utilizando el <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#size()' code="true">size()</JavadocLink> método.
   - Para comprobar si la lista está vacía, utiliza el <JavadocLink type="foundation" location="com/webforj/component/list/DwcList" suffix='#isEmpty()' code="true">isEmpty()</JavadocLink> método.

### Iterando sobre listas {#iterating-over-lists}

Todos los componentes de lista implementan la interfaz [`Iterable`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Iterable.html) de Java. Usa `forEach()` o un bucle `for` para acceder o modificar cada `ListItem`.

El fragmento de código a continuación demuestra dos formas sencillas de iterar a través de una lista:

```java
list.forEach(item -> {
   item.setText("Modificado: " + item.getText());
});

for (ListItem item : list) {
   item.setText("Modificado2: " + item.getText());
}
```

## Buscando <DocChip chip='since' label='26.02' /> {#searching}

Todos los componentes de lista tienen un campo de búsqueda integrado que filtra los elementos por su texto. El campo está desactivado por defecto. Usa `getSearch()` para alcanzar la configuración de búsqueda, luego `setFieldVisible(true)` para mostrar el campo en la parte superior de la lista del componente.

```java
ComboBox comboBox = new ComboBox("Fruta");
comboBox.insert("Manzana", "Banana", "Cereza", "Albaricoque", "Piña");

comboBox.getSearch()
  .setFieldVisible(true)
  .setPlaceholder("Buscar frutas")
  .setEmptyMessage("No se encontraron frutas");
```

<ComponentDemo
path='/webforj/listsearch'
files={['src/main/java/com/webforj/samples/views/lists/listbox/ListSearchView.java']}
height='450px'
/>

Filtrar solo oculta los elementos que no coinciden. Los índices de los elementos y la selección actual no se ven afectados, por lo que `getSelectedIndex()` sigue refiriéndose a la lista completa en lugar de a los elementos actualmente visibles.

El campo de búsqueda puede ocultarse nuevamente con `setFieldVisible(false)`.

### Configurando el campo {#configuring-the-field}

- `setPlaceholder()` establece el texto del marcador de posición del campo de búsqueda. El valor predeterminado es `Buscar`.

-  `setEmptyMessage()` establece el mensaje que se muestra cuando una búsqueda no devuelve resultados. El valor predeterminado es `No hay datos que mostrar`.

Cada configuración tiene un getter correspondiente: `isFieldVisible()`, `getPlaceholder()`, `getEmptyMessage()`, y `getTerm()`.

### Filtrando desde el código {#filtering-from-code}

`setTerm()` establece el término de búsqueda y filtra la lista. Funciona independientemente de si el campo es visible o no, por lo que una lista se puede filtrar sin mostrar ninguna interfaz de búsqueda.

```java
listBox.getSearch().setTerm("manzana");
```

:::warning `getTerm()` y el campo de búsqueda
Escribir en el campo de búsqueda no devuelve el término a la configuración. `getTerm()` devuelve el último valor pasado a `setTerm()`, no lo que el usuario ha escrito.
:::

## Propiedades compartidas de la lista {#shared-list-properties}

### Etiqueta {#label}

Todos los componentes de lista pueden ser asignados una etiqueta, que es un texto descriptivo o título asociado con el componente. Las etiquetas proporcionan una breve explicación o indicación para ayudar a los usuarios a entender el propósito o la selección esperada para esa lista en particular. Además de su importancia para la usabilidad, las etiquetas de lista también desempeñan un papel crucial en la accesibilidad, permitiendo que los lectores de pantalla y las tecnologías asistivas proporcionen información precisa y faciliten la navegación por teclado.

### Texto de ayuda {#helper-text}

Cada componente de lista puede mostrar texto de ayuda debajo de la lista utilizando el método `setHelperText()`. Este texto de ayuda ofrece contexto o explicaciones adicionales sobre las opciones disponibles, asegurando que los usuarios tengan la información necesaria para hacer selecciones informadas.

### Alineación horizontal {#horizontal-alignment}

Todos los componentes de lista implementan la interfaz <JavadocLink type="foundation" location="com/webforj/concern/HasHorizontalAlignment" code='true'>HasHorizontalAlignment</JavadocLink>, lo que te brinda control sobre cómo se alinean el texto y el contenido dentro del componente.

Utiliza el método `setHorizontalAlignment()` con el enum `HasHorizontalAlignment.Alignment` para establecer la alineación:

- `Alignment.LEFT` (predeterminado)
- `Alignment.MIDDLE`
- `Alignment.RIGHT`

```java
ListBox listBox = new ListBox();
listBox.setHorizontalAlignment(Alignment.LEFT);
```

Para obtener la alineación actual:
```java
Alignment alignment = listBox.getHorizontalAlignment();
```

### Expanses {#expanses}

Todos los componentes de lista en webforJ también implementan la interfaz <JavadocLink type="foundation" location="com/webforj/concern/HasExpanse" code='true'>HasExpanse</JavadocLink>, lo que te permite ajustar el tamaño general y el peso visual del componente. Esto es útil para adaptar el componente a varios contextos de UI, como formularios, diálogos, barras laterales, etc.

Utiliza el método `setExpanse()` para establecer el nivel de expanse. Las opciones incluyen:

- `Expanse.NONE`
- `Expanse.XSMALL`
- `Expanse.SMALL`
- `Expanse.MEDIUM` (predeterminado)
- `Expanse.LARGE`
- `Expanse.XLARGE`

```java
ListBox listBox = new ListBox();
listBox.setExpanse(Expanse.LARGE);
```

Puedes recuperar la configuración actual utilizando:
```java
Expanse current = listBox.getExpanse();
```

## Temas {#topics}

<DocCardList className="topics-section" />
