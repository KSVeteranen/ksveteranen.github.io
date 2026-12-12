# KSVeteranen op GitHub Pages

1. Pak het ZIP-bestand uit. Kopieer **de inhoud** van *KSVeteranen_site* naar de hoofdmap van je lokale clone van `KSVeteranen/ksveteranen.github.io`. Daar staan vervolgens onder meer `index.html`, `_config.yml`, `foto/` en `happening/` naast elkaar.
2. Open GitHub Desktop, controleer de wijzigingen, klik op **Commit to main** en daarna op **Push origin**.
3. Kies op GitHub **Settings → Pages → Deploy from a branch → main → /(root) → Save**. Gebruik de standaard Jekyll-build. Verwijder een bestaand `.nojekyll`-bestand als dat aanwezig is, anders worden de online beeldenlijsten niet opgebouwd.

De clubsite start op `https://ksveteranen.github.io/`. Via **Happening** ga je naar `/happening/`. Daar staan ook de infopagina en de tv-weergave via `/happening/tv.html`.

## Beelden vervangen

| Map | Gebruik |
|---|---|
| `foto/` | Clubhome. De carrousel toont maximaal de eerste 20 beelden op bestandsnaam. |
| `happening/foto/` | Foto’s voor de Happening-carrousel en tv-weergave. |
| `happening/logos/` | Sponsorlogo’s voor de Happening-carrousel en tv-weergave. |

De online versie bouwt de beeldenlijsten opnieuw op bij publicatie. Voor gebruik op je Windows-pc open je lokaal `index.html`. Na lokale wijzigingen kun je **Vernieuw_beeldenlijsten.bat** uitvoeren om beide offline lijsten te vernieuwen. Links naar Facebook, routebeschrijving en het oude wedstrijdverslagenarchief hebben internet nodig.

Bijgesloten zijn 20 startfoto’s voor de clubhome, 102 Happening-foto’s en 10 sponsors. De clubkalender gebruikt voorbeeldwedstrijden en is nog niet aan SportEasy gekoppeld. De oude wedstrijdverslagen zelf zijn niet verhuisd.
