---
sidebar_position: 35
title: Filterung
title_meta: Filter Java table rows with a predicate
slug: filtering
description: >-
  Filtern Sie die Zeilen einer webforJ Table in Java: Wenden Sie ein Prädikat
  auf das Repository an, etwa aus einem Suchfeld, und übernehmen Sie es, um die
  sichtbaren Zeilen zu aktualisieren.
_i18n_title_hash: 9a588db8471730dbfebac65cd5467ad8
_i18n_description_hash: e3481b40f4d80a8ea9f126f9d3ff19ba
_i18n_hash: 4e0709a55b763f553eeb8ddb8a3abb32
---
Die `Table`-Komponente ermöglicht es Ihnen, Filterungen zu implementieren, um die angezeigten Daten basierend auf spezifischen Kriterien zu verfeinern. Filterung kann erreicht werden, indem ein Filterkriterium mit der Methode `setFilter(Predicate<T> filter)` definiert wird, die von dem mit der Tabelle verbundenen `Repository` bereitgestellt wird.

Im folgenden Beispiel wird ein benutzerdefiniertes Kriterium aus dem Suchfeld und die Methode `setBaseFilter()` verwendet, um einen Filter auf das `CollectionRepository` basierend auf den Titeln von `MusicRecord` anzuwenden. Wenn die Methode `commit()` ausgelöst wird, aktualisiert sich die Tabelle mit den gefilterten Daten.

<!-- vale off -->
<ComponentDemo
path='/webforj/tablefiltering'
files={[
  'src/main/java/com/webforj/samples/views/table/TableFilteringView.java',
  'src/main/java/com/webforj/samples/views/table/MusicRecord.java',
  'src/main/java/com/webforj/samples/views/table/Service.java',
]}
height='600px'
/>
<!-- vale on -->

:::note
Die Methode `setBaseFilter()` gehört zur Klasse `CollectionRepository`, nicht zur `Table`-Komponente.
:::(note)
