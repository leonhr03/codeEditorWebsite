# MyApp – Website

Statische Landingpage mit Download-Link für die macOS-App.

## In WebStorm öffnen

*File → Open…* → diesen Ordner wählen. `index.html` öffnen und oben rechts auf das
Browser-Symbol klicken – WebStorm startet dafür automatisch einen lokalen Server.

Alternativ im Terminal:

```sh
python3 -m http.server 8080
```

und <http://localhost:8080> öffnen.

## Aufbau

| Datei / Ordner        | Inhalt                                          |
|-----------------------|-------------------------------------------------|
| `index.html`          | Startseite                                      |
| `styles.css`          | Gestaltung (Dark Theme, responsive)             |
| `main.js`             | Scroll-Animationen, Prüfsumme kopieren          |
| `assets/`             | App-Icon und Screenshots                        |
| `downloads/`          | Die macOS-App als ZIP                           |
| `impressum.html`, `datenschutz.html` | Vorlagen – **vor dem Veröffentlichen ausfüllen** |

## Neue Version veröffentlichen

1. In Xcode eine Release-Version bauen (*Product → Archive* oder `xcodebuild -configuration Release`).
2. Die App packen:
   ```sh
   ditto -c -k --sequesterRsrc --keepParent MyApp.app downloads/MyApp-<version>-macOS.zip
   ```
3. Prüfsumme und Größe ermitteln:
   ```sh
   shasum -a 256 downloads/MyApp-<version>-macOS.zip
   stat -f %z downloads/MyApp-<version>-macOS.zip
   ```
4. In `index.html` Dateiname, Version, Größe und SHA-256 anpassen (Suche nach `1.0`).

## Hinweis zur Notarisierung

Die App ist signiert, aber nicht von Apple notarisiert. Besucher müssen sie deshalb beim
ersten Start unter *Systemeinstellungen → Datenschutz & Sicherheit* freigeben (steht so auch
auf der Seite). Mit einem Apple-Developer-Account und `xcrun notarytool` entfällt dieser Schritt.
