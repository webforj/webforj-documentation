---
sidebar_position: 35
title: Filtering
title_meta: "Filter Java table rows with a predicate"
slug: filtering
description: "Filter the rows of a webforJ Table in Java: apply a predicate to its repository, for example from a search field, and commit to refresh the visible rows."
---

The `Table` component allows you to implement filtering to narrow down displayed data based on specific criteria. Filtering can be achieved by defining a filtering criteria using the `setFilter(Predicate<T> filter)` method provided by the `Repository` associated with the table

The following example uses a user-defined criteria from the search field and the `setBaseFilter()` method to apply a filter to the `CollectionRepository` based on the titles of `MusicRecord`. When the `commit()` method is triggered, the table refreshes with the filtered data.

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
The `setBaseFilter()` method belongs to the `CollectionRepository` class, not the `Table` component.
:::