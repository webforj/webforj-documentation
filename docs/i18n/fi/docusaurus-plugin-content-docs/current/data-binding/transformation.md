---
sidebar_position: 4
title: Muunnos
title_meta: Convert field values in Java data binding
sidebar_class_name: new-content
description: >-
  Muunna käyttöliittymän ja mallin tietotyyppejä webforJ-sidoksissa
  toteuttamalla Transformer-rajapinta ja kytkemällä se useTransformer-kutsulla.
_i18n_title_hash: 7793401b28a8b98f7f4ccce3a07c17df
_i18n_description_hash: 0ca2ed52367787afc09f3b0043208744
_i18n_hash: a8b59648aedfd51c3fbe0345af4e6fb5
---
Tietomuunnokset muuntavat käyttöliittymäkomponenttien käyttämien tietotyyppien ja tietomallisi tietotyyppien välillä. Näin varmistetaan tietotyyppien yhteensopivuus ja oikea muotoilu, kun tietoja siirretään sovellusten käyttöliittymän ja taustajärjestelmän välillä.

:::tip
Muunninasetusta kannattaa käyttää, kun bean-ominaisuuden tietotyyppi ei vastaa käyttöliittymäkomponentin käsittelemää tietotyyppiä. Jos haluat vain muuntaa samantyyppisiä tietoja, ensisijainen tapa on määrittää [sidosten getterit ja setterit](bindings#binding-getters-and-setters).
:::

## Muunninten määrittäminen {#configuring-transformers}

Määrität tietomuunnokset suoraan sidoksissa, jolloin voit määritellä, miten tiedot muunnetaan tietojen sidonnan aikana.

Voit lisätä muuntimen sidokseen käyttämällä `BindingBuilder`-luokan `useTransformer`-metodia. Muuntimen on toteutettava `Transformer`-rajapinta, joka edellyttää menetelmien määrittämistä tiedonkulun molempiin suuntiin: mallista käyttöliittymään ja käyttöliittymästä malliin.

```java
context.bind(salaryField, "salary")
  .useTransformer(new CurrencyTransformer())
  .add();
```

Yllä olevassa esimerkissä määritetään `CurrencyTransformer` käsittelemään muunnokset mallin tietotyypin (esimerkiksi BigDecimal) ja käyttöliittymäesityksen (esimerkiksi muotoiltu merkkijono) välillä.

:::info
Kuhunkin sidokseen liittyy yksi muunnin. Jos arvon muuntaminen edellyttää useita vaiheita, nämä vaiheet kannattaa toteuttaa omassa muuntimessa.
:::

## Muuntimen toteuttaminen {#implementing-a-transformer}

Seuraavassa on esimerkki yksinkertaisesta muuntimesta, joka muuntaa `LocalDate`-mallin ja käyttöliittymän `String`-esityksen välillä:

```java
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

import com.webforj.data.transformation.TransformationException;
import com.webforj.data.transformation.transformer.Transformer;

public class DateTransformer implements Transformer<LocalDate, String> {
  private DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

  @Override
  public LocalDate transformToComponent(String modelValue) {
    try {
      return LocalDate.parse(modelValue, formatter);
    } catch (Exception e) {
      throw new TransformationException("Invalid date format");
    }
  }

  @Override
  public String transformToModel(LocalDate componentValue) {
    try {
      return componentValue.format(formatter);
    } catch (Exception e) {
      throw new TransformationException("Invalid date format");
    }
  }
}
```

Tämä muunnin käsittelee päivämääräkenttiä: se muotoilee päivämäärät käyttöliittymässä näytettäessä ja jäsentää ne takaisin malliin.

### Muunninten käyttäminen sidoksissa {#using-transformers-in-bindings}

Kun olet määrittänyt muuntimen, voit käyttää sitä useissa sovelluksesi sidoksissa. Tämä on erityisen hyödyllistä vakiomuotoisille tiedoille, joita on käsiteltävä yhdenmukaisesti sovelluksen eri osissa.

```java
BindingContext<Employee> context = new BindingContext<>(Employee.class);
context.bind(startDateField, "startDate", String.class)
  .useTransformer(new DateTransformer())
  .add();
```

:::info Bean-ominaisuuden tyypin määrittäminen

`bind`-metodissa on tärkeää määrittää bean-ominaisuuden tyyppi kolmantena parametrina, kun käyttöliittymäkomponentissa näytettävä tietotyyppi poikkeaa mallissa käytetystä tietotyypistä. Jos komponentti esimerkiksi käsittelee `startDateField`-kenttää komponentin sisällä Java-tyyppinä `LocalDate`, mutta tieto tallennetaan malliin `String`-tyyppisenä, tyypin määrittäminen nimenomaisesti muodossa `String.class` kertoo sidontamekanismille, miten komponentin ja beanin käyttämien eri tyyppien välinen data käsitellään ja muunnetaan oikein määritettyä muunninta ja validoijia käyttäen.
:::

### Muunnosten yksinkertaistaminen `Transformer.of`-metodilla {#simplifying-transforms-with-transformerof}

Tällaisten muunnosten toteutusta voi yksinkertaistaa `Transformer`-rajapinnan tarjoamalla `Transformer.of`-metodilla. Tämä metodi on syntaktista sokeria, jonka avulla voit määrittää muunnoksia käsittelevän metodin suoraan sen sijaan, että välittäisit `Transformer`-rajapinnan toteuttavan luokan.

Seuraavassa esimerkissä käsitellään matkasovelluksen valintaruutua, jolla käyttäjä voi valita lisäpalveluita, kuten autonvuokrauksen. Valintaruudun tila `boolean` on muunnettava merkkijonoesitykseksi `"yes"` tai `"no"`, jota taustajärjestelmän malli käyttää.

```java
CheckBox carRental = new CheckBox("Car Rental");
BindingContext<Trip> context = new BindingContext<>(Trip.class, true);
context.bind(carRental, "carRental", String.class)
  .useTransformer(
      Transformer.of(
        // convert component value to model value
        bool -> Boolean.TRUE.equals(bool) ? "yes" : "no",
        // convert model value to component value
        str -> str.equals("yes")
      ),

      // in case transformation fails, show the following
      // message
      "Checkbox must be checked"
  )
  .add();
```

### Muuntimen dynaamiset virheilmoitukset <DocChip chip='since' label='25.12' /> {#dynamic-transformer-error-messages}

Oletusarvoisesti muunnoksen epäonnistuessa näytettävä virheilmoitus on staattinen merkkijono. Useita kieliä tukevissa sovelluksissa voit välittää sen sijaan `Supplier<String>`-arvon, jolloin viesti haetaan aina muunnoksen epäonnistuessa:

```java {7}
context.bind(quantityField, "quantity", Integer.class)
  .useTransformer(
    Transformer.of(
      str -> Integer.parseInt(str),
      val -> String.valueOf(val)
    ),
    () -> t("validation.quantity.invalid")
  )
  .add();
```

Supplier-kutsutaan vain, kun muunnos heittää `TransformationException`-poikkeuksen. Näin viesti vastaa aina virhetilanteen aikaista kieliasetusta.

#### Kieliasetuksen huomioivat muuntimet {#locale-aware-transformers}

Jos uudelleenkäytettävän muuntimen on käytettävä nykyistä kieliasetusta sisäisesti (esimerkiksi numeroiden tai päivämäärien aluekohtaiseen muotoiluun), toteuta `LocaleAware`-rajapinta. Kun kieliasetus vaihtuu `BindingContext.setLocale()`-metodilla, konteksti välittää uuden kieliasetuksen automaattisesti tämän rajapinnan toteuttaville muuntimille.

## Sisäänrakennetut muuntimet {#included-transformers}

webforJ sisältää muuntimia yleisille komponentin arvon ja bean-ominaisuuden tyypin yhdistelmille. Ne ovat paketissa
<JavadocLink type="data" location="com/webforj/data/transformation/transformer/package-summary" code="true">com.webforj.data.transformation.transformer</JavadocLink>.

| Muunnin | Komponentin arvo | Bean-ominaisuus | Toiminta | Käytössä alkaen |
|-------------|-----------------|---------------|--------------|-------|
| `DoubleIntegerTransformer` | `Double` | `Integer` | Hylkää murto-osan ja arvot, jotka eivät mahdu `Integer`-tyypin arvoalueeseen. | 26.10 |
| `DoubleLongTransformer` | `Double` | `Long` | Hylkää murto-osan ja arvot, jotka eivät mahdu `Long`-tyypin arvoalueeseen. | 26.10 |
| `DoubleFloatTransformer` | `Double` | `Float` | Hylkää arvot, jotka eivät mahdu `Float`-tyypin arvoalueeseen. | 26.10 |
| `DoubleBigDecimalTransformer` | `Double` | `BigDecimal` | Kirjoittaa luvun numerot ilman lopun nollia. | 26.10 |
| `LocalDateTimeInstantTransformer` | `LocalDateTime` | `Instant` | Käyttää [sidontakontekstin aikavyöhykettä](#time-zone). | 26.10 |
| `LocalDateTimeZonedDateTimeTransformer` | `LocalDateTime` | `ZonedDateTime` | Käyttää [sidontakontekstin aikavyöhykettä](#time-zone). | 26.10 |
| `HoursLocalTimeTransformer` | `Double` | `LocalTime` | Lukee tunnit murto-osineen, joten `15.75` on `15:45`. | 24.10 |
| `JulianLocaleDateTransformer` | `Integer` | `LocalDate` | Lukee juliaanisen päivän numeron. | 24.10 |
| `BlankStringTransformer` | `String` | `String` | Kirjoittaa arvoksi `null`, jos teksti on tyhjä tai sisältää vain tyhjemerkkejä. | 26.10 |
| `StringDurationTransformer` | `String` | `Duration` | Lukee `Duration.parse`-muodon, kuten `PT1H30M`. | 26.10 |
| `StringUuidTransformer` | `String` | `UUID` | Lukee UUID-arvon, kuten `123e4567-e89b-12d3-a456-426614174000`. | 26.10 |

`NumberField` ja `MaskedNumberField` sisältävät `Double`-arvon, `DateTimeField` sisältää `LocalDateTime`-arvon ja tekstikentät sisältävät `String`-arvon.

### Sisäänrakennetun muuntimen käyttäminen {#using-an-included-transformer}

Välitä muunnin `useTransformer`-metodille samalla tavalla kuin oma muuntimesi:

```java
NumberField quantity = new NumberField("Quantity");

BindingContext<Order> context = new BindingContext<>(Order.class);
context.bind(quantity, "quantity", Integer.class)
  .useTransformer(new DoubleIntegerTransformer())
  .add();
```

Kun käytössä on [automaattinen sidonta](/docs/data-binding/automatic-binding), määritä muunnin [`UseTransformer`-annotaatiossa](/docs/data-binding/automatic-binding#usetransformer-annotation):

```java
@UseTransformer(DoubleIntegerTransformer.class)
NumberField quantity = new NumberField("Quantity");
```

### Tyhjät arvot ja virheilmoitukset {#empty-values-and-error-messages}

Versiossa 26.10 lisätyt muuntimet kirjoittavat tyhjästä komponentista bean-ominaisuuden arvoksi `null`, ja `null`-ominaisuus jättää komponentin tyhjäksi. Jos ominaisuudella ei välttämättä ole arvoa, käytä kääreluokkaa, kuten `Integer`-tyyppiä `int`-tyypin sijaan.

Kun arvoa ei voi muuntaa, sidonta ilmoittaa muuntimen viestin, esimerkiksi `The value must be a whole number between -2147483648 and 2147483647.`. `useTransformer`-metodille välitetty viesti tai `UseTransformer`-annotaation `message`-attribuutilla asetettu viesti korvaa sen.

:::info Suuret luvut
`Double` pystyy esittämään jokaisen kokonaisluvun täsmällisesti vain arvoon `9007199254740992` asti. Tätä suurempi luku saapuu komponentista jo pyöristettynä.
:::

### Aikavyöhyke {#time-zone}

`DateTimeField` sisältää `LocalDateTime`-arvon, johon ei sisälly aikavyöhykettä. `LocalDateTimeInstantTransformer` ja `LocalDateTimeZonedDateTimeTransformer` käyttävät `BindingContext`-kontekstin aikavyöhykettä. Konteksti käyttää palvelimen oletusaikavyöhykettä, kunnes kutsut `setZone`-metodia.

```java
DateTimeField startsAt = new DateTimeField("Starts at");

BindingContext<Meeting> context = new BindingContext<>(Meeting.class);
context.setZone(ZoneId.of("Europe/Berlin"));
context.bind(startsAt, "startsAt", Instant.class)
  .useTransformer(new LocalDateTimeInstantTransformer())
  .add();
```

Tässä kontekstissa kenttään syötetty 9. marraskuuta 2026 klo 14.30 tallentuu instant-arvona `2026-11-09T13:30:00Z`, ja kyseisen instant-arvon lukeminen näyttää jälleen ajan 14.30.
