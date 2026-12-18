---
title_meta: Local BBjServices installation for webforJ
sidebar_position: 4
description: >-
  Installieren Sie BBj lokal und konfigurieren Sie im Plugin Manager das
  webforJ-Plugin, um Apps mit einer lokalen BBjServices-Instanz auszuführen.
_i18n_description_hash: e66215e66c69da295722149782c9611b
_i18n_hash: 5fbe602fa83b6147a07c4e2ad8ac3230
---
# Lokale Installation

:::danger Veraltet und wird entfernt
Das webforJ-Plugin des BBj Plugin Managers, das auf dieser Seite beschrieben ist, ist veraltet und wird in einer zukünftigen Version entfernt. Starten Sie keine neuen Projekte damit. Verschieben Sie bestehende Projekte zu [BBjShip](/docs/configuration/bbjship/overview), das webforJ-Apps in BBjServices installiert, bereitstellt und ausführt. [Bestehende Projekte](/docs/configuration/bbjship/existing-projects) listet die Änderungen auf, die ein Projekt benötigt.
:::

Dieser Abschnitt der Dokumentation behandelt die Schritte, die nur für Benutzer erforderlich sind, die webforJ für die Web- und/oder Anwendungsentwicklung mit einer lokalen BBj-Instanz auf ihrem Rechner verwenden möchten. Diese Installation ermöglicht es Benutzern nicht, zu dem webforJ-Grundlagencode selbst beizutragen.
<br/>

:::info
Diese Anleitung behandelt die Installation auf einem Windows-System - die Installationsschritte können für Mac-/Linux-Betriebssysteme abweichen.
:::
<br/>

Die Installation wird in die folgenden Schritte unterteilt:


1. BBj-Download und -Installation
2. Verwendung des BBj Plugin Managers zur Erstellung Ihrer App
3. Starten Ihrer App


:::tip Voraussetzungen
Bevor Sie beginnen, stellen Sie sicher, dass Sie die notwendigen [Voraussetzungen](../../introduction/prerequisites) für die Einrichtung und Verwendung von webforJ geprüft haben. Dies stellt sicher, dass Sie alle benötigten Tools und Konfigurationen bereit haben, bevor Sie mit Ihrem Projekt beginnen.
:::


## 1. BBj-Download und -Installation {#1-bbj-download-and-installation}

<b>Stellen Sie beim Befolgen dieses Schrittes sicher, dass Sie die BBj-Version installieren, die der gleichen webforJ-Version entspricht. </b><br/><br/>

[Dieses Video](https://www.youtube.com/watch?v=Ovk8kznQfGs&ab_channel=BBxCluesbyBASISEurope) kann Ihnen bei der Installation von BBj helfen, falls Sie Unterstützung bei der Einrichtung benötigen. Der Installationsbereich der BASIS-Website ist [unter diesem Link](https://basis.cloud/download-product) zu finden.

:::tip
Es wird empfohlen, die neueste stabile Überarbeitungsversion von BBj zu verwenden und "BBj" aus der Liste der Optionen auszuwählen, ohne Barista oder Addon.
:::

<a name='section3'></a>

## 2. Installieren und Konfigurieren des webforJ-Plugins

Nachdem BBj installiert wurde, kann der Plugin Manager aufgerufen werden, um die benötigten Tools zur Konfiguration von webforJ zu installieren. Um zu beginnen, geben Sie "Plugin Manager" in das Startmenü oder den Finder ein.

![Plugin Manager Konfiguration](/img/bbj-installation/local/Step_1l.png#rounded-border)

Nachdem der Plugin Manager geöffnet wurde, navigieren Sie zum Tab "Verfügbare Plugins" oben.

![Plugin Manager Konfiguration](/img/bbj-installation/local/Step_2l.png#rounded-border)

Wählen Sie in diesem Abschnitt das Kontrollkästchen "Versionen in der Entwicklung anzeigen".

![Plugin Manager Konfiguration](/img/bbj-installation/local/Step_3l.png#rounded-border)

Der DWCJ-Eintrag sollte nun in der Liste der verfügbaren Plugins zum Download sichtbar sein. Klicken Sie auf diesen Eintrag in der Liste, um ihn auszuwählen.

![Plugin Manager Konfiguration](/img/bbj-installation/local/Step_4l.png#rounded-border)

Nachdem der DWCJ-Eintrag ausgewählt wurde, klicken Sie auf die Schaltfläche "Installieren".

![Plugin Manager Konfiguration](/img/bbj-installation/local/Step_5l.png#rounded-border)

Sobald das Plugin installiert ist, klicken Sie oben auf den Tab "Installierte Plugins".

![Plugin Manager Konfiguration](/img/bbj-installation/local/Step_6l.png#rounded-border)

Dieser Tab zeigt installierte Plugins an, die nun den DWCJ-Eintrag enthalten sollten. Klicken Sie auf den Eintrag in der Liste.

![Plugin Manager Konfiguration](/img/bbj-installation/local/Step_7l.png#rounded-border)

Nachdem der DWCJ-Eintrag ausgewählt wurde, klicken Sie auf die Schaltfläche "Konfigurieren".

![Plugin Manager Konfiguration](/img/bbj-installation/local/Step_8l.png#rounded-border)

In dem sich öffnenden Fenster klicken Sie auf die Schaltfläche "Enable Maven Remote Install" (Maven-Remote-Installation aktivieren) unten links im Fenster.


![Plugin Manager Konfiguration](/img/bbj-installation/local/Step_9l.png#rounded-border)

:::tip

Alternativ navigieren Sie zum Verzeichnis `bin` innerhalb Ihres `bbx`-Ordners und führen Sie den folgenden Befehl aus:

```bbj
./bbj -tIO DWCJ/cli.bbj - enable_remote_install
```
:::

Ein Dialog sollte anzeigen, dass die Remote-Installation aktiviert wurde. Klicken Sie auf "OK", um diesen Dialog zu schließen.

## 3. Verwendung des Starterprojekts
Sobald BBj und das erforderliche webforJ-Plugin installiert und konfiguriert sind, können Sie ein neues, gerüstetes Projekt über die Befehlszeile erstellen. Dieses Projekt kommt mit den notwendigen Werkzeugen, um Ihr erstes webforJ-Programm auszuführen.

<ComponentArchetype
project="bbj-hello-world"
/>

## 4. Starten der App

Sobald dies geschehen ist, führen Sie `mvn install` in Ihrem Projektverzeichnis aus. Dadurch wird das webforJ-Installationsplugin ausgeführt, und Sie können auf Ihre App zugreifen. Um die App zu sehen, gehen Sie zur folgenden URL:

`http://localhost:YourHostPort/webapp/YourPublishName`

Ersetzen Sie `YourHostPort` durch den Hostport, den Sie mit Docker konfiguriert haben, und `YourPublishName` wird durch den Text innerhalb des `<publishname>`-Tags der POM ersetzt.
Wenn alles korrekt gemacht wurde, sollten Sie Ihre App gerendert sehen.
