<p align="center"><img src="logo.svg" width="120" alt="Wissensgrenze Logo"></p>

# FrontierWatch Wissensgrenze

Wie viel verstehen wir von der Welt? Ein Scoreboard der großen offenen Fragen der Wissenschaft, von Dunkler Energie über die Riemann-Hypothese und die Frage, wie eine Zelle funktioniert, bis zu Narkose, Bewusstsein und Kernfusion.

Jede Frage hat:

- einen **Verständnis-Score** von 0 bis 100 und eine **Prognose für 2035**
- einen **Verlauf seit 1900** als Liniengrafik
- einen **KI-Hebel**: Wie stark kann KI die Lösung beschleunigen?
- Theorien mit Einschätzung, Schritte zur Lösung, neueste Forschung und Quellen
- eine **Simulationsidee**, was man bauen könnte, um die Frage besser zu verstehen

Die Ansicht **Angreifen** sortiert die Fragen danach, ob die nächste Hürde Rechenarbeit oder ein Experiment ist, nennt die Einrichtungen aus den Quellen und schätzt, was ein Rechenangriff heute, vor einem Jahr und in einem Jahr kostet (Preisverfall nach Epoch AI, rund Faktor 13 pro Jahr). Der Untertab **Zukunftstechnologien** zeigt an vier Beispielen, wie Schlüsseltechniken bisher entstanden sind (GPS, CMOS-Sensor, Akkuwerkzeug, Kunstdünger), sammelt acht Techniken, die den Weg von GPS vor sich haben könnten, und vier **Blindspots**: Dinge, die uns fehlen, ohne dass wir es merken. Unter **Eigene Funde** trägt die tägliche Aktualisierung ein, was sie bei angreifbaren Fragen selbst herausgefunden hat.

Dazu kommen ein **Neu-Tab** mit allem aus dem letzten Update (gekennzeichnet als *Fachjournal*, *Vorab* oder *Meldung*), drei spielbare **Simulationen** (Turing-Muster, Tröpfchenbildung wie in Zellen, Collatz-Folgen) und der eingebundene **Rätsel-Atlas** mit ungelösten Fällen aus Archäologie und Geologie.

## Stand

Version 4 vom 18. Dezember 2026: 99 Fragen in 12 Feldern, Gesamtindex 40 von 100.

## Ansehen

Die Seite ist reines HTML ohne Build-Schritt. `index.html` im Browser öffnen oder GitHub Pages einschalten (Settings → Pages → Branch `main`, Ordner `/`).

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Die komplette Seite: Überblick, Felder, Neu, Alle Fragen, Simulationen, Rätsel-Atlas, Methode |
| `data/fragen.js` | Alle Fragen, eine pro Zeile. Der Kopfkommentar erklärt jedes Feld |
| `data/raetsel.js` | Die Fälle des Rätsel-Atlas |
| `tools/check.js` | Prüft `data/fragen.js` vor einem Update: `node tools/check.js` |
| `tools/lib.js` | Liest und schreibt `data/fragen.js` im gleichen Format (für Skripte) |

## Aktualisierung

Eine geplante Aufgabe recherchiert neue Studien und weitere offene Fragen, passt Scores an und erhöht die Versionsnummer. Alles mit der neuen Version erscheint automatisch im Neu-Tab und wird rot markiert.

## Hinweis

Alle Scores sind Einschätzungen auf Basis der verlinkten Quellen, keine Messungen. Der Verlauf vor 2026 ist eine nachträgliche Schätzung aus den Meilensteinen.

Teil von FrontierWatch, zusammen mit dem [KI-Lagebild](https://github.com/Hiaselabs/frontierwatch).
