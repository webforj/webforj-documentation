---
title: Button
title_meta: 'Java button with icons, themes and click events'
sidebar_position: 15
description: >-
  Lösen Sie Klickaktionen in webforJ mit der Button-Komponente aus – mit Themes,
  Größen, Präfix- und Suffixsymbolen sowie deaktiviertem Zustand.
_i18n_title_hash: 87b7760f14fbff78d8819291f36ab9a0
_i18n_description_hash: c583543628d123061cd0f7d65f964bea
_i18n_hash: a4311bdb0cb2be768804e79cc05fd539
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-button" />
<DocChip chip='since' label='23.02' />
<JavadocLink type="foundation" location="com/webforj/component/button/Button" top='true'/>

Ein `Button` ist ein anklickbares Element, das beim Drücken eine Aktion auslöst. Es kann Text, Symbole oder eine Kombination aus beidem anzeigen. Schaltflächen unterstützen mehrere visuelle Designs und Größen und können deaktiviert werden, um Interaktionen während lang andauernder Vorgänge oder bei nicht erfüllten Bedingungen zu verhindern.

<!-- INTRO_END -->

## Anwendungsfälle {#usages}

Die Klasse `Button` ist eine vielseitige Komponente, die häufig in verschiedenen Situationen zum Einsatz kommt, in denen Benutzerinteraktionen und Aktionen ausgelöst werden müssen. Hier sind einige typische Szenarien, in denen Sie in Ihrer Anwendung eine Schaltfläche benötigen könnten:

1. **Formularübermittlung**: Schaltflächen werden häufig zum Übermitteln von Formulardaten verwendet. Zum Beispiel können Sie in einer Anwendung Folgendes verwenden:

  > - Eine Schaltfläche „Absenden“, um Daten an den Server zu senden
  > - Eine Schaltfläche „Leeren“, um bereits im Formular vorhandene Informationen zu entfernen


2. **Benutzeraktionen**: Schaltflächen ermöglichen es Benutzern, bestimmte Aktionen innerhalb der Anwendung auszuführen. Sie könnten beispielsweise eine Schaltfläche mit der Beschriftung:

  > - „Löschen“, um das Löschen eines ausgewählten Elements einzuleiten
  > - „Speichern“, um Änderungen an einem Dokument oder einer Seite zu speichern.

3. **Bestätigungsdialoge**: Schaltflächen werden häufig in [`Dialog`](../components/dialog)-Komponenten für verschiedene Zwecke verwendet. Sie bieten Benutzern die Möglichkeit, eine Aktion zu bestätigen oder abzubrechen, oder andere Funktionen auszuführen, die im verwendeten [`Dialog`](../components/dialog) integriert sind.

4. **Interaktionsauslöser**: Schaltflächen können als Auslöser für Interaktionen oder Ereignisse innerhalb der Anwendung dienen. Durch Klicken auf eine Schaltfläche können Benutzer komplexe Aktionen einleiten oder Animationen auslösen, Inhalte aktualisieren oder die Anzeige aktualisieren.

5. **Navigation**: Schaltflächen können zur Navigation verwendet werden, beispielsweise um zwischen verschiedenen Abschnitten oder Seiten innerhalb einer Anwendung zu wechseln. Zu den Navigationsschaltflächen gehören etwa:

  > - „Weiter“ – Bringt den Benutzer zur nächsten Seite oder zum nächsten Abschnitt der aktuellen Anwendung oder Seite.
  > - „Zurück“ – Bringt den Benutzer zur vorherigen Seite der Anwendung oder des Abschnitts zurück, in dem er sich befindet.
  > - „Zum Anfang“ – Bringt den Benutzer zum ersten Teil der Anwendung oder Seite zurück, in der er sich befindet.

Das folgende Beispiel zeigt Schaltflächen zum Übermitteln eines Formulars und zum Leeren von Eingaben:

<ComponentDemo
path='/webforj/button'
files={['src/main/java/com/webforj/samples/views/button/ButtonView.java']}
height='300px'
/>

## Symbole zu Schaltflächen hinzufügen <DocChip chip='since' label='24.11' /> {#adding-icons-to-buttons-docchip-chipsince-label2411-}

Ein Symbol in eine Schaltfläche einzufügen, kann das Design Ihrer App erheblich verbessern und Benutzern helfen, Aktionen auf dem Bildschirm schnell zu erkennen. Die Komponente [`Icon`](./icon.md) bietet eine große Auswahl an Symbolen.

Mit den Methoden `setPrefixComponent()` und `setSuffixComponent()` können Sie festlegen, ob ein `Icon` vor oder nach dem Text auf einer Schaltfläche angezeigt werden soll. Alternativ können Sie mit der Methode `setIcon()` ein `Icon` nach dem Text, aber vor dem `suffix`-Slot der Schaltfläche hinzufügen.

<!-- Add this back in once Icon has been merged -->
<!-- Refer to the [Icon component](../components/icon) page for more information on configuring and customizing icons. -->

:::tip
Standardmäßig übernimmt ein `Icon` das Design und die Größe der Schaltfläche.
:::

Unten sehen Sie Beispiele für Schaltflächen mit Text links und rechts sowie eine Schaltfläche, die nur ein Symbol enthält:

<ComponentDemo
path='/webforj/buttonicon'
files={['src/main/java/com/webforj/samples/views/button/ButtonIconView.java']}
height='200px'
/>

### Namen {#names}

Die Komponente `Button` verwendet Namen für die Barrierefreiheit. Wenn kein Name explizit festgelegt wurde, wird stattdessen die Beschriftung des `Button` verwendet. Einige Symbole haben jedoch keine Beschriftung und zeigen nur nicht-textuelle Elemente wie Symbole an. In diesem Fall empfiehlt es sich, die Methode `setName()` zu verwenden, damit die erstellte Komponente `Button` den Barrierefreiheitsstandards entspricht.

## Eine Schaltfläche deaktivieren {#disabling-a-button}

Wie viele andere Komponenten können auch `Button`-Komponenten deaktiviert werden, um Benutzern zu zeigen, dass eine bestimmte Aktion noch nicht oder nicht mehr verfügbar ist. Bei einer deaktivierten Schaltfläche wird die Deckkraft verringert. Diese Möglichkeit steht für alle Designs und Größen der Schaltfläche zur Verfügung.

<ComponentDemo
path='/webforj/buttondisable'
files={['src/main/java/com/webforj/samples/views/button/ButtonDisableView.java']}
/>

Eine Schaltfläche kann jederzeit im Code mit der Funktion <JavadocLink type="foundation" location="com/webforj/component/HasEnable" code='true'>setEnabled(boolean enabled)</JavadocLink> deaktiviert werden. Für zusätzlichen Komfort kann eine Schaltfläche auch nach dem Anklicken mit der integrierten Funktion <JavadocLink type="foundation" location="com/webforj/component/button/Button" code='true' suffix='#setDisableOnClick(java.lang.Boolean)'>setDisabledOnClick(boolean enabled)</JavadocLink> deaktiviert werden.

In manchen Fällen löst ein Klick auf eine Schaltfläche einen lang andauernden Vorgang aus. Wird die Schaltfläche deaktiviert, bis Ihre App den Vorgang abgeschlossen hat, kann der Benutzer nicht mehrfach darauf klicken. Das ist besonders in Umgebungen mit hoher Latenz hilfreich.

:::tip
Die Deaktivierung nach einem Klick hilft nicht nur dabei, die Verarbeitung von Aktionen zu optimieren, sondern erspart Entwicklern auch die Implementierung dieses Verhaltens. Die Methode wurde so optimiert, dass die Kommunikation mit Rückfragen reduziert wird.
:::

## Gestaltung {#styling}

### Designs {#themes}

`Button`-Komponenten verfügen über <JavadocLink type="foundation" location="com/webforj/component/button/ButtonTheme">14 integrierte, klar definierte Designs</JavadocLink>, die eine schnelle Gestaltung ohne CSS ermöglichen. Diese vordefinierten Stile können auf Schaltflächen angewendet werden, um ihr Aussehen und ihre visuelle Darstellung zu ändern. Sie bieten eine schnelle und einheitliche Möglichkeit, das Erscheinungsbild von Schaltflächen in einer Anwendung anzupassen.

Die verschiedenen Designs eignen sich für viele Anwendungsfälle. Einige Beispiele:

  - **Danger**: Am besten geeignet für Aktionen mit schwerwiegenden Folgen, etwa das Löschen ausgefüllter Informationen oder das dauerhafte Löschen eines Kontos oder von Daten.
  - **Default**: Geeignet für allgemeine Aktionen in einer Anwendung, die keine besondere Aufmerksamkeit erfordern, etwa das Umschalten einer Einstellung.
  - **Primary**: Geeignet als wichtigste Handlungsaufforderung auf einer Seite, etwa zum Registrieren, Speichern von Änderungen oder Fortfahren zu einer anderen Seite.
  - **Success**: Ideal, um den erfolgreichen Abschluss eines Vorgangs in einer Anwendung hervorzuheben, etwa das Übermitteln eines Formulars oder den Abschluss eines Registrierungsvorgangs. Das Success-Design kann programmatisch angewendet werden, sobald eine Aktion erfolgreich abgeschlossen wurde.
  - **Warning**: Nützlich, um darauf hinzuweisen, dass ein Benutzer eine potenziell riskante Aktion ausführt, etwa das Verlassen einer Seite mit nicht gespeicherten Änderungen. Diese Aktionen haben oft weniger schwerwiegende Folgen als Aktionen, für die das Danger-Design verwendet würde.
  - **Gray**: Gut geeignet für dezente Aktionen, etwa für kleinere Einstellungen oder ergänzende Aktionen, die nicht zur Hauptfunktionalität einer Seite gehören.
  - **Info**: Gut geeignet, um Benutzern zusätzliche erläuternde Informationen bereitzustellen.

Unten sehen Sie Beispielschaltflächen mit allen unterstützten Designs: <br/>

<ComponentDemo
path='/webforj/buttonthemes'
files={['src/main/java/com/webforj/samples/views/button/ButtonThemesView.java']}
height='350px'
/>

### Größen {#expanses}
Die folgenden Werte von <JavadocLink type="foundation" location="com/webforj/component/Expanse"> Expanses </JavadocLink> ermöglichen eine schnelle Gestaltung ohne CSS. Damit können die Abmessungen der Schaltfläche angepasst werden, ohne sie explizit über Stilregeln festlegen zu müssen. Das vereinfacht nicht nur die Gestaltung, sondern trägt auch zu einem einheitlichen Erscheinungsbild Ihrer Anwendung bei. Die Standardgröße von `Button` ist `Expanse.MEDIUM`.

Für verschiedene Anwendungsfälle eignen sich unterschiedliche Größen:
  - **Große** Größen eignen sich für Schaltflächen, die Aufmerksamkeit auf sich ziehen, Funktionen hervorheben oder für die Kernfunktionalität einer Anwendung oder Seite wesentlich sind.
  - **Mittlere** Schaltflächen sind die Standardgröße. Ihre Funktionen sollten nicht wichtiger oder unwichtiger sein als die ähnlicher Komponenten.
  - **Kleine** Größen sollten für Schaltflächen verwendet werden, die keine wesentlichen Funktionen in der Anwendung erfüllen und eher eine ergänzende oder praktische Rolle spielen, statt für die Benutzerinteraktion entscheidend zu sein. Dazu gehören `Button`-Komponenten, die ausschließlich mit Symbolen für praktische Zwecke verwendet werden.

Unten sind die verschiedenen Größen aufgeführt, die die Komponente `Button` unterstützt: <br/>

<ComponentDemo
path='/webforj/buttonexpanses'
files={['src/main/java/com/webforj/samples/views/button/ButtonExpansesView.java']}
height='200px'
/>

<TableBuilder name="Button" />

## Bewährte Vorgehensweisen {#best-practices}

Beachten Sie die folgenden bewährten Vorgehensweisen, um mit der Komponente `Button` eine optimale Benutzererfahrung zu gewährleisten:

1. **Passender Text**: Verwenden Sie in Ihrer `Button`-Komponente einen klaren und prägnanten Text, der ihren Zweck eindeutig vermittelt.

2. **Angemessene visuelle Gestaltung**: Achten Sie auf das visuelle Design und das Design der `Button`-Komponente, damit sie zum Erscheinungsbild Ihrer Anwendung passt. Zum Beispiel:
  > - Eine `Button`-Komponente mit der Beschriftung „Abbrechen“ sollte ein passendes Design oder passende CSS-Stile verwenden, damit Benutzer sicher erkennen, dass sie eine Aktion abbrechen möchten.
  > - Eine `Button`-Komponente mit der Beschriftung „Bestätigen“ sollte anders gestaltet sein als eine Schaltfläche „Abbrechen“, aber ebenfalls hervorstechen, damit Benutzer erkennen, dass es sich um eine besondere Aktion handelt.

3. **Effiziente Ereignisbehandlung**: Behandeln Sie `Button`-Ereignisse effizient und geben Sie Benutzern angemessenes Feedback. Unter [Ereignisse](../building-ui/events) finden Sie Hinweise zum effizienten Hinzufügen von Ereignissen.

4. **Tests und Barrierefreiheit**: Testen Sie das Verhalten der Schaltfläche in verschiedenen Situationen, etwa wenn sie deaktiviert ist oder den Fokus erhält, um eine reibungslose Benutzererfahrung zu gewährleisten.
Beachten Sie die Richtlinien zur Barrierefreiheit, damit die `Button`-Komponente für alle Benutzer nutzbar ist, auch für diejenigen, die auf assistive Technologien angewiesen sind.
