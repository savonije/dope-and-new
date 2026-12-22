# DOPE & NEW // 2026 — Wrapped

Wrapped-achtig jaaroverzicht van de gedeelde Spotify-playlist
"✨ DOPE & NEW // 2026 ✨" (eigenaar Kevin, 9 saves):
https://open.spotify.com/playlist/16DlhbHwuDznIiZB628cBd

Vue 3 + Vite + Tailwind CSS v4, statische site, bedoeld voor GitHub Pages. Taal van de site: Nederlands.

## Status (16 december 2026)

- Project is opgezet, `npm run build` slaagt, getest op desktop (1280px) en mobiel (390px).
- Nog niet in git en nog niet gepusht.
- **Nog te doen voor de eerste push:**
  1. `deploy.yml` staat in de root omdat de vorige sessie niet in `.github/` mocht schrijven.
     Verplaatsen: `mkdir -p .github/workflows && mv deploy.yml .github/workflows/`
  2. `node_modules/` en `dist/` zijn in een Linux-VM gebouwd. Op de Mac eerst `npm ci` draaien.
  3. Repo aanmaken op het **persoonlijke** GitHub-account (niet 23G), pushen naar `main`,
     en in Settings → Pages de Source op "GitHub Actions" zetten.

## Commando's

- `npm ci` / `npm install`
- `npm run dev` — lokale devserver
- `npm run build` — productiebuild naar `dist/`
- De site mag niet vindbaar zijn: `index.html` heeft `<meta name="robots" content="noindex, …">`. Voeg geen
  `robots.txt` met `Disallow` toe: dan leest Google de noindex niet en kan de URL alsnog (zonder inhoud) in de index komen.
- `vite.config.js` gebruikt `base: './'`, zodat de build op elk subpad werkt (`<user>.github.io/<repo>/`).
- GitHub Pages cachet `index.html` 10 minuten. Een inline script in `index.html` haalt de live HTML op zonder cache
  en herlaadt één keer als die naar een nieuwere bundel wijst. Afbeeldingen staan in `src/assets/img/` en krijgen
  via `imgUrl()` (stats.js) een hash in hun naam, dus ook een vervangen foto is na een deploy direct zichtbaar.
- Afbeeldingen zijn WebP op hooguit 2× hun weergavegrootte (hoezen ~480–500px, foto's ~480px):
  `cwebp -q 80 -m 6 -resize 500 0 in.jpeg -o uit.webp`. Elk bestand in `src/assets/img/` komt via de glob in de build, laat er dus geen originelen staan.

## Structuur

```
src/
  data/
    tracks.json        # 167 nummers, de bron van alle statistieken
    contributors.json  # per bijdrager: label, persona, kleur, foto (bestandsnaam in src/assets/img/; zonder foto toont de kaart de eerste letter)
    playlist.json      # naam, url, nextUrl + nextCover (playlist van volgend jaar en hoes in src/assets/img/, op de laatste kaart), saves, snapshotdatum, jaar
  stats.js             # buildStats(): rekent alles uit tracks.json; fmtDuration, fmtDate
  App.vue              # SlideDeck: 8 vaste slides + per bijdrager een PersonSlide, dan TrackList + footer
  components/
    SlideDeck.vue      # horizontale scroll-snap deck, pijltoetsen, voortgangsbolletjes; zet class `in` op de kaart in beeld (start animaties); na 5 s op kaart 1 een "peek"-nudge; slepen met de muis op desktop
    Slide.vue          # wrapper per kaart (props bg, ink; slot #deco voor blobs, afgeknipt zodat de kaart niet horizontaal scrollt)
    Bars.vue           # geanimeerde horizontale balken ([label, n] of [label, n, parts] met parts = [{ label, color, n }] voor een opgedeelde balk), gebruikt door Genre- en PersonSlide
    Fireworks.vue      # canvas-vuurwerk op de OutroSlide: ~5 s show zodra de kaart voor 60% in beeld is, rAF stopt daarna; niets bij prefers-reduced-motion
    TrackList.vue      # tabel met zoeken, filter op persoon/genre, sorteren
    slides/            # Intro, Time, Share, Genre, Artist, Person (×7), Timeline, Record, Outro
  style.css            # Tailwind: @theme (kleuren bg-green/pink/blue/lime/orange/yellow/ink/dark, font Bricolage Grotesque,
                       # breakpoint xs = 560px, keyframes drift/peek/turn/playhead), variant in-view:, utility blob, base-stijlen voor h1–h3
```

## Styling

- Alles is Tailwind-utilities in de templates; er zijn geen `<style>`-blokken.
- `in-view:` geldt binnen de kaart die in beeld is (SlideDeck zet daar class `in`). Zo starten de balk- en onthulanimaties.
- Vertraging per element via `--d` en `in-view:delay-(--d)`, niet via een inline `transitionDelay`: die geldt ook bij het
  verlaten van de kaart, waardoor het terugzetten wacht en de data blijft staan als je snel terugswipet.
- Gebruik voor tekst pixelmaten (`text-[14px]`) in plaats van `text-sm`/`text-xl`: die presets zetten ook een eigen
  regelhoogte, terwijl de layout rekent met de overgeërfde 1,45. Kleine verschillen tellen op mobiel op, waar elke kaart zonder scrollen moet passen.

## Dataschema `tracks.json`

```json
{
  "pos": 1,                      // positie in de playlist (1..167)
  "id": "39sGDx9LdItlrMKBNl1JkL", // Spotify track-ID, voor de link in de nummerlijst
  "title": "solo",
  "artists": ["Fred again..", "Blanco"],
  "addedBy": "Kevin",            // Spotify-weergavenaam van wie het nummer toevoegde
  "addedAt": "2025-12-23",       // ISO-datum
  "approxDate": false,           // true = Spotify toonde alleen "x weeks/days ago"
  "duration": 292,               // seconden
  "explicit": true,
  "genre": "House & Techno"      // handmatig toegekend, zie hieronder
}
```

## Hoe de data verzameld is (en de valkuilen)

- Uitgelezen op 16-12-2026 uit de webspeler (open.spotify.com, niet ingelogd) door de DOM te scrapen.
  De tracklist is gevirtualiseerd: er moest gescrold worden en rijen werden verzameld per positie.
- **Alleen de grid met `aria-label` = playlistnaam telt.** Onder de playlist staat een tweede grid
  "Recommended based on what's in this playlist" (10 nummers). Die zijn GEEN onderdeel van de playlist.
- Bijgewerkt op 22-12-2026 (pos 162–167 erbij). Bestaande rijen houden hun opgeschoonde titel en artiesten; alleen datums zijn bijgewerkt.
- `approxDate`: posities 144 en 146–160 hebben een geschatte datum, omdat Spotify alleen "x weeks/days ago" toonde.
  Spotify rondt weken af (12 dagen = "2 weeks ago") en toont na ruim 4 weken de exacte datum; een latere meting kan schattingen dus vervangen.
  Maandtotalen kloppen, de dag niet per se. `stats.js` sluit `approxDate`-nummers uit bij "drukste dag".
- **Naamgelijkenis:** de Nederlandse rapper Kevin heet in de data gewoon `"Kevin"`, net als bijdrager/eigenaar `"Kevin"`.
  Dat botst niet: artiesten (`artists`) en bijdragers (`addedBy`) worden nergens door elkaar gebruikt. Alle 8 nummers van de rapper zijn toegevoegd door Stefan en Rob.
- "Ye" en "Kanye West" stonden in Spotify als twee artiesten op dezelfde nummers; in de data staat alleen "Ye".
  "Grand Theft Auto VI" (als artiest bij pos 148) is weggelaten.
- Weergavenamen in `contributors.json`: `wilnoordhof` → "wilnoordhof", `bartwestera86` → "Bart",
  `Andy Tazelaar` → "Andy", `Stefan van Veelen` → "Stefan", `Rob Westera` → "Rob".

## Genres

Spotify toont geen genres bij een playlist. Elk nummer heeft handmatig één van deze buckets gekregen,
op basis van kennis van de artiest:

House & Techno · Hardstyle & Hardcore · Nederlandse hiphop & pop · Melodic & Chill · Indie, Rock & Alt ·
EDM & Dance · Hiphop & Rap · Bass & Dubstep · Drum & Bass · Soul, Funk & R&B · Latin & Dancehall · Overig

Onzekere toekenningen (gok, controleren): Le P (5), NM (15), De Nachtwacht (13), Jack Shore (36),
DRAY (51), STRAENGE (56), civilian (86), COSMOS JONES (102), JOHN MERXIA (105), DaLu JaVa (111),
Subsurface (112), Astral Weeks (156), OBS (160), Lamme Frans (27), Outsiders & Zany (96),
Johannes Schuster (142), Dimension/Ben Nicky (82), Hardwell & Carston (164). `山口 直子 – UNBROKEN WRATH` (77) staat op "Overig".
Genre wijzigen = alleen het veld `genre` in `tracks.json` aanpassen.

## Kernstatistieken (snapshot)

`stats.js` telt alleen nummers die in `playlist.year` zijn toegevoegd. Het ene nummer uit december 2025
("solo", Fred again.., door Kevin) staat wel in `tracks.json` maar telt nergens mee, ook niet in de nummerlijst.

166 nummers · 8 u 44 min · gem. 3:10 · 254 unieke artiesten (220 één keer) · 104 samenwerkingen ·
35 explicit. Bijdragers: Kevin 67, Stefan 51, wilnoordhof 34, Rob 7, Lorenz 5, Bart 1, Andy 1.
Top-artiesten: Kevin 8, Tame Impala 5, Kybba 4, Coone/Gorillaz/Skrillex/Joy Anonymous/Tamaraebi 3.
Piekmaand november (32). Drukste exacte dag: 4 jan 2026 (9).

## Teksten die NIET uit de data komen

Als de data verandert, kloppen deze mogelijk niet meer:
- `TimelineSlide.vue`: "tot die ene week in november" en de kop gaan ervan uit dat de piek in november valt (aantallen en naam bij de piekweek komen wel uit de data).
- `GenreSlide.vue`: kop "… wint, nipt. … zit erop." (namen komen uit de data, "nipt" niet).
- `ShareSlide.vue`: "zit hem op de hielen".
- `RecordSlide.vue`: "een blues-oudje van" bij het kortste nummer.
- `OutroSlide.vue`: kop "Van gabber tot Gorillaz."
- `ArtistSlide.vue`: de plot twist toont alleen als bijdrager "Kevin" geen nummer van artiest "Kevin" toevoegde.
- `ArtistSlide.vue`: de albumhoes bij #1 komt uit de map `covers` (artiestnaam → afbeelding); een nieuwe #1 zonder entry toont geen hoes.
- Persona's in `contributors.json` zijn handmatig gekozen.
- `public/og.jpg` (linkpreview in WhatsApp e.d., 1200×630) heeft de aantallen als vaste tekst in het plaatje.
  De `og:`-tags in `index.html` gebruiken absolute URL's naar `savonije.github.io/dope-and-new/`.

## Data opnieuw ophalen

Open de playlist in Chrome en voer in de console uit (scrolt de lijst en verzamelt rijen):

```js
const rows = {}
const sc = [...document.querySelectorAll('div')].find(d => d.scrollHeight > d.clientHeight + 500 &&
  /auto|scroll/.test(getComputedStyle(d).overflowY) && d.querySelector('[data-testid="tracklist-row"]'))
sc.scrollTop = 0; await new Promise(r => setTimeout(r, 800))
const grab = () => {
  const g = [...document.querySelectorAll('[role="grid"]')].find(g => g.getAttribute('aria-label')?.includes('DOPE'))
  g.querySelectorAll('[data-testid="tracklist-row"]').forEach(r => {
    const c = [...r.querySelectorAll('[role="gridcell"]')]; if (c.length < 6) return
    const t = r.querySelector('[data-testid="internal-track-link"]')
    rows[c[0].innerText.trim()] = { pos: +c[0].innerText.trim(), id: t?.getAttribute('href')?.split('/track/')[1], title: t?.textContent,
      artists: [...c[1].querySelectorAll('a[href*="/artist/"]')].map(a => a.textContent),
      album: c[2]?.innerText.trim(), addedBy: c[3]?.innerText.trim(), added: c[4]?.innerText.trim(),
      duration: c[5]?.innerText.trim(), explicit: !!c[1].querySelector('[aria-label="Explicit"]') }
  })
}
for (let i = 0; i < 90; i++) { grab(); sc.scrollTop += 350; await new Promise(r => setTimeout(r, 250)) }
grab(); copy(JSON.stringify(Object.values(rows).sort((a, b) => a.pos - b.pos)))
```

Daarna omzetten naar het schema hierboven: datum parsen, duur naar seconden, `Kevin` (artiest) blijft `Kevin`,
`genre` en `approxDate` toevoegen. Bestaande genres per titel+artiest hergebruiken.
De Spotify-DOM (testids, aria-labels) kan veranderen; controleer daarom eerst of het aantal rijen gelijk is aan het aantal nummers in de playlist.

## Ideeën voor vervolg

- Genres automatisch ophalen via de Spotify Web API (artist-endpoint, vereist een eigen app en client credentials).
  Spotify geeft voor veel artiesten geen of weinig genres, dus houd de handmatige buckets als fallback.
- Deelbare afbeelding per kaart (bijv. met html-to-image) voor in de groepsapp.
- Een jaar-switcher, zodat er een 2027-versie naast kan.
