# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primär die Spieler:innen der eigenen D&D-Runde, die „Raiders of the Serpent Sea“ spielt. Dazu kommen Freunde und Bekannte, denen jemand aus der Runde den Link schickt. Ein öffentliches Fremdpublikum (andere Spielleitungen, Fans) ist ausdrücklich nicht die Zielgruppe.

Typische Situationen:

- Vor der nächsten Session den letzten Vers lesen, um wieder in die Geschichte reinzukommen.
- Später zurückblättern, was die Gruppe erlebt hat.

## Product Purpose

dndaux.de ist das Kampagnen-Archiv der Runde. Die Seite hält die Kampagne Session für Session in Prosa fest, damit niemand den Faden verliert und die gemeinsame Geschichte langfristig erhalten bleibt. Erfolg heißt: Vor einer Session reicht ein Blick auf den letzten Vers, und auch Monate später lässt sich nachvollziehen, wer wer war und was passiert ist.

## Positioning

Die Seite ist die erzählte Chronik genau dieser Gruppe in der Welt von Grimnir, auf Deutsch, von der Runde selbst geschrieben. Die Glossar-Tooltips verknüpfen jede Erwähnung von Personen, Orten und Klans automatisch mit dem gemeinsamen Wissensstand der Gruppe.

## Operating Context

- **Inhaltsarten:**
  - **Vers** (Kategorie `verse`, Seite „Saga“): Spielbericht pro Session, chronologisch nummeriert.
  - **Einklang** (Kategorie `stories`, Seite „Geschichten“): Zwischengeschichten bzw. Lore-Texte aus dem Kampagnenband, meist als Zitat-Block.
  - **Glossar:** Begriffe mit Kurzdefinition, optionalem Langtext, Typ, Bild und Alt-Text.
- **Rollen:**
  - Die Spielleitung (Repo-Owner) schreibt die Einklänge und pflegt das Glossar.
  - Ein Spieler schreibt die Vers-Recaps und reicht sie als Pull Request ein (z. B. „recap 31“).
  - Spieler:innen liefern nur Post-Inhalte und Bilder. Glossar und Struktur gehören der Spielleitung.
- **Workflow:** Geschrieben wird in Markdown, wahlweise über Sveltia CMS (`admin/`). Beim Push auf `main` verlinkt GitHub Actions die Glossar-Begriffe automatisch (`rake glossary:autolink`), danach baut Jekyll die Seite und deployt sie auf GitHub Pages. Die Quelldateien bleiben dabei frei von Liquid.
- **Rhythmus:** Neue Verse und Einklänge erscheinen etwa alle zwei Wochen, jeweils passend zur Session.

## Capabilities and Constraints

- Jekyll 3.10 über das `github-pages`-Gem. Im Safe Mode laufen keine eigenen Plugins, `_plugins/` ist toter Code.
- Das Remote-Theme ist aktuell `sylhare/Type-on-Strap` mit Anpassungen in `_sass/custom.scss` und eigenen Layouts in `_layouts/`. Ob das Theme bleibt, ist nicht festgelegt.
- Die Glossar-Tooltips laufen ausschließlich über `_includes/glossary_tooltip.html` und das Rake-Autolink im CI. Pro Post wird jeder Begriff nur beim ersten Vorkommen verlinkt.
- Die Glossar-Typen sind auf `_data/allowed_types.yml` beschränkt (Ereignis, Gegenstand, Gruppe, Klan, Legende, Ort, Person, Rang, Schiff, Spielercharakter, Vanir, Volk). Ein Pre-Commit-Hook prüft das.
- Sprache: ausschließlich Deutsch, auch für UI-Strings (`_data/language.yml`).
- Domain: `dndaux.de`.

## Brand Commitments

- Seitentitel „Raiders of the Serpent Sea“, Untertitel „Abenteuer in kalten Gewässern“.
- Vokabular der Seite: „Vers“ für Spielberichte, „Einklang“ für Zwischengeschichten, „Saga“ und „Geschichten“ als Übersichten, „Schicksalsträger“ für die Heldengruppe.
- Ton: nordisch-erzählerisch, in der Vergangenheitsform, ernst und atmosphärisch.
- Die Heldengruppe auf der Über-Seite: Bjørn Lutaskr, Kudrun Wulfrun, Ove Ingalfaskr, Rekja Aldyhnloke, jeweils mit Runen-Paaren.

## Evidence on Hand

- 33 Vers-Posts und 31 Geschichten-Posts in `_posts/` (Stand Dezember 2026).
- 98 Glossar-Einträge in `_data/glossary.yml`.
- 62 Bilder in `assets/images/`, davon 35 Post-Bilder in `assets/images/posts/`. Dazu kommen Header-Bilder (`header.jpg`, `about-header.jpg`, `glossary-header.jpg`) und Porträts zu Glossar-Einträgen.
- Das Feature-Bild der Glossar-Seite wird extern von alphacoders.com geladen. Lizenz und Herkunft sind nicht dokumentiert.
- Es gibt keine Testimonials, Statistiken oder sonstigen Belege für Außenwirkung, und es sollen auch keine erfunden werden.

## Product Principles

1. **Erzählung zuerst:** Die Seite dient dem Lesen der Geschichte. Alles andere tritt hinter den Text zurück.
2. **Schnell wieder drin:** Der neueste Vers und der Weg zum vorherigen müssen ohne Suchen erreichbar sein.
3. **Gemeinsames Gedächtnis:** Namen, Orte und Klans bleiben über das Glossar konsistent und nachschlagbar.
4. **Schreiben ohne Technik:** Autor:innen schreiben reines Markdown, die Verlinkung übernimmt das CI.
5. **Für die Runde gemacht:** Entscheidungen orientieren sich an der Gruppe und ihren Freunden, Reichweite spielt keine Rolle.
