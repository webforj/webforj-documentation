---
sidebar_position: 1
title: Sécurité de l'application
title_meta: 'Java web application security: what to protect'
hide_table_of_contents: true
hide_giscus_comments: true
description: >-
  Comment le modèle piloté par le serveur de webforJ protège votre application,
  les menaces dont vous restez responsable et comment sécuriser un déploiement.
_i18n_title_hash: 2993e06f9e34b9da0ed41173d7d56a4a
_i18n_description_hash: 4dfd7c6db5603bf452b8b8617acd834f
_i18n_hash: f23f925b237729d4160089bb260cf329
---
<Head>
  <style>{`
  .container {
    max-width: 65em !important;
  }
  `}</style>
</Head>

Exécuter votre application en Java sur le serveur (voir [Client et serveur](/docs/architecture/client-server)) comprend toute une classe d'attaques web avant même d'écrire une ligne de code. Cela ne supprime cependant pas vos responsabilités. Ces pages expliquent où se situe la limite, ce que webforJ gère pour vous, où vous restez en charge et comment maintenir un déploiement en production sécurisé.

Pour contrôler qui peut atteindre chaque vue, consultez le reste de la section [Sécurité](/docs/security/overview) sur l'authentification et l'autorisation au niveau des routes.

## Topics {#topics}

<DocCardList className="topics-section" />
