---
title: Spring Data JPA
title_meta: Show Spring Data JPA entities in a web table
sidebar_position: 20
description: >-
  Adaptez les dépôts Spring Data JPA aux composants Table et Repository de
  webforJ avec SpringDataRepository, la pagination, le tri et les
  Specifications.
_i18n_title_hash: 810bf4be9fd3907b3e5cff790716a958
_i18n_description_hash: 7f0f559ffd7aba1cfabc95bf06ef6def
_i18n_hash: 04bda665f576fabc5db3284e9ec201e9
---
Spring Data JPA est la norme de facto pour l'accès aux données dans les applications Spring, fournissant des abstractions de dépôt, des méthodes de requête et des spécifications pour des requêtes complexes. L'adaptateur `SpringDataRepository` de webforJ fait le pont entre les dépôts Spring Data et les composants UI de webforJ, vous permettant de lier directement des entités JPA aux composants UI, d'implémenter un filtrage dynamique avec des spécifications JPA et de gérer la pagination.

L'adaptateur détecte les interfaces Spring Data que votre dépôt implémente - que ce soit `CrudRepository`, `PagingAndSortingRepository` ou `JpaSpecificationExecutor` - et fournit automatiquement les fonctionnalités correspondantes dans votre UI. Cela signifie que vos dépôts Spring Data existants fonctionnent avec les composants webforJ sans modification, tout en maintenant la sécurité des types et en utilisant votre modèle de domaine existant.

:::tip[En savoir plus sur Spring Data JPA]
Pour une compréhension complète des fonctionnalités et des méthodes de requête de Spring Data JPA, consultez la [documentation de Spring Data JPA](https://docs.spring.io/spring-data/jpa/reference/).
:::

## Utilisation de SpringDataRepository {#using-springdatarepository}

La classe `SpringDataRepository` relie les dépôts Spring Data JPA à l'interface Repository de webforJ, les rendant compatibles avec des composants UI comme [`Table`](../../components/table/overview) tout en conservant toutes les fonctionnalités de Spring Data.

```java
// Votre dépôt Spring Data
@Autowired
private PersonRepository personRepository;

// Enveloppez-le avec SpringDataRepository
SpringDataRepository<Person, Long> adapter = new SpringDataRepository<>(personRepository);

// Utilisez avec la Table webforJ
Table<Person> table = new Table<>();
table.setRepository(adapter);
```

### Détection des interfaces {#interface-detection}

Les dépôts Spring Data utilisent l'héritage d'interface pour ajouter des capacités. Vous commencez par des opérations CRUD de base et ajoutez des interfaces pour des fonctionnalités comme la pagination ou les spécifications :

```java
// CRUD de base uniquement
public interface CustomerRepository extends CrudRepository<Customer, Long> {}

// CRUD + Pagination + Tri
public interface CustomerRepository extends PagingAndSortingRepository<Customer, Long> {}

// Dépôt entièrement fonctionnel
public interface CustomerRepository extends JpaRepository<Customer, Long>, JpaSpecificationExecutor<Customer> {}
```

`SpringDataRepository` examine les interfaces que votre dépôt implémente et adapte son comportement en conséquence. Si votre dépôt prend en charge la pagination, l'adaptateur permet les requêtes paginées. S'il implémente `JpaSpecificationExecutor`, vous pouvez utiliser un filtrage dynamique avec des spécifications.

### Capacités du dépôt {#repository-capabilities}

Chaque interface Spring Data ajoute des capacités spécifiques que `SpringDataRepository` peut utiliser :

- **CrudRepository** - Opérations de base : `save`, `delete`, `findById`, `findAll`
- **PagingAndSortingRepository** - Ajoute des requêtes paginées et du tri
- **JpaRepository** - Combine CRUD et pagination/tri avec des opérations par lots
- **JpaSpecificationExecutor** - Requêtes dynamiques utilisant des spécifications JPA

### Création d'un dépôt Spring Data {#creating-a-spring-data-repository}

Pour une compatibilité maximale avec les composants webforJ, créez des dépôts qui implémentent à la fois `JpaRepository` et `JpaSpecificationExecutor` :

```java title="PersonRepository.java"
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

@Repository
public interface PersonRepository
  extends JpaRepository<Person, Long>,
      JpaSpecificationExecutor<Person> {
  // Les méthodes de requête personnalisées peuvent être ajoutées ici
}
```

Cette combinaison fournit :

- Opérations de recherche par ID
- Pagination avec performance optimale
- Capacités de tri
- Filtrage par spécification de l'API de persistance Java
- Opérations de comptage avec et sans filtres

## Travailler avec `Table` {#working-with-table}

L'exemple suivant utilise un `PersonRepository` qui étend `JpaRepository` et `JpaSpecificationExecutor`. Cette combinaison permet le tri via les en-têtes de colonnes et le filtrage dynamique avec des spécifications.

```java title="TableView.java"
@Route
public class TableView extends Composite<Div> {
  private SpringDataRepository<Person, Long> repository;
  private Table<Person> table = new Table<>();

  public TableView(PersonRepository personRepository) {
    // Enveloppez le dépôt Spring Data pour webforJ
    repository = new SpringDataRepository<>(personRepository);

    // Connectez-vous à la table
    table.setRepository(repository);

    // Définir les colonnes
    table.addColumn("name", Person::getFullName)
          .setPropertyName("firstName"); // Trier par la propriété JPA réelle
    table.addColumn("email", Person::getEmail);
    table.addColumn("age", person ->
          person.getAge() != null ? person.getAge().toString() : "");
    table.addColumn("city", Person::getCity);
    table.addColumn("profession", Person::getProfession);

    // Activer le tri
    table.getColumns().forEach(column -> column.setSortable(true));
  }
}
```

La méthode `setPropertyName()` est importante pour le tri - elle indique à l'adaptateur quelle propriété JPA utiliser dans la clause `ORDER BY` lors du tri par cette colonne. Sans cela, le tri ne fonctionnera pas pour les propriétés calculées comme `getFullName()`.

## Filtrage avec des spécifications JPA {#filtering-with-jpa-specifications}

`SpringDataRepository` utilise des spécifications JPA pour des requêtes dynamiques et elles sont appliquées aux opérations `findBy` et `count` du dépôt.

:::tip[En savoir plus sur le filtrage]
Pour comprendre comment le filtrage fonctionne avec les dépôts webforJ, y compris les filtres de base et la composition des filtres, consultez la [documentation du dépôt](../../advanced/repository/overview).
:::

```java
// Filtrer par ville
Specification<Person> cityFilter = (root, query, cb) ->
  cb.equal(root.get("city"), "New York");
repository.setFilter(cityFilter);

// Conditions multiples
Specification<Person> complexFilter = (root, query, cb) ->
  cb.and(
    cb.equal(root.get("profession"), "Engineer"),
    cb.greaterThanOrEqualTo(root.get("age"), 25)
  );
repository.setFilter(complexFilter);

// Effacer le filtre
repository.setFilter(null);
```
