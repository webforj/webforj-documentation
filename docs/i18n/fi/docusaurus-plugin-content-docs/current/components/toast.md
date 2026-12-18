---
title: Toast
title_meta: Java toast notifications with actions and stacking
sidebar_position: 140
description: >-
  Näytä tilapäisiä ilmoituksia Toast-komponentilla ja määritä kesto, teema ja
  sijainti Toast.show- tai open-kutsulla.
_i18n_title_hash: 5109e5186f58eddfd59aab2a43505faf
_i18n_description_hash: 9d9e6834c4851439947bd51b14cc7ff7
_i18n_hash: 3cec744fd7d9d3a5070abe11525a3b65
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-toast" />
<DocChip chip='since' label='24.10' />
<JavadocLink type="toast" location="com/webforj/component/toast/Toast" top='true'/>

`Toast` on pieni, tilapäinen ilmoitus, joka näytetään käyttäjälle palautteena toiminnosta tai tapahtumasta. Toast-ilmoitukset näyttävät esimerkiksi onnistumisvahvistuksia, varoituksia tai virheitä keskeyttämättä käynnissä olevaa työnkulkua, ja ne katoavat automaattisesti määritetyn ajan kuluttua.

<!-- INTRO_END -->

`Toast.show()`-metodi luo `Toast`-ilmoituksen, lisää sen `Frame`-komponenttiin ja näyttää sen yhdellä koodirivillä. Voit määrittää näytettävän `Toast`-ilmoituksen välittämällä parametreja `show()`-metodille:

```java
Toast.show("Operation completed successfully!", Theme.SUCCESS);
```

Jos haluat hallita komponenttia tarkemmin, voit myös luoda `Toast`-ilmoituksen tavallisella konstruktorilla ja näyttää sen `open()`-metodilla.

```java
Toast toast = new Toast("Operation completed successfully!", 3000, Theme.SUCCESS, Placement.TOP);
toast.open();
```

:::tip Automaattinen siivous
`Toast.show()`-metodilla näytetty `Toast` tuhotaan automaattisesti sen sulkeuduttua. Konstruktorilla luotua `Toast`-ilmoitusta ei tuhota automaattisesti, joten kutsu `close()`-metodia, kun et enää tarvitse sitä.
:::

<ComponentDemo
path='/webforj/toast'
files={[
  'src/main/java/com/webforj/samples/views/toast/ToastView.java',
  'src/main/frontend/css/toast/toastTheme.css',
]}
height='200px'
/>

:::info Oletustoiminta
Toisin kuin muut komponentit, `Toast`-ilmoitusta ei tarvitse lisätä erikseen säilöön, kuten `Frame`-komponenttiin. Kun kutsut `open()`-metodia, `Toast` liitetään automaattisesti sovelluksen ensimmäiseen `Frame`-komponenttiin.
:::

Toast-ilmoitukset ovat monikäyttöisiä ja tarjoavat huomaamattomia ilmoituksia reaaliaikaista palautetta varten. Niitä voidaan käyttää esimerkiksi seuraaviin tarkoituksiin:

- **Reaaliaikainen palaute** esimerkiksi lomakkeen lähettämisestä, tietojen tallentamisesta tai virheistä.
- **Mukautettavat teemat**, joilla erotetaan onnistumis-, virhe-, varoitus- ja tiedotusviestit toisistaan.
- **Joustavat sijoitteluvaihtoehdot**, joilla ilmoitukset voidaan näyttää näytön eri alueilla keskeyttämättä käyttäjän työnkulkua.

## Kesto {#duration}

Voit määrittää `Toast`-ilmoitukset katoamaan tietyn ajan kuluttua tai pysymään näytöllä, kunnes ne suljetaan. Voit mukauttaa kestoa `setDuration()`-metodilla tai antaa keston konstruktorille tai `show()`-metodille.

:::info Oletuskesto
Oletusarvoisesti `Toast` sulkeutuu automaattisesti 5000 millisekunnin kuluttua.
:::

```java
Toast toast = new Toast("Sample Notification");
toast.setDuration(10000);
toast.open();
```

### Pysyvät toast-ilmoitukset {#persistent-toasts}

Voit luoda pysyvän `Toast`-ilmoituksen asettamalla kestoksi negatiivisen arvon. Pysyvät `Toast`-ilmoitukset eivät sulkeudu automaattisesti. Tämä voi olla hyödyllistä tärkeissä hälytyksissä tai tilanteissa, joissa käyttäjän on oltava vuorovaikutuksessa ilmoituksen kanssa tai kuitattava se.

:::caution
Käytä pysyviä `Toast`-ilmoituksia harkiten ja varmista, että käyttäjällä on mahdollisuus sulkea ilmoitus. Piilota `Toast`-ilmoitus `close()`-metodilla, kun käyttäjä on kuitannut sen tai suorittanut tarvittavan toiminnon.
:::

```java
Toast toast = new Toast("Operation completed successfully!", -1, Theme.SUCCESS, Placement.TOP);
toast.open();
```

## Sijoittelu {#placement}

webforJ:n `Toast`-komponentilla voit valita ilmoituksen sijainnin näytöllä sovelluksesi ulkoasun ja käytettävyysvaatimusten mukaan. Oletusarvoisesti `Toast`-ilmoitukset näytetään näytön alareunan keskellä.

Voit asettaa Toast-ilmoituksen `placement`-sijainnin `setPlacement`-metodilla käyttämällä `Toast.Placement`-enumeraation jotakin seuraavista arvoista:

- **BOTTOM**: sijoittaa ilmoituksen näytön alareunan keskelle.
- **BOTTOM_LEFT**: sijoittaa ilmoituksen näytön vasempaan alakulmaan.
- **BOTTOM_RIGHT**: sijoittaa ilmoituksen näytön oikeaan alakulmaan.
- **CENTER**: sijoittaa ilmoituksen näytön keskelle.
- **TOP**: sijoittaa ilmoituksen näytön yläreunan keskelle.
- **TOP_LEFT**: sijoittaa ilmoituksen näytön vasempaan yläkulmaan.
- **TOP_RIGHT**: sijoittaa ilmoituksen näytön oikeaan yläkulmaan.

Näiden vaihtoehtojen avulla voit sijoittaa `Toast`-ilmoituksen sovelluksesi ulkoasun ja käytettävyystarpeiden mukaisesti.

```java
Toast toast = new Toast("Sample Notification");
toast.setPlacement(Toast.Placement.TOP_LEFT);
toast.open();
```

<ComponentDemo
path='/webforj/toastplacement'
files={['src/main/java/com/webforj/samples/views/toast/ToastPlacementView.java']}
height='600px'
/>

Mukauttamalla `Toast`-ilmoitusten sijoittelua voit varmistaa, että käyttäjät saavat tiedot kullekin sovellukselle, näytön asettelulle ja tilanteelle sopivalla tavalla.

## Pinoaminen {#stacking}

`Toast`-komponentti voi näyttää useita ilmoituksia samanaikaisesti ja pinota ne pystysuunnassa niiden sijoittelun mukaan. Uudemmat ilmoitukset näytetään lähempänä sijoittelureunaa, jolloin vanhemmat ilmoitukset siirtyvät kauemmas. Näin käyttäjät eivät menetä tärkeitä tietoja, vaikka näytöllä tapahtuisi paljon.

## Toiminnot ja vuorovaikutteisuus {#actions-and-interactivity}

Vaikka `Toast`-ilmoitukset eivät oletusarvoisesti vaadi käyttäjän toimia, webforJ:n avulla niihin voi lisätä painikkeita tai muita vuorovaikutteisia elementtejä, jotka tekevät niistä hyödyllisempiä kuin tavallisista ilmoituksista.

<ComponentDemo
path='/webforj/toastcookies'
files={['src/main/java/com/webforj/samples/views/toast/ToastCookiesView.java']}
height='350px'
/>

Tällaisen vuorovaikutteisuuden avulla käyttäjät voivat hoitaa tehtäviä ja suorittaa toimintoja poistumatta nykyisestä näkymästä. Näin `Toast`-ilmoituksesta tulee arvokas vuorovaikutuksen ja osallistamisen kanava.

## Tyylin määrittäminen {#styling}

Voit määrittää `Toast`-ilmoitusten tyylin teemoilla aivan kuten muidenkin webforJ-komponenttien. Näin käyttäjät saavat hyödyllistä tietoa näytettävän sisällön tyypistä, ja sovelluksen tyyli pysyy yhtenäisenä. Voit asettaa teeman joko Toast-ilmoitusta luotaessa tai käyttämällä `setTheme()`-metodia.

```java
Toast toast = new Toast("Sample Notification", Theme.INFO);
```

```java
Toast toast = new Toast("Sample Notification");
toast.setTheme(Theme.INFO);
```

### Mukautetut teemat {#custom-themes}

Sisäänrakennettujen teemojen lisäksi voit luoda omia mukautettuja teemoja `Toast`-ilmoituksille. Näin saat käyttöösi yksilöllisemmän ja brändisi mukaisen käyttökokemuksen sekä täyden hallinnan `Toast`-ilmoituksen tyyliin.

Voit lisätä `Toast`-ilmoitukseen mukautetun teeman määrittämällä mukautettuja CSS-muuttujia, jotka muuttavat komponentin ulkoasua. Seuraavassa esimerkissä luodaan `Toast`-ilmoitus mukautetulla teemalla webforJ:n avulla.

:::info `Toast`-kohdistus
Koska `Toast` ei sijaitse DOM-puun tietyssä kohdassa, voit kohdistaa siihen CSS-muuttujilla. Niiden avulla on helppo käyttää yhdenmukaisia mukautettuja tyylejä kaikissa Toast-ilmoituksissa.
:::

<ComponentDemo
path='/webforj/toasttheme'
files={[
  'src/main/java/com/webforj/samples/views/toast/ToastThemeView.java',
  'src/main/frontend/css/toast/toastTheme.css',
]}
height='200px'
/>

<TableBuilder name="Toast" />
