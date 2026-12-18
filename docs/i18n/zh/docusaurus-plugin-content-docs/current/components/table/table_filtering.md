---
sidebar_position: 35
title: 过滤
title_meta: Filter Java table rows with a predicate
slug: filtering
description: 在 Java 中筛选 webforJ Table 的行：将谓词应用于其数据仓库（例如来自搜索字段），然后调用 commit 刷新可见行。
_i18n_title_hash: 9a588db8471730dbfebac65cd5467ad8
_i18n_description_hash: e3481b40f4d80a8ea9f126f9d3ff19ba
_i18n_hash: 4e0709a55b763f553eeb8ddb8a3abb32
---
`Table` 组件允许您实现过滤，以根据特定标准缩小显示的数据。可以通过使用与表格关联的 `Repository` 提供的 `setFilter(Predicate<T> filter)` 方法来定义过滤标准来实现过滤。

以下示例使用来自搜索字段的用户定义标准和 `setBaseFilter()` 方法，将过滤器应用于基于 `MusicRecord` 标题的 `CollectionRepository`。当触发 `commit()` 方法时，表格将以过滤后的数据刷新。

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
`setBaseFilter()` 方法属于 `CollectionRepository` 类，而不是 `Table` 组件。
:::
