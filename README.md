# DOPE & NEW // 2026 — Wrapped

Een Wrapped-achtig jaaroverzicht van onze gedeelde Spotify-playlist
[✨ DOPE & NEW // 2026 ✨](https://open.spotify.com/playlist/16DlhbHwuDznIiZB628cBd),
gebouwd met Vue 3 en Vite.

## Lokaal draaien

```bash
pnpm install
pnpm dev
```

## Data aanpassen

Alle statistieken worden berekend uit de bestanden in `src/data/`:

- `tracks.json` — alle nummers (titel, artiesten, wie hem toevoegde, datum, duur, explicit, genre).
  `approxDate: true` betekent dat Spotify alleen "x weken geleden" liet zien.
- `contributors.json` — weergavenaam, persona en kleur per bijdrager.
- `playlist.json` — naam, link, aantal saves en de datum van de momentopname.

Genres zijn met de hand ingedeeld op basis van de artiest, Spotify geeft ze niet bij een playlist.

## Hosten op GitHub Pages

1. Maak een lege repo aan op GitHub, bijvoorbeeld `dope-and-new-wrapped`.
2. Zet de workflow op z'n plek (eenmalig):
   ```bash
   mkdir -p .github/workflows && mv deploy.yml .github/workflows/deploy.yml
   ```
3. Push dit project naar de `main`-branch:
   ```bash
   git init -b main
   git add .
   git commit -m "DOPE & NEW 2026 Wrapped"
   git remote add origin git@github.com:<gebruiker>/dope-and-new-wrapped.git
   git push -u origin main
   ```
4. Zet in de repo onder **Settings → Pages** de **Source** op **GitHub Actions**.

De workflow in `.github/workflows/deploy.yml` bouwt de site bij elke push naar `main`
en publiceert hem op `https://<gebruiker>.github.io/dope-and-new-wrapped/`.
