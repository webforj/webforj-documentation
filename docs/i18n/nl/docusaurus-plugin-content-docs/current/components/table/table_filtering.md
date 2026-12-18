---
sidebar_position: 35
title: Filteren
title_meta: Filter Java table rows with a predicate
slug: filtering
description: >-
  Filter de rijen van een webforJ Table in Java: pas een predicaat toe op de
  repository, bijvoorbeeld vanuit een zoekveld, en commit om de zichtbare rijen
  te vernieuwen.
_i18n_title_hash: 9a588db8471730dbfebac65cd5467ad8
_i18n_description_hash: e3481b40f4d80a8ea9f126f9d3ff19ba
_i18n_hash: 4e0709a55b763f553eeb8ddb8a3abb32
---
De `Table`-component stelt je in staat om filtering toe te passen om weergegeven gegevens te verkleinen op basis van specifieke criteria. Filtering kan worden bereikt door een filtercriterium te definiëren met behulp van de `setFilter(Predicate<T> filter)`-methode die wordt aangeboden door de `Repository` die aan de tabel is gekoppeld.

Het volgende voorbeeld gebruikt een door de gebruiker gedefinieerd criterium uit het zoekveld en de `setBaseFilter()`-methode om een filter toe te passen op de `CollectionRepository` op basis van de titels van `MusicRecord`. Wanneer de `commit()`-methode wordt geactiveerd, wordt de tabel verfrist met de gefilterde gegevens.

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
De `setBaseFilter()`-methode behoort tot de `CollectionRepository`-klasse, niet de `Table`-component.
:::
