# Maximilian Dorn · Portfolio und Blog

Statisches Astro-Projekt für die Hauptdomain dornmax.de. Der bearbeitbare Projektstand liegt in diesem Ordner. Der Ordner `dist/` enthält die fertig gebaute Website.

## Lokal ansehen

Zum sofortigen Ansehen im entpackten Projektordner **Vorschau/index.html** doppelklicken. Diese Offline-Fassung entspricht dem mitgelieferten Build. Nach Änderungen kann der neue Stand mit dem folgenden lokalen Server geprüft werden.

Mit Node.js ab 22.23.4 (getestet mit Node 24) im entpackten Projektordner:

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1
```

Die im Terminal angezeigte Adresse im Browser öffnen. Für Änderungen am Quelltext steht `npm run dev -- --background` zur Verfügung. Alternativ den vorhandenen Build ohne Installation mit `python3 -m http.server 4321 --bind 127.0.0.1 --directory dist` ansehen.

## Inhalte und Betrieb

- Beiträge liegen in `src/content/blog/`. Das Beitragsdatum stammt aus dem ursprünglichen Entwurf. Alle vorhandenen Beiträge erscheinen beim Build, auch bei zukünftigem Beitragsdatum. Der Hostingdienst plant keine Veröffentlichung ein.
- Kontaktdaten und Profil-Links liegen in `src/consts.ts`. Die Hostingbeschreibung in `src/pages/datenschutz.astro` ist für GitHub Pages vorbereitet.
- Die Domain steht in `astro.config.mjs` und `public/CNAME`. Für GitHub Pages mit eigener Domain ist das Projekt auf den Domain-Stamm konfiguriert.
- Erst nach der persönlichen Freigabe den Inhalt von `dist/` einschließlich `.nojekyll` als statische Website ausliefern. Bei GitHub Pages die eigene Domain verifizieren, im Repository hinterlegen, DNS beim Anbieter einrichten und HTTPS aktivieren. Bei einer anderen Hostingwahl zuerst die Datenschutzerklärung anpassen.
- Es gibt keinen automatischen Deployment-Workflow.
