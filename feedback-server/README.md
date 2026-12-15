# Feedback fra Claude i Skærmbillede-tjek

Siden er en ren GitHub Pages-side og kan ikke selv tale med Claude, for så ville API-nøglen ligge åbent i koden.
Derfor ligger der en lille server imellem (`worker.js`, en Cloudflare Worker). Siden sender billedet dertil, serveren
spørger Claude og sender en kort vurdering tilbage. Nøglen ligger kun på serveren.

Elev: sætter billede ind → trykker "Få feedback" → får punkter, der ikke er opfyldt, med det samme.

## Før du slår det til: tre ting, du bestemmer

1. **Persondata (GDPR).** Elevernes billeder sendes til Anthropic via API'et. Tjek med skolens ledelse/databeskyttelsesansvarlige,
   og læs Anthropics vilkår for API-data. Billederne må ikke indeholde navne eller ansigter. Det står også på siden.
2. **Pris.** API'et koster penge pr. billede (typisk få øre). Det er en anden konto end en Claude-abonnement: opret en på console.anthropic.com
   og sæt et **udgiftsloft** på kontoen. Serveren har desuden en grænse pr. dag (`PR_DAG`, standard 400) og pr. minut (`PR_MINUT`).
3. **Kode til eleverne.** Eleverne skriver en kode fra dig første gang. Det forhindrer, at fremmede bruger din konto. Skift koden, hvis den spredes.

## Sæt op (cirka 20 minutter)

1. Opret en gratis konto på cloudflare.com og vælg **Workers & Pages → Create → Worker**. Giv den fx navnet `sea-skaermtjek-feedback`.
2. Tryk **Edit code**, slet eksemplet og indsæt hele indholdet af `worker.js`. Tryk **Deploy**.
3. Gå til **Settings → Variables and Secrets** og tilføj:
   - `ANTHROPIC_API_KEY` (type *Secret*): din nøgle fra console.anthropic.com
   - `ELEVKODE` (type *Secret*): den kode, eleverne skal bruge
   - `ALLOWED_ORIGIN` (almindelig tekst): adressen på din side uden skråstreg til sidst, fx `https://dit-brugernavn.github.io`
   - valgfrit: `PR_DAG`, `PR_MINUT`, `MODEL`
4. Anbefalet: opret et **KV-lager** (Storage → KV → Create) og bind det til workeren med navnet `RATE` (Settings → Bindings).
   Uden det virker grænserne pr. dag og pr. minut ikke.
5. Kopiér workerens adresse (fx `https://sea-skaermtjek-feedback.dit-navn.workers.dev`).
6. Åbn `faelles/config.js` på GitHub og skriv adressen ind: `var FEEDBACK_URL = 'https://…workers.dev';` Gem.
7. Prøv: Skærmbillede-tjek → Mit skærmbillede → sæt et billede ind → Få feedback.

Vil du først se, hvordan det ser ud, kan du skrive `var FEEDBACK_URL = 'demo';`. Så vises et eksempel uden server, og billedet vurderes ikke.

## Sådan virker det

- Billedet formindskes i elevens browser (højst 1568 px, jpeg), så det er hurtigt og billigt.
- Claude får kravene til billedet og skal svare for hvert krav: ok, mangler eller usikker. Rettelserne ("Sådan: …") er dine egne tekster fra siden.
- Billedtekst og konklusion i besvarelsen kan ikke ses på billedet. Det siger siden til eleven, at de selv skal tjekke.
- Claude kan tage fejl. Siden siger, at det er en hjælp og ikke et facit.

## Ret i det

- Hvad Claude lægger vægt på, står i `SYSTEM` øverst i `worker.js`.
- Kravene står i `skaerm-tjek/ui.js` (`KRAV` og `OPG`).
