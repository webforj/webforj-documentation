---
sidebar_position: 35
title: Filtrado
title_meta: Filter Java table rows with a predicate
slug: filtering
description: >-
  Filtra filas de una Table de webforJ en Java: aplica un predicado al
  repositorio, por ejemplo desde un campo de búsqueda, y confirma para
  actualizar las filas visibles.
_i18n_title_hash: 9a588db8471730dbfebac65cd5467ad8
_i18n_description_hash: e3481b40f4d80a8ea9f126f9d3ff19ba
_i18n_hash: 4e0709a55b763f553eeb8ddb8a3abb32
---
El componente `Table` te permite implementar filtrado para reducir los datos mostrados en función de criterios específicos. El filtrado se puede lograr definiendo un criterio de filtrado utilizando el método `setFilter(Predicate<T> filter)` proporcionado por el `Repository` asociado con la tabla.

El siguiente ejemplo utiliza un criterio definido por el usuario desde el campo de búsqueda y el método `setBaseFilter()` para aplicar un filtro al `CollectionRepository` basado en los títulos de `MusicRecord`. Cuando se activa el método `commit()`, la tabla se actualiza con los datos filtrados.

:::note
El método `setBaseFilter()` pertenece a la clase `CollectionRepository`, no al componente `Table`.
:::
