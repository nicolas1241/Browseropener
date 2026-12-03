# Browseropener

Eine einfache Browser-Oberfläche als statische GitHub-Pages-Website. Adressen und Suchanfragen werden in einem neuen Browser-Tab geöffnet.

## Start

Die Website wird über `index.html` gestartet und benötigt keinen Build-Schritt.

## GitHub Pages aktivieren

1. Öffne **Settings** → **Pages**.
2. Wähle unter **Build and deployment** die Quelle **Deploy from a branch**.
3. Wähle `main` und `/ (root)`.
4. Speicher die Einstellung.

Die Veröffentlichung erfolgt unter:

https://nicolas1241.github.io/Browseropener/

## Warum öffnen sich Seiten in einem eigenen Tab?

Viele Websites untersagen aus Sicherheitsgründen, dass andere Seiten sie in einem eingebetteten Fenster anzeigen. Eine statische Webseite kann diese Vorgabe nicht umgehen. Deshalb öffnet Browseropener die eingegebene Adresse direkt in einem neuen Tab.

Für einen vollständig eingebetteten, fernbedienbaren Browser wäre ein eigener Remote-Browser-Server nötig; GitHub Pages kann diesen Server nicht bereitstellen.
