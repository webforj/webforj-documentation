---
title: Button
title_meta: 'Java button with icons, themes and click events'
sidebar_position: 15
description: >-
  Käynnistä napsautustoimintoja webforJ:ssä Button-komponentilla ja tutustu
  teemoihin, kokoluokkiin, etuliite- ja jälkiliitekuvakkeisiin sekä käytöstä
  poistettuun tilaan.
_i18n_title_hash: 87b7760f14fbff78d8819291f36ab9a0
_i18n_description_hash: c583543628d123061cd0f7d65f964bea
_i18n_hash: a4311bdb0cb2be768804e79cc05fd539
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-button" />
<DocChip chip='since' label='23.02' />
<JavadocLink type="foundation" location="com/webforj/component/button/Button" top='true'/>

`Button` on napsautettava elementti, joka käynnistää toiminnon, kun sitä painetaan. Se voi näyttää tekstiä, kuvakkeita tai molempia. Painikkeissa on useita visuaalisia teemoja ja kokoja, ja ne voidaan poistaa käytöstä vuorovaikutuksen estämiseksi pitkäkestoisten toimintojen aikana tai silloin, kun tietyt ehdot eivät täyty.

<!-- INTRO_END -->

## Käyttötarkoitukset {#usages}

`Button`-luokka on monipuolinen komponentti, jota käytetään yleisesti monenlaisissa tilanteissa, joissa käyttäjän vuorovaikutus tai toiminto halutaan käynnistää. Seuraavassa on tyypillisiä tilanteita, joissa sovelluksessasi voidaan tarvita painiketta:

1. **Lomakkeen lähettäminen**: Painikkeita käytetään usein lomaketietojen lähettämiseen. Esimerkiksi sovelluksessa voit käyttää:

  > - Lähetä-painiketta tietojen lähettämiseen palvelimelle
  > - Tyhjennä-painiketta lomakkeessa jo olevien tietojen poistamiseen


2. **Käyttäjän toiminnot**: Painikkeiden avulla käyttäjät voivat suorittaa sovelluksessa tiettyjä toimintoja. Voit esimerkiksi lisätä painikkeen, jonka nimi on:

  > - Poista, jolla aloitetaan valitun kohteen poistaminen
  > - Tallenna, jolla tallennetaan asiakirjaan tai sivulle tehdyt muutokset.

3. **Vahvistusikkunat**: Painikkeita lisätään usein eri tarkoituksiin rakennettuihin [`Dialog`](../components/dialog)-komponentteihin. Niiden avulla käyttäjä voi vahvistaa tai peruuttaa toiminnon tai käyttää muita käytössä olevaan [`Dialog`](../components/dialog)-komponenttiin sisältyviä toimintoja.

4. **Vuorovaikutuksen käynnistäminen**: Painikkeet voivat käynnistää sovelluksen vuorovaikutuksia tai tapahtumia. Painiketta napsauttamalla käyttäjät voivat käynnistää monimutkaisia toimintoja, animaatioita, sisällön päivityksiä tai näkymän päivityksiä.

5. **Navigointi**: Painikkeita voidaan käyttää navigointiin esimerkiksi siirryttäessä sovelluksen eri osioiden tai sivujen välillä. Navigointipainikkeita voivat olla esimerkiksi:

  > - Seuraava – vie käyttäjän sovelluksen tai sivun seuraavalle sivulle tai osioon.
  > - Edellinen – palauttaa käyttäjän sovelluksen tai osion edelliselle sivulle.
  > - Takaisin – palauttaa käyttäjän sovelluksen tai sivun ensimmäiseen osaan.

Seuraavassa esimerkissä näytetään lomakkeen lähettämiseen ja syötteen tyhjentämiseen käytettäviä painikkeita:

<ComponentDemo
path='/webforj/button'
files={['src/main/java/com/webforj/samples/views/button/ButtonView.java']}
height='300px'
/>

## Kuvakkeiden lisääminen painikkeisiin <DocChip chip='since' label='24.11' /> {#adding-icons-to-buttons-docchip-chipsince-label2411-}

Kuvakkeen lisääminen painikkeeseen voi parantaa sovelluksesi ulkoasua huomattavasti ja auttaa käyttäjiä tunnistamaan näytöllä olevat toimintokohteet nopeasti. [`Icon`](./icon.md)-komponentissa on laaja valikoima kuvakkeita.

`setPrefixComponent()`- ja `setSuffixComponent()`-metodien avulla voit määrittää, näytetäänkö `Icon` ennen painikkeen tekstiä vai sen jälkeen. Vaihtoehtoisesti `setIcon()`-metodilla voidaan lisätä `Icon` tekstin jälkeen mutta ennen painikkeen `suffix`-paikkaa.

<!-- Add this back in once Icon has been merged -->
<!-- Refer to the [Icon component](../components/icon) page for more information on configuring and customizing icons. -->

:::tip
Oletusarvoisesti `Icon` perii painikkeen teeman ja koon.
:::

Alla on esimerkkejä painikkeista, joissa on tekstiä vasemmalla tai oikealla, sekä painikkeesta, jossa on vain kuvake:

<ComponentDemo
path='/webforj/buttonicon'
files={['src/main/java/com/webforj/samples/views/button/ButtonIconView.java']}
height='200px'
/>

### Nimet {#names}

`Button`-komponentissa käytetään nimeämistä saavutettavuutta varten. Jos nimeä ei ole asetettu erikseen, käytetään `Button`-komponentin otsikkoa. Joillakin kuvakkeilla ei kuitenkaan ole otsikkoa, vaan ne sisältävät ainoastaan muita kuin tekstimuotoisia elementtejä, kuten kuvakkeita. Tällöin `setName()`-metodin käyttö on kätevä tapa varmistaa, että luotu `Button`-komponentti täyttää saavutettavuusvaatimukset.

## Painikkeen poistaminen käytöstä {#disabling-a-button}

Painikekomponentit voidaan monien muiden komponenttien tavoin poistaa käytöstä sen merkiksi, että jokin toiminto ei ole vielä käytettävissä tai ei ole enää käytettävissä. Käytöstä poistetun painikkeen läpinäkymättömyys vähenee. Painikkeen voi poistaa käytöstä kaikissa teemoissa ja kokoluokissa.

<ComponentDemo
path='/webforj/buttondisable'
files={['src/main/java/com/webforj/samples/views/button/ButtonDisableView.java']}
/>

Painikkeen voi poistaa käytöstä missä tahansa koodin kohdassa käyttämällä <JavadocLink type="foundation" location="com/webforj/component/HasEnable" code='true'>setEnabled(boolean enabled)</JavadocLink>-funktiota. Kätevyyden lisäämiseksi painikkeen voi poistaa käytöstä myös sitä napsautettaessa käyttämällä sisäänrakennettua <JavadocLink type="foundation" location="com/webforj/component/button/Button" code='true' suffix='#setDisableOnClick(java.lang.Boolean)'>setDisabledOnClick(boolean enabled)</JavadocLink>-funktiota.

Joissakin tapauksissa painikkeen napsauttaminen käynnistää pitkäkestoisen toiminnon. Painikkeen poistaminen käytöstä siihen asti, kun sovelluksesi on käsitellyt toiminnon, estää käyttäjää napsauttamasta painiketta useita kertoja. Tämä on erityisen hyödyllistä ympäristöissä, joissa viive on suuri.

:::tip
Käytöstä poistaminen napsautuksen yhteydessä auttaa paitsi optimoimaan toimintojen käsittelyä myös välttämään sen, että kehittäjän tarvitsee toteuttaa tämä toiminta itse. Tämä metodi on optimoitu vähentämään viestintäkierroksia.
:::

## Tyylien määrittäminen {#styling}

### Teemat {#themes}

`Button`-komponenteissa on <JavadocLink type="foundation" location="com/webforj/component/button/ButtonTheme">14 valmista teemaa </JavadocLink>, joiden avulla tyyliä voi muuttaa nopeasti ilman CSS:ää. Teemat ovat ennalta määritettyjä tyylejä, joita voidaan käyttää painikkeiden ulkoasun ja visuaalisen esitystavan muuttamiseen. Niiden avulla painikkeiden ulkoasua voi mukauttaa nopeasti ja yhdenmukaisesti koko sovelluksessa.

Eri teemoja voidaan käyttää moniin tarkoituksiin. Esimerkkejä käyttökohteista:

  - **Danger**: Sopii toimintoihin, joilla on vakavia seurauksia, kuten täytettyjen tietojen tyhjentämiseen tai tilin tai tietojen pysyvään poistamiseen.
  - **Default**: Sopii sovelluksen yleisiin toimintoihin, jotka eivät vaadi erityistä huomiota, kuten asetuksen vaihtamiseen.
  - **Primary**: Sopii sivun tärkeimmäksi toimintakehotteeksi, kuten rekisteröitymiselle, muutosten tallentamiselle tai seuraavalle sivulle siirtymiselle.
  - **Success**: Sopii sovelluksen toiminnon onnistuneen suorittamisen havainnollistamiseen, esimerkiksi lomakkeen lähettämisen tai rekisteröitymisprosessin valmistumisen yhteydessä. Success-teeman voi ottaa käyttöön ohjelmallisesti, kun toiminto on onnistunut.
  - **Warning**: Hyödyllinen, kun halutaan ilmoittaa, että käyttäjä on suorittamassa mahdollisesti riskialtista toimintoa, kuten siirtymässä pois sivulta, jolla on tallentamattomia muutoksia. Tällaiset toiminnot ovat usein vähemmän merkittäviä kuin Danger-teemaa käyttävät toiminnot.
  - **Gray**: Sopii hillittyihin toimintoihin, kuten pieniin asetuksiin tai sivun täydentäviin toimintoihin, jotka eivät kuulu sen päätoiminnallisuuteen.
  - **Info**: Sopii lisätietojen antamiseen käyttäjälle.

Alla on esimerkkejä painikkeista, joissa on käytössä eri tuetut teemat: <br/>

<ComponentDemo
path='/webforj/buttonthemes'
files={['src/main/java/com/webforj/samples/views/button/ButtonThemesView.java']}
height='350px'
/>

### Koot {#expanses}
Seuraavilla <JavadocLink type="foundation" location="com/webforj/component/Expanse">kokoluokka-arvoilla</JavadocLink> voit määrittää tyylin nopeasti ilman CSS:ää. Niiden avulla voit muuttaa painikkeen mittoja ilman, että niitä tarvitsee määrittää erikseen tyyleillä. Tyylien määrittämisen yksinkertaistamisen lisäksi kokoluokat auttavat pitämään sovelluksen ulkoasun yhdenmukaisena. `Button`-komponentin oletuskoko on `Expanse.MEDIUM`.

Eri käyttötarkoituksiin sopivat usein eri koot:
  - **Suuret** kokoluokka-arvot sopivat painikkeille, joiden pitää herättää huomiota, korostaa toiminnallisuutta tai jotka ovat olennainen osa sovelluksen tai sivun keskeistä toiminnallisuutta.
  - **Keskikokoiset** painikkeet ovat oletuskokoisia ja niiden tulisi olla painikkeiden vakiokoko. Niiden toimintojen ei tulisi olla vastaavia komponentteja tärkeämpiä tai vähemmän tärkeitä.
  - **Pieniä** kokoluokka-arvoja tulisi käyttää painikkeissa, joiden toiminnallisuus ei ole olennainen osa sovellusta ja joilla on pikemminkin täydentävä tai käytännöllinen rooli kuin tärkeä osa käyttäjän vuorovaikutusta. Tähän kuuluvat `Button`-komponentit, joita käytetään vain kuvakkeiden kanssa käytännön syistä.

Alla ovat `Button`-komponentin tukemat koot: <br/>

<ComponentDemo
path='/webforj/buttonexpanses'
files={['src/main/java/com/webforj/samples/views/button/ButtonExpansesView.java']}
height='200px'
/>

<TableBuilder name="Button" />

## Parhaat käytännöt {#best-practices}

Varmista optimaalinen käyttökokemus `Button`-komponenttia käyttäessäsi ottamalla huomioon seuraavat parhaat käytännöt:

1. **Selkeä teksti**: Käytä `Button`-komponentin tekstissä selkeää ja ytimekästä ilmaisua, joka kertoo sen tarkoituksen.

2. **Tarkoituksenmukainen visuaalinen tyyli**: Valitse `Button`-komponentille visuaalinen tyyli ja teema, jotka sopivat sovelluksesi ulkoasuun. Esimerkiksi:
  > - Peruuta-`Button`-komponentissa tulee käyttää sopivaa teemaa tai CSS-tyyliä, jotta käyttäjä tietää varmasti peruuttavansa toiminnon.
  > - Vahvista-`Button`-komponentin tyylin tulee olla erilainen kuin Peruuta-painikkeen, mutta sen tulee erottua vastaavasti, jotta käyttäjä tunnistaa sen erityiseksi toiminnoksi.

3. **Tehokas tapahtumien käsittely**: Käsittele `Button`-tapahtumat tehokkaasti ja anna käyttäjille asianmukaista palautetta. Katso [Tapahtumat](../building-ui/events), josta löydät ohjeita tapahtumien tehokkaaseen lisäämiseen.

4. **Testaus ja saavutettavuus**: Testaa painikkeen toimintaa eri tilanteissa, esimerkiksi silloin, kun se on poistettu käytöstä tai saa kohdistuksen, jotta käyttökokemus olisi sujuva.
Noudata saavutettavuusohjeita, jotta `Button`-komponentti on kaikkien käyttäjien käytettävissä, myös avustavia teknologioita käyttävien.
