# Handleiding website-instellingen – Krom & Stijf

Laatst nagekeken: 22 december 2026 (op de actieve branch `main`).
Dit document is een naslagwerk, geen instellingenbestand. Waarden aanpassen in deze README verandert de website niet.

## 1. Waar moet ik zijn?

| Onderdeel | Bestand / map |
|---|---|
| Clubsite en hoofdpagina, leden, kalender, statistieken, geschiedenis, contact | [index.html](index.html) |
| Clubfoto's op de hoofdpagina | [foto/](foto/) |
| Ploegfoto | [ploegfoto.jpg](ploegfoto.jpg) |
| Individuele portretten | [Leden/](Leden/) |
| Favoriete voetbalclubs | [Clublogos/](Clublogos/) |
| Happening: voorstelling, zes blokken en detailpagina's (vier talen) | [happening/index.html](happening/index.html) |
| Happening: fotocarrousel en sponsors | [happening/photos.html](happening/photos.html) |
| Happening: eenvoudige compatibiliteitsweergave voor oudere tv's | [happening/tv.html](happening/tv.html) |
| Happening: foto's en sponsorlogo's | `happening/Foto/` en `happening/logos/` |
| Wedstrijdinformatie en ledengegevens | Google Sheets / bestaande invoertool |
| Wedstrijdfoto's | `verslagen/<wedstrijd-ID>/` |

### Hoe wijzigen via GitHub?
1. Open het juiste bestand op de branch `main`.
2. Klik op het potloodje (Edit).
3. Zoek de vermelde instelling met Ctrl+F (of de zoekfunctie van je browser/editor). De regelnummers hieronder zijn indicatief: ze schuiven bij volgende wijzigingen.
4. Verander alleen de waarde die je nodig hebt. Behoud aanhalingstekens, komma's, haakjes, puntkomma's en eenheden.
5. Klik op **Commit changes**. Geef een herkenbare omschrijving.
6. Wacht tot GitHub Pages de nieuwe versie publiceert. Vernieuw de site; test op pc en gsm. Controleer bij problemen de publicatie onder Actions en eventueel de browsercache.
7. Maak één wijziging tegelijk. De versiegeschiedenis van het bestand laat zien wat gewijzigd is.

Een seconde is 1000 milliseconden (ms). CSS: `px` = pixels, `vw` = percentage schermbreedte, `vh` = percentage schermhoogte, `1.05` bij scale = 105% (5% groter). Bij `clamp(min, voorkeur, max)` zijn minimum en maximum de grenzen. Regels in `@media` kunnen desktopwaarden op gsm overschrijven.

## 2. Clubsite – hoofdpagina

Bestand: [index.html](index.html).

### Fotocarrousel

| Instelling / zoekterm | Huidige waarde | Wat aanpassen? |
|---|---|---|
| `const intervalMs` (rond regel 1527) | `6100` | Elke 6,1 s een nieuw centraal beeld; bv. `8000` voor rustiger tempo |
| `const transitionMs` | `1200` | Overgang duurt 1,2 s; bv. `1500` voor langzamer bewegen |
| `--photo-zoom-duration` | `intervalMs - transitionMs - 350` | Zoomtijd automatisch afgeleid; 350 ms reserve vóór wissel |
| `transform:scale(1.05)` (2 regels in fotozoom) | 5% zoom | Beide wijzigen naar bv. `1.03` voor 3% |
| `photos.slice(0,20)` (onderaan) | max. 20 foto's | `photos.slice(0,30)` = tot 30 beelden, of verwijder alleen de slice voor alle foto's |
| `--gallery-height:clamp(260px,48vw,470px)` | min. 260, max. 470 px | Hoogte van de hele carrousel op desktop |
| `[50,52,1.288,0,0,1,9]` in `const slots` | centrale foto 128,8% van basismaat | Derde getal aanpassen; bv. `1.20` kleiner, `1.35` groter |
| `.card.photo` | o.a. limieten `55vw,86vh,600px` en `.72` | Max. fotogrootte; verander liever eerst de centrale schaal |
| `--corner-radius:13% / 15%` | afgeronde hoeken | Verklein beide percentages om hoeken minder rond te maken |
| `--rim:clamp(1px,.15vmin,2.5px)` | dikte per gekleurde rand | Grotere waarden = dikkere rood-geel-rode rand |
| `.gallery{height:auto;aspect-ratio:4/3` onder @media | gsm 4:3 | `16/9` voor een breder/lager kader; foto's worden gecropt met cover |
| `mobile-photo-in .4s` | 0,4 s fade op mobiel | bv. `.6s` |

De clubcarrousel toont **alleen foto's**, geen sponsors. Het aantal geselecteerde foto's is momenteel maximaal 20, niet een willekeurige weekselectie. De online beeldenlijst wordt op pad gesorteerd: bestandsnamen bepalen dus de volgorde; de eerste 20 worden gebruikt.

### Algemene opmaak en leden

| Zoekterm | Huidige waarde | Effect |
|---|---|---|
| `.shell{width:min(1440px,96%)` | max. 1440 px, 96% breed | Breedte van de site |
| `.brand-logo` | `clamp(121px,14vw,184px)`; mobiel o.a. 94 px | Grootte clublogo |
| `.watermark` | `opacity:.10`, `rotate(-9deg)`, `width:75vw`; gsm .055 | Transparantie, draaiing en grootte achtergrondlogo |
| `body::after` | rood/gele diagonale gradiënt | Achtergrondstrepen (gevorderd) |
| `.header` / `.matches` | middenkolom max. 820 px; 2 wedstrijdkaders, gap 13 px | Breedte en tussenafstand wedstrijdkaders |
| `.welcome h1` | `clamp(22px,3vw,34px)` | Grootte welkomstitel |
| `.welcome p` | `clamp(16px,2.1vw,24px)` | Grootte welkomstslogan |
| `.nav` | 6 kolommen; op mobiel 2 | Navigatieknoppen |
| `.member-grid` | 3 kolommen; op gsm 2 | Aantal portretten naast elkaar (`repeat(3,...)`) |
| `.member-card img` | `aspect-ratio:1` | Vierkante portretten; cover vult kader |
| `.member-stat-icon` | `clamp(16px,3vw,26px)` | Grootte statistiekicoontjes (breedte én hoogte) |
| `.member-stat strong` | `clamp(.85rem,2.1vw,1.3rem)` | Grootte cijfers |
| `.member-info dt` | `color:#ffda83` | Gele profielrubrieken |
| `.member-info` | `column-gap:12px` | Afstand geboortejaar / lid sinds |
| `.favorite-club-logo` | 25–48 px, gsm 26 px | Grootte favorietenlogo's (width, height én flex-basis aanpassen) |

### Gegevens zonder HTML bewerken
- Google Sheets: tabbladen **Leden**, **Wedstrijden**, **Verslagen**, **Statistieken**. De website leest de gepubliceerde gegevens in. Voor de wedstrijdgerelateerde invoer gebruik je bij voorkeur de bestaande invoertool.
- Een nieuw publiek profielveld toevoegen in Leden: voeg een kolom met een passende titel toe. Ingevulde gewone velden worden automatisch in de profielinfo getoond. Lege velden en herkenbare technische/privévelden worden overgeslagen. Hou privégegevens en PIN's buiten publiek gepubliceerde sheets; een filter op de website is geen toegangsbeveiliging.
- Portret uploaden naar `Leden/` en de exacte bestandsnaam invullen in de kolom Foto; behoud uniek Spelers ID.
- Ploegfoto vervangen: upload als `ploegfoto.jpg` in de hoofdmap.
- Favoriet clublogo: upload transparant PNG, WebP, SVG of JPG naar `Clublogos/`, bijvoorbeeld `FC Barcelona.png`; zet in de sheet `FC Barcelona` (exacte bestandsnaam zonder extensie, hoofdletters en spaties tellen). Ook `Clublogos/FC Barcelona.png` of een directe HTTPS-afbeeldingslink werkt. Niet gevonden? Dan verschijnt de naam. Logo's worden proportioneel geschaald. Snij grote transparante marges vooraf weg.
- Welkomsttekst, contact en vaste geschiedenis: zoek de zichtbare tekst in index.html en pas die aan. Kalender/verslagen en statistieken zelf komen uit Sheets, niet uit de HTML (oude archiefteksten zijn wel vast).
- De MOTM-afteller op de site wordt om de 15 s vernieuwd (`setInterval(updateMotmCountdown, 15000)`). Het echte afsluitmoment wordt door de Google Apps Script-backend bepaald; niet door dit interval. De afgesproken 76 uur is dus geen instelling die je hier kunt wijzigen. Pas stemregels/PIN's niet aan in publieke HTML of publieke Sheets.

## 3. Happening – fotocarrousel en sponsors

Bestand: [happening/photos.html](happening/photos.html). De drie hoofdsleutels staan al samen bovenaan (rond regels 15–21):

```js
const SCHERMMODUS = 'feesttent';
const FOTOS_PER_SPONSOR = 10;
const TOON_INFOKNOP = true;
```

| Instelling | Nu | Alternatieven |
|---|---|---|
| SCHERMMODUS | `'feesttent'` | `'restaurant'` voor rustiger tempo |
| FOTOS_PER_SPONSOR | `10` | `5` = 5 foto's, 1 sponsor; `15` = 15 foto's, 1 sponsor. Gebruik een positief geheel getal |
| TOON_INFOKNOP | `true` | `false` verbergt de teruglink naar de Happening; fullscreenknop wordt hierdoor niet verborgen |

Met 10 foto's per sponsor is de verhouding ongeveer 91% foto's en 9% sponsorvertoningen bij gelijke vertoontijd. De code herhaalt zo nodig foto's of sponsors zodat beide lijsten aan bod komen. Als één van de twee lijsten leeg is, wordt alleen de andere gebruikt.

### Tempo en grootte

| Zoekterm | Huidige waarde | Betekenis |
|---|---|---|
| `const transitionMs = quiet ? 1550 : 1200` | restaurant 1,55 s; feesttent 1,2 s | Overgangstijd |
| `const intervalMs = quiet ? 8500 : 6100` | restaurant 8,5 s; feesttent 6,1 s | Tijd tussen beelden |
| `--photo-zoom-duration` | interval − overgang − 350 ms | Automatische zoomtijd |
| `transform:scale(1.05)` | 5% zoom (2 regels) | Beide gelijk aanpassen |
| `[50,52,1.232,0,0,1,9]` in `const slots` | centrale schaal 1.232 | Derde getal maakt centraal beeld groter/kleiner |
| `.card.photo` | `width:min(var(--photo-width),55vw,86vh)` | Max. fotogrootte |
| `.card.sponsor` | `width:min(var(--card-width),46vw,68vh)` | Max. sponsorformaat; aspect-ratio blijft behouden |
| `Math.min(63, 54 * ratio, 53 * Math.sqrt(ratio))` | berekening per sponsorformaat | Gevorderd: houdt brede/hoge logo's in verhouding |
| `--corner-radius:13% / 15%` | afronding | Hoekafronding |
| `--rim:clamp(1px,.15vmin,2.5px)` | dikte per rand | Rood/geel/rood |
| `.event-logo` | `width:min(24.4375vw,294.6875px,33.0625vh)`; gsm 86 px | Logo linksboven |
| `header{...top:.9%;left:2%;opacity:.75` | marges en transparantie | Positie en zichtbaarheid van het logo |
| `.watermark` | `opacity:.10` / `rotate(-9deg)` | Watermerk |
| `event-photo-in .4s` | 0,4 s | Mobiele fade |

Bij `const slots` zijn de zeven waarden per positie achtereenvolgens x%, y%, schaal, draaihoek, 3D-draaihoek, transparantie (0–1) en laag. Pas bij voorkeur alleen de schaal van het centrale beeld aan; de andere posities vormen samen de bewegingsroute.

### Foto's en sponsors toevoegen/verwijderen
- Plaats foto's in de bestaande Happening-fotomap en sponsors in `happening/logos/`. Let op hoofdletters in de bestandsnaam en map.
- Online genereert GitHub Pages `happening/beelden-online.json` automatisch uit bestanden in de mappen foto en logos (mapcontrole is hoofdletterongevoelig). Gewoon uploaden/verwijderen is voldoende na de publicatie.
- Offline of bij mislukte online manifestaanvraag wordt `happening/beelden.js` gelezen. Bij lokaal gebruik moet die lijst dus ook actueel zijn (bv. met de bestaande lokale generator, indien aanwezig).
- Anders dan de carrousel zijn de sponsorlogo's onderaan de Happening-voorstellingspagina momenteel vast ingesteld (zie §5).
- Wil je een logo overschrijven, behoud dan exact de bestandsnaam. Vernieuw na publicatie; caching kan vertraging geven.

## 4. Happening – oudere tv's

Bestand: [happening/tv.html](happening/tv.html).
Dit is de lichtere compatibiliteitsvariant; wijzigingen aan photos.html gelden hier **niet automatisch**.

| Zoekterm | Nu | Betekenis |
|---|---|---|
| `setTimeout(showNext, 6100)` | 6100 ms | Vertoning per geladen beeld |
| `Math.ceil(photos.length / 10)`, `offset < 10`, `group * 10 + offset` | 10 | Alle drie aanpassen voor dezelfde foto/sponsorverhouding |
| `#screen` | breedte 92%, hoogte 83%, top 52% | Schermvullend fotogebied |
| `#screen img` | max-width/max-height 98% | Afbeeldingslimieten |
| `setTimeout(failed, 12000)` | 12 sec | Maximale wachttijd per te laden foto; alleen wijzigen bij laadproblemen |

De eenvoudige tv-pagina heeft geen 3D-overgangen of zoom. Normaal stuurt de Happening bij herkenbare smart-tv's door naar photos.html; bij ontbrekende CSS-ondersteuning volgt tv.html. Test links apart.

## 5. Happening – voorstellingspagina

Bestand: [happening/index.html](happening/index.html). Dit is de link om naar teams te sturen. `happening/info.html` verwijst door en is niet de inhoudspagina.

### Openingskader met video

| Zoekterm | Nu | Wat aanpassen? |
|---|---|---|
| `const openingVideoSource` (rond regel 118) | `Never%20walk%20alone.mp4` | Vervang video in dezelfde map, of wijzig de bestandsnaam |
| `const openingPoster` | pad naar jpg in assets | Afbeelding die vóór het afspelen zichtbaar is |
| `initOpeningVideo()` → `}},1000)` | na 1 sec | Bv. 2000 voor 2 sec. Autoplay met geluid kan door browser geblokkeerd worden; code probeert dan gedempt en toont bedieningsknop |
| `video.volume=1` | 100% | bv. `0.5` voor 50% |
| `.hero .hero-intro h1` (laatste desktopregel rond 72) | `clamp(24px,4.05vw,56px)` | Titelgrootte; aparte regels voor tablet/gsm |
| `.hero-story` | `clamp(105px,11.9vw,167px) minmax(0,1fr)` | Breedte logo naast tekst |
| `.hero-story .hero-logo` | max-height 215 px | Hoogte logo |
| `.hero .hero-copy` (rond regel 82) | `width:min(60%,820px)`; tablet 64%; gsm 100% | Breedte tekstgebied |
| `.hero{grid-template-columns:...` binnen @media min-width 701px | `35fr 16.282fr 48.718fr` | Video beslaat kolommen 2 en 3, samen 65% van de breedte. Eerste waarde bv. 30 voor circa 70% als resterende waarden samen 70 zijn |
| `.hero-video::after` in die desktopregel | donkere gradient over video | Leesbaarheid van de overlappende tekst |
| `.hero-video video` | `object-fit:cover` (mobiel contain) | cover vult het kader, contain toont alles met mogelijke lege randen |

### Hoofdblokken en algemene stijl

| Zoekterm | Nu | Effect |
|---|---|---|
| `.grid` | 3 kolommen, gsm 2 kolommen | Hoofdblokken naast elkaar |
| `.card .visual` | `height:clamp(118px,15vw,184px)`; gsm `clamp(99px,27vw,160px)` | Hoogte foto's boven de kaarten |
| `.card .visual img` | cover; regio-kaart contain | Bijsnijden van foto’s / kaart volledig tonen |
| `.card .copy` | padding 14 px, gap 7 px | Binnenruimte van blokken |
| `.enter` | animatie .24 s | Subtiele animatie bij doorklikken |
| `.shell` | max. 1440 px, 96% breed | Paginaformaat |
| `:root` | `--gold:#ffda83`, `--red:#a82b2d` enz. | Hoofdkleuren |
| `.poster-grid` | 4 kolommen, gsm 2 | Afficheminiaturen |
| `.region-map` | max-width 950 px; zoomed min. 1200 px | Regiokaart |
| `.region-club-row img` | 44 × 44 px | Regioclublogo's |

### Foto's per inhoudsblok
Zoek `const selectedPhotos=` (rond regel 102). Dit is een lange JSON-achtige regel met de 24 gekozen foto's.
Voor gewone foto's pas je de bijbehorende URL aan, bijvoorbeeld `"url":"Foto/028%20FOT0.jpg"`. Gebruik de juiste hoofdletters en %20 voor spaties. `code` is de interne foto-ID, geen zelfstandig bestand. De velden met `prototype` verwijzen naar de afbeeldingen in `IMAGES` via `IMG`; de kaart en practical-info illustratie zijn momenteel ingesloten beelden. Vervang zo nodig de betreffende vermelding door een URL naar een nieuw geüpload beeld. Nummerbadges zijn uitgeschakeld (`photoBadge` geeft een lege string terug).

| Slot | Onderdeel | Huidige foto/bron |
|---|---|---|
| 001 | Football | F028 |
| 002 | Beyond Football | F024 |
| 003 | International Teams | F117 |
| 004 | Plan Your Tour | F018 |
| 005 | Memories & Moments | F085 |
| 006 | About Krom & Stijf (hoofdblok) | F054 |
| 007 | 11-a-side kaart | P13 |
| 008 | 5-a-side kaart | F050 |
| 009 | Live Music kaart | F024 |
| 010 | Shakedown kaart | P11 |
| 011 | BBQ kaart | F115 |
| 012 | Countries & friendships | F027 |
| 013 | Previous editions | F120 |
| 014 | Practical information | TRAVEL2027 |
| 015 | Discover the region | REGION2027 |
| 016 | 11-a-side detail | F035 |
| 017 | 5-a-side detail | F083 |
| 018 | Live Music detail | F084 |
| 019 | Shakedown detail | F057 |
| 020 | BBQ detail | P06 |
| 021 | Countries detail | F045 |
| 022 | Previous editions detail | F043 |
| 023 | About Krom & Stijf detail | F054 |
| 024 | Football with a purpose detail | F018 |

### Inhoud, cijfers, programma, talen en vaste sponsors
- `const T=` (rond regel 89) bevat de teksten per taal: nl, fr, en, de. Zoek op een zichtbare tekst of sleutel, bv. `heroShort`, `heroClosing`, `aRegistration`, `partyProgramme`. Wijzig alle vier vertalingen als de inhoud verandert; let op dat de vertaalobjecten geldige syntax behouden.
- `const sections` bepaalt volgorde van de zes hoofdblokken en hun subblokken.
- `const stats=` geeft momenteel 166 teams, 10 landen en €100,000+ weer plus aftelling. Deze cijfers zijn vaste inhoud, geen live telling.
- `Date.parse('2027-05-05T00:00:00+02:00')` in render bepaalt de afteldatum. Wijzig bij een volgende editie ook datums in alle talen en de juiste tijdzone.
- `case 'eleven'` en `case 'five'` bevatten vaste feiten zoals 2 × 30 min, 3 velden, donderdag 13u en max. 24 teams. Controleer bij wijziging ook de vertaalde teksten.
- Voor praktische info: zoek `case 'practical'` (adressen, hotels, contact) en de vertaalvelden.
- `historicalTeams`, `archivedActs`, `archivePosters`, `regionClubs` en `regionGuide` bevatten historiek, oude affiches, muziek en regio-info. Wijzigen vraagt meer zorg: afbeeldingen/vertalingen en lijststructuur moeten kloppen.
- **Vaste sponsors onderaan de pagina:** de footer in `function render` gebruikt `Array.from({length:10},...)`, de namenlijst en `image(i+15,...)`. Dit is gekoppeld aan de arrays IMAGES en IMG; nieuwe sponsorlogo's in de logos-map verschijnen daar dus niet vanzelf. Wijzig dit alleen als je de afbeeldingsindexen mee aanpast. De sponsorgrootte kan wel eenvoudig met `.sponsors div` (10% breed, min. 70 px, hoogte 53 px) en `.sponsors img` (max-height 39 px); mobiel 43 px kader en 31 px logo.

## 6. Wat kan ik het gemakkelijkst zelf beheren?

**Zonder code:** ledengegevens via Sheets, wedstrijdinvoer, foto's, portretten, favoriete clublogo's, Happening-foto's/sponsorbestanden uploaden of vervangen. 

**Eenvoudige instellingen:** SCHERMMODUS, FOTOS_PER_SPONSOR, TOON_INFOKNOP, intervalMs, transitionMs, schaal en zoom, hoogte/breedte van logo's en kaarten.

**Met extra aandacht:** vaste inhoud en vier talen, foto-slotmapping, tv-variant, sponsorfooter, geavanceerde CSS en Apps Script. Wijzig geen koppelingen naar Sheets of backend zonder te weten wat ze doen.

### Idee voor later
De vaak gebruikte waarden staan nu verspreid in meerdere HTML-bestanden. Een apart centraal instellingenbestand, bijvoorbeeld `instellingen.js`, zou beheer nog eenvoudiger maken en de gewone Happening-carrousel en tv-variant gelijk kunnen houden. Dit is nog niet geïmplementeerd.

### Nuttige links
- [Clubwebsite](https://ksveteranen.github.io/)
- [Happening – presentatie](https://ksveteranen.github.io/happening/index.html)
- [Happening – carrousel](https://ksveteranen.github.io/happening/photos.html)
- [Happening – tv](https://ksveteranen.github.io/happening/tv.html)
