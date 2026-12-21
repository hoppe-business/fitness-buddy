# Fitness Buddy

Persönlicher Fitness- und Ernährungscoach als Web-App (PWA). Läuft im Browser am PC und lässt sich auf dem Handy wie eine normale App installieren.

**App öffnen:** https://hoppe-business.github.io/fitness-buddy/

## Auf dem Pixel installieren
1. Den Link oben in **Chrome** öffnen.
2. Oben rechts auf die drei Punkte tippen.
3. **Zum Startbildschirm hinzufügen** und dann **Installieren** wählen.
4. Fitness Buddy erscheint jetzt als App-Symbol und funktioniert auch offline.

## Am Windows-PC
Den Link in Chrome oder Edge öffnen. In der Adressleiste erscheint ein Installations-Symbol, damit wird die App ein eigenes Fenster.

## Deine Daten
- Alle Einträge (Training, Essen, Gewicht) bleiben **nur auf deinem Gerät** gespeichert. Im Code steht nichts Persönliches.
- Unter *Einstellungen* (Zahnrad auf „Heute“) kannst du ein **Backup** herunterladen und auf einem anderen Gerät wieder laden.
- Ein automatischer Abgleich zwischen Handy und PC folgt in einer späteren Version.

## Funktionen
- **Heute:** Kalorien und Makros, heutiges Training, Gewicht, Eiweiß-Tipp
- **Training:** Plan Mo/Mi/Fr selbst zusammenstellen (89 Übungen, Filter nach Muskelgruppe und Studio/Zuhause), Muskelbalance-Check, eigene Übungen per Assistent, Sätze eintragen, automatische Gewichtsvorschläge
- **Übungsdetails:** Bilder, Zielmuskulatur auf der Körperkarte, Ausführung, Setup, Tipps, Alternativen, Statistiken mit Verlauf
- **Sidequests:** Calisthenics-Quest mit Rängen, XP und 5 Skill-Pfaden
- **Essen:** Mahlzeiten erfassen, Gerichtvorschläge passend zu deinen Restkalorien
- **Fortschritt:** Gewichtskurve, Trainingstage, Kraftentwicklung

## Quellen
- Übungsfotos und Muskeldaten: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (Daten gemeinfrei; Bildrechte laut Projekt ungeklärt, deshalb nur für private Nutzung)
- Muskelkarte: [react-body-highlighter](https://github.com/giavinh79/react-body-highlighter) (MIT)

## Für Entwickler
```
npm install
npm run dev      # lokal starten
npm run build    # fertige App in dist/
```
Jeder Push auf `main` veröffentlicht die App automatisch über GitHub Actions.
