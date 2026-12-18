---
title: Toast
title_meta: Java toast notifications with actions and stacking
sidebar_position: 140
description: >-
  Zeigen Sie kurzlebige Benachrichtigungen mit der Toast-Komponente an und
  konfigurieren Sie Dauer, Theme und Position über Toast.show oder open.
_i18n_title_hash: 5109e5186f58eddfd59aab2a43505faf
_i18n_description_hash: 9d9e6834c4851439947bd51b14cc7ff7
_i18n_hash: 3cec744fd7d9d3a5070abe11525a3b65
---
<DocChip chip="shadow" />
<DocChip chip="name" label="dwc-toast" />
<DocChip chip='since' label='24.10' />
<JavadocLink type="toast" location="com/webforj/component/toast/Toast" top='true'/>

Ein `Toast` ist eine kleine, vorübergehende Benachrichtigung, die Nutzern Feedback zu einer Aktion oder einem Ereignis gibt. Toasts zeigen Meldungen wie Erfolgsbestätigungen, Warnungen oder Fehler an, ohne den aktuellen Arbeitsablauf zu unterbrechen, und verschwinden nach einer festgelegten Dauer automatisch.

<!-- INTRO_END -->

Die Methode `Toast.show()` erstellt einen `Toast`, fügt ihn zum `Frame` hinzu und zeigt ihn mit einer einzigen Codezeile an. Übergeben Sie Parameter an `show()`, um den angezeigten `Toast` zu konfigurieren:

```java
Toast.show("Operation completed successfully!", Theme.SUCCESS);
```

Wenn Sie die Komponente genauer steuern möchten, können Sie einen `Toast` auch mit einem Standardkonstruktor erstellen und ihn mit der Methode `open()` anzeigen.

```java
Toast toast = new Toast("Operation completed successfully!", 3000, Theme.SUCCESS, Placement.TOP);
toast.open();
```

:::tip Automatische Bereinigung
Ein mit `Toast.show()` angezeigter `Toast` wird nach dem Schließen automatisch zerstört. Ein mit einem Konstruktor erstellter `Toast` wird nicht automatisch zerstört. Rufen Sie daher `close()` auf, wenn Sie ihn nicht mehr benötigen.
:::

<ComponentDemo
path='/webforj/toast'
files={[
  'src/main/java/com/webforj/samples/views/toast/ToastView.java',
  'src/main/frontend/css/toast/toastTheme.css',
]}
height='200px'
/>

:::info Standardverhalten
Anders als bei anderen Komponenten muss ein `Toast` nicht explizit zu einem Container wie einem `Frame` hinzugefügt werden. Wenn Sie die Methode `open()` aufrufen, wird der `Toast` automatisch an das erste App-`Frame` angehängt.
:::

Toasts sind vielseitig und bieten unaufdringliche Benachrichtigungen für Feedback in Echtzeit. Zum Beispiel:

- **Feedback in Echtzeit** für Aktionen wie das Absenden von Formularen, das Speichern von Daten oder Fehler.
- **Anpassbare Themes**, um zwischen Erfolgs-, Fehler-, Warn- oder Informationsmeldungen zu unterscheiden.
- **Flexible Platzierung**, damit Benachrichtigungen an verschiedenen Stellen auf dem Bildschirm angezeigt werden, ohne den Arbeitsablauf des Nutzers zu unterbrechen.

## Dauer {#duration}

Sie können `Toast`-Benachrichtigungen so konfigurieren, dass sie nach einer festgelegten Dauer verschwinden oder bis zum Schließen auf dem Bildschirm bleiben. Passen Sie die Dauer mit der Methode `setDuration()` an oder übergeben Sie einfach einen Dauerparameter an den Konstruktor oder die Methode `show()`.

:::info Standarddauer
Standardmäßig wird ein `Toast` nach 5000 Millisekunden automatisch geschlossen.
:::

```java
Toast toast = new Toast("Sample Notification");
toast.setDuration(10000);
toast.open();
```

### Dauerhafte Toasts {#persistent-toasts}

Sie können einen dauerhaften `Toast` erstellen, indem Sie eine negative Dauer festlegen. Dauerhafte `Toast`-Benachrichtigungen werden nicht automatisch geschlossen. Das kann bei wichtigen Warnmeldungen oder in Fällen nützlich sein, in denen eine Interaktion oder Bestätigung durch den Nutzer erforderlich ist.

:::caution
Gehen Sie mit dauerhaften `Toast`-Benachrichtigungen sorgsam um und stellen Sie sicher, dass Nutzer die Benachrichtigung schließen können. Verwenden Sie die Methode `close()`, um den `Toast` auszublenden, sobald der Nutzer die Benachrichtigung zur Kenntnis genommen oder die erforderliche Interaktion abgeschlossen hat.
:::

```java
Toast toast = new Toast("Operation completed successfully!", -1, Theme.SUCCESS, Placement.TOP);
toast.open();
```

## Platzierung {#placement}

Mit der `Toast`-Komponente von webforJ können Sie festlegen, wo die Benachrichtigung auf dem Bildschirm erscheint, damit sie zum Design und zu den Anforderungen an die Benutzerfreundlichkeit Ihrer App passt. Standardmäßig erscheinen `Toast`-Benachrichtigungen mittig am unteren Bildschirmrand.

Sie können die `placement`-Eigenschaft einer Toast-Benachrichtigung mit der Methode `setPlacement` und dem Enum `Toast.Placement` auf einen der folgenden Werte setzen:

- **BOTTOM**: Platziert die Benachrichtigung mittig am unteren Bildschirmrand.
- **BOTTOM_LEFT**: Platziert die Benachrichtigung in der linken unteren Bildschirmecke.
- **BOTTOM_RIGHT**: Platziert die Benachrichtigung in der rechten unteren Bildschirmecke.
- **CENTER**: Platziert die Benachrichtigung in der Bildschirmmitte.
- **TOP**: Platziert die Benachrichtigung mittig am oberen Bildschirmrand.
- **TOP_LEFT**: Platziert die Benachrichtigung in der linken oberen Bildschirmecke.
- **TOP_RIGHT**: Platziert die Benachrichtigung in der rechten oberen Bildschirmecke.

Mit diesen Optionen können Sie die Platzierung der `Toast`-Benachrichtigung an das Design und die Anforderungen an die Benutzerfreundlichkeit Ihrer App anpassen.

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

Durch Anpassen der Platzierung Ihrer `Toast`-Benachrichtigungen können Sie sicherstellen, dass Nutzer Informationen passend zur jeweiligen App, zum Bildschirmlayout und zum Kontext erhalten.

## Stapelung {#stacking}

Die `Toast`-Komponente kann mehrere Benachrichtigungen gleichzeitig anzeigen und sie entsprechend ihrer Platzierung vertikal stapeln. Neuere Benachrichtigungen erscheinen näher am Rand, an dem sie platziert sind, und schieben ältere Benachrichtigungen weiter weg. So entgeht Nutzern auch dann keine wichtige Information, wenn gerade viel los ist.

## Aktionen und Interaktivität {#actions-and-interactivity}

Obwohl `Toast`-Benachrichtigungen standardmäßig keine Interaktion erfordern, können Sie mit webforJ Schaltflächen oder andere interaktive Elemente hinzufügen, um sie nützlicher als einfache Benachrichtigungen zu machen.

<ComponentDemo
path='/webforj/toastcookies'
files={['src/main/java/com/webforj/samples/views/toast/ToastCookiesView.java']}
height='350px'
/>

Mit solcher Interaktivität können Nutzer Aufgaben erledigen und Aktionen ausführen, ohne ihre aktuelle Ansicht verlassen zu müssen. So wird eine `Toast`-Benachrichtigung zu einem wertvollen Kanal für Interaktion und Engagement.

## Gestaltung {#styling}

Wie andere webforJ-Komponenten können Sie `Toast`-Benachrichtigungen mit Themes gestalten. So erhalten Nutzer hilfreichen Kontext zur Art der angezeigten Informationen und Ihre App erhält ein einheitliches Erscheinungsbild. Sie können das Theme entweder beim Erstellen des Toasts festlegen oder die Methode `setTheme()` verwenden.

```java
Toast toast = new Toast("Sample Notification", Theme.INFO);
```

```java
Toast toast = new Toast("Sample Notification");
toast.setTheme(Theme.INFO);
```

### Benutzerdefinierte Themes {#custom-themes}

Zusätzlich zu den integrierten Themes können Sie eigene Themes für `Toast`-Benachrichtigungen erstellen. So lässt sich die Nutzererfahrung individueller gestalten und an Ihre Marke anpassen, während Sie die volle Kontrolle über das Erscheinungsbild des `Toast` behalten.

Um einem `Toast` ein benutzerdefiniertes Theme hinzuzufügen, können Sie eigene CSS-Variablen definieren, die das Erscheinungsbild der Komponente verändern. Das folgende Beispiel zeigt, wie Sie mit webforJ einen `Toast` mit einem benutzerdefinierten Theme erstellen.

:::info `Toast` gezielt ansprechen
Da sich der `Toast` nicht an einer bestimmten Stelle im DOM befindet, können Sie ihn über CSS-Variablen gezielt ansprechen. Mit diesen Variablen lassen sich auf einfache Weise einheitliche benutzerdefinierte Stile auf alle Toast-Benachrichtigungen anwenden.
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
