# CodeX – Website

Statische Seite für den Code-Editor CodeX (macOS, Apple Silicon und Intel). Kein Build-Schritt nötig.

## Lokal ansehen

```sh
python3 -m http.server 8080
```

Dann <http://localhost:8080> öffnen.

## Aufbau

| Datei / Ordner | Inhalt |
| --- | --- |
| `index.html` | Startseite |
| `styles.css` | Gestaltung (Farben wie das Oceanic-Theme im Editor) |
| `main.js` | Prüfsumme kopieren, Jahreszahl |
| `assets/` | Logo und Screenshots |
| `impressum.html`, `datenschutz.html` | Vorlagen – **vor dem Veröffentlichen ausfüllen** |

## Downloads

Die App-Dateien (je ca. 125 MB) liegen nicht im Repository, sondern als Anhänge an einem
GitHub-Release, weil GitHub einzelne Dateien über 100 MB nicht annimmt:
<https://github.com/leonhr03/codeEditorWebsite/releases>

## Neue Version veröffentlichen

1. Im CodeX-Projekt bauen: `npx vite build && npx electron-builder --mac dmg --arm64 --x64`
2. Beide DMG-Dateien als `CodeX-<version>-AppleSilicon.dmg` und `CodeX-<version>-Intel.dmg` an ein neues Release hängen.
3. Prüfsummen ermitteln: `shasum -a 256 <datei>.dmg`
4. In `index.html` Version, Größe, Links und SHA-256 anpassen.

## Hinweis zur Notarisierung

Die App ist ad-hoc signiert, aber nicht von Apple notarisiert. Besucher müssen sie beim ersten Start
unter *Systemeinstellungen → Datenschutz & Sicherheit* freigeben (steht so auch auf der Seite).
