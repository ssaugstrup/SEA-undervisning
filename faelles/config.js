/* Fælles indstillinger for alle aktiviteter. Ret koden her, så gælder den overalt. */
var NULSTIL_KODE = 'SEA2026';

/* Forslag til eleverne i øvelsesaktiviteterne (Lineære funktioner). Ret tallene her. */
var FORSLAG_FRA = 5;       // efter så mange afsluttede opgaver på samme niveau foreslås det at gå videre
var FORSLAG_STAERKT = 10;  // herfra lyder forslaget kraftigere
var GOD_OPGAVE_MIN = 3;     // en opgave tæller som "god", hvis mindst så mange delopgaver er rigtige første gang (fx 3 af 4)
var NIVEAU_OP_STRIBE = 3;  // så mange gode opgaver i træk giver forslag om et højere niveau

/* Feedback fra Claude i Skærmbillede-tjek.
   Tom = slået fra (knappen vises ikke). 'demo' = viser et eksempel uden at kontakte nogen server.
   Ellers adressen på din feedback-server, fx 'https://sea-skaermtjek-feedback.dit-navn.workers.dev'. Se feedback-server/README.md. */
var FEEDBACK_URL = '';
