/* ---- Indstillinger ---- */
/* Koden til at nulstille ligger i faelles/config.js (NULSTIL_KODE). */
/* Skrivemåde for funktionen. Eleverne må gerne skrive y = eller f(x) =, begge dele bliver læst. */
var FN = 'f(x)';

/* ---- Aktiviteter. Hver aktivitet har en teoriside (første fane) og en eller flere opgaver (faner).
   Tilføj en ny opgave til en aktivitet ved at kopiere en linje i "opgaver".
   niveauer:false fjerner niveauvalget på den opgave.
   SKABELON til ny opgave: {id:'ny', fane:'Fanetekst', titel:'Overskrift', beskrivelse:'Kort tekst', gen:genNavn, niveauer:true},
   SKABELON til ny aktivitet: {id:'ny', titel:'Titel', kort:'Kort beskrivelse', teori:{sektioner:[{h:'Overskrift',p:['Punkt 1','Punkt 2']}], eksempel:null}, opgaver:[ ... ]}
   teori.eksempel: {graf:{a:2,b:1,punkter:[]}, tekst:'Tekst under grafen'} eller null   ---- */
var AKTIVITETER = [
  {id:'afl_ab', titel:'Aflæs a og b', kort:'Aflæs skæringen med y-aksen (b) og hældningen (a) på en graf.',
   teori:{sektioner:[
     {h:'Den lineære funktion',p:[
       'En lineær funktion har forskriften f(x) = ax + b.',
       'Grafen er en ret linje.',
       'f(x) er den y-værdi, man får, når man sætter x ind. f(3) betyder: y-værdien, når x = 3.']},
     {h:'b er startværdien',p:[
       'b er det tal, hvor grafen skærer y-aksen. Det er der, hvor x = 0, så f(0) = b.',
       'Skærer grafen y-aksen over x-aksen, er b positiv. Under x-aksen er b negativ.']},
     {h:'a er hældningen',p:[
       'a fortæller, hvor meget f(x) ændrer sig, når x bliver 1 større.',
       'Gå 1 til højre på linjen. Går du op, er a positiv. Går du ned, er a negativ.',
       'Er a en halv (fx 0,5), kan du gå 2 til højre og dele med 2.']},
     {h:'Voksende og aftagende',p:[
       'a > 0: funktionen er voksende (linjen går op mod højre).',
       'a < 0: funktionen er aftagende (linjen går ned mod højre).',
       'a = 0: funktionen er konstant (linjen er vandret).']}],
    eksempel:{graf:{a:2,b:1,punkter:[]},tekst:'Eksempel: f(x) = 2x + 1. Linjen skærer y-aksen i 1, så b = 1. Går man 1 til højre, går man 2 op, så a = 2. Funktionen er voksende.'}},
   opgaver:[{id:'ab', fane:'Aflæs a og b', titel:'Aflæs a og b', beskrivelse:'Aflæs skæringen med y-aksen (b) og hældningen (a) på en graf.', gen:genAflaesAB, niveauer:true}]},

  {id:'afl_fs', titel:'Aflæs funktionsforskrift', kort:'Aflæs grafen, skriv forskriften og brug den til at beregne.',
   teori:{sektioner:[
     {h:'Skriv forskriften',p:[
       'Aflæs først b (skæring med y-aksen) og a (hældningen).',
       'Skriv så f(x) = ax + b med tallene sat ind.',
       'Er a = 1, skriver man f(x) = x + b. Er a = −1, skriver man f(x) = −x + b.',
       'Er b negativ, skriver man fx f(x) = 2x − 3 (ikke 2x + (−3)).']},
     {h:'Beregn f(k)',p:[
       'Sæt tallet k ind på x’s plads, og regn ud.',
       'Eksempel: f(x) = 2x + 1 giver f(4) = 2 · 4 + 1 = 9.']},
     {h:'Find x, når f(x) er givet',p:[
       'Sæt forskriften lig med tallet, og løs ligningen.',
       'Eksempel: 2x + 1 = 9 giver 2x = 8, så x = 4.']},
     {h:'Skæring med x-aksen',p:[
       'Grafen skærer x-aksen, når f(x) = 0.',
       'Løs ax + b = 0. Det giver x = −b / a.',
       'Eksempel: 2x + 1 = 0 giver x = −0,5.']},
     {h:'Ligger et punkt på grafen?',p:[
       'Punktet (p, q) ligger på grafen, hvis f(p) = q.',
       'Sæt x = p ind i forskriften, og se, om du får q.']}],
    eksempel:{graf:{a:-1,b:3,punkter:[]},tekst:'Eksempel: Linjen skærer y-aksen i 3, og går 1 ned, når man går 1 til højre. Så b = 3 og a = −1, og forskriften er f(x) = −x + 3.'}},
   opgaver:[{id:'fs', fane:'Aflæs forskrift', titel:'Aflæs funktionsforskrift', beskrivelse:'Aflæs grafen, skriv forskriften og brug den til at beregne.', gen:genAflaesFS, niveauer:true}]},

  {id:'skriv_fs', titel:'Skriv forskrift til grafen', kort:'To punkter er markeret. Aflæs dem, beregn a og b og skriv forskriften.',
   teori:{sektioner:[
     {h:'To punkter fastlægger linjen',p:[
       'Aflæs koordinaterne til to punkter på grafen: A(x₁, y₁) og B(x₂, y₂).',
       'I et punkt skriver man først x (vandret), så y (lodret).']},
     {h:'Beregn a',p:[
       'a = (y₂ − y₁) / (x₂ − x₁), altså ændring i y delt med ændring i x.',
       'Brug samme rækkefølge foroven og forneden (B minus A i begge).']},
     {h:'Beregn b',p:[
       'Sæt a og et af punkterne ind i f(x) = ax + b.',
       'Det giver b = y₁ − a · x₁.']},
     {h:'Skriv og kontroller',p:[
       'Skriv f(x) = ax + b med tallene sat ind.',
       'Kontrol: Sæt det andet punkts x ind. Giver det punktets y?']}],
    eksempel:{graf:{a:2,b:1,punkter:[{navn:'A',x:1,y:3},{navn:'B',x:3,y:7}]},tekst:'Eksempel: A(1, 3) og B(3, 7). a = (7 − 3) / (3 − 1) = 2. b = 3 − 2 · 1 = 1. Forskriften er f(x) = 2x + 1.'}},
   opgaver:[{id:'punkter', fane:'Skriv forskrift', titel:'Skriv forskrift til grafen', beskrivelse:'To punkter er markeret. Aflæs dem, beregn a og b og skriv forskriften.', gen:genSkrivFS, niveauer:true}]},

  {id:'tekst_fs', titel:'Forskrift ud fra tekst (trin 6)', kort:'Find a og b i en tekst, opstil funktionen og brug den.',
   teori:{sektioner:[
     {h:'Find ud af, hvad x og f(x) er',p:[
       'Læs, hvad x står for (fx antal kilometer) og hvad f(x) står for (fx prisen).']},
     {h:'b er startværdien',p:[
       'b er det, der er, når x = 0.',
       'Typiske ord: startgebyr, grundbeløb, fra start, har i forvejen.']},
     {h:'a er ændringen pr. enhed',p:[
       'a er det, f(x) ændrer sig med, når x bliver 1 større.',
       'Typiske ord: pr., hver, for hver.',
       'Falder størrelsen (fx der tappes vand ud), er a negativ.']},
     {h:'Opstil og brug forskriften',p:[
       'Skriv f(x) = ax + b.',
       'Beregn f(k): sæt k ind på x’s plads.',
       'Find x, når f(x) er givet: løs ligningen ax + b = tallet.',
       'Tjek, om svaret giver mening i sammenhængen, og husk enheden.']}],
    eksempel:null},
   opgaver:[{id:'tekst', fane:'Forskrift fra tekst', titel:'Forskrift ud fra tekst (trin 6)', beskrivelse:'Find a og b i en tekst, opstil funktionen og brug den.', gen:genTekst, niveauer:true}]},

  {id:'stykvis', titel:'Stykvise funktioner (trin 7)', kort:'Funktioner med flere regler: aflæs spring, opstil Hvis(…) og sammenlign tilbud.',
   teori:{sektioner:[
     {h:'Én funktion, flere regler',p:[
       'En stykvis funktion har forskellige forskrifter i forskellige intervaller. Hvert stykke er en lineær funktion ax + b.',
       'Eksempel: Prisen på en taxa skifter, når turen bliver lang. De første 4 km har én pris pr. km, og derefter har man en anden.']},
     {h:'Skillepunkt, spring og knæk',p:[
       'Det sted, hvor reglen skifter, kaldes skillepunktet. Er der et spring i grafen, hænger de to stykker ikke sammen.',
       'Et knæk betyder, at grafen hænger sammen, men at hældningen ændrer sig.']},
     {h:'Åben og lukket cirkel',p:[
       'En lukket (udfyldt) cirkel betyder, at punktet hører til grafen. En åben cirkel betyder, at punktet ikke hører til.',
       'I skillepunktet hører punktet til det stykke, hvor cirklen er lukket.']},
     {h:'Skriv funktionen i GeoGebra',p:[
       'Hvis(x < 4, 20x + 30, 8x + 88) betyder: Er x mindre end 4, bruger man 20x + 30. Ellers bruger man 8x + 88.',
       'Er der tre stykker, skriver man en betingelse mere: Hvis(x < 4, 20x + 30, x < 7, 8x + 88, 12x + 50).',
       'Betingelserne tjekkes fra venstre mod højre. x < 4 betyder, at 4 selv hører til det næste stykke.',
       'Brug punktum som decimaltegn inde i Hvis, fx 0.5x.']},
     {h:'Find a og b i et stykke',p:[
       'a er ændringen pr. enhed (for hver) i stykket.',
       'b er det tal, linjen ville have ved x = 0. Du finder det ved at tage værdien i stykkets start og trække a · (stykkets start) fra: b = y − a · x.',
       'Eksempel: Fra x = 4 er prisen 120 kr, og den stiger 8 kr for hver km. Så b = 120 − 8 · 4 = 88.']},
     {h:'Beregn f(k) og find x',p:[
       'Find først det stykke, k ligger i. Sæt så k ind i det stykkes forskrift.',
       'Lige i skillepunktet gælder det stykke, hvor x er med i intervallet (efter x < 4 er det det næste).',
       'For at finde x, når f(x) er givet, løser man en ligning i det stykke, hvor værdien kan ligge. Tjek bagefter, at x ligger i stykkets interval.']}],
    eksempel:{styk:function(){ return sEksempel(); },tekst:'Eksempel: Taxa. De første 4 km stiger prisen med 20 kr for hver km. Ved 4 km springer prisen, og derefter stiger den med 8 kr for hver km. Den lukkede cirkel i x = 4 hører til grafen.'}},
   opgaver:[{id:'stykvis', fane:'Stykvise funktioner', titel:'Stykvise funktioner (trin 7)', beskrivelse:'Aflæs spring, opstil Hvis(…) og sammenlign tilbud.', gen:function(n,r){ return genStykvis(n,r); }, niveauer:true}]},

  {id:'graf_jagt', titel:'Graf-jagt', kort:'Træk i punkter eller skydere i GeoGebra, så linjen bliver grafen for funktionen.', side:'graf-jagt/index.html', statNoegle:'sea_graf_jagt_v1', opgaver:[]},
  {id:'skaerm_tjek', titel:'Skærmbillede-tjek', kort:'Hvilke fejl og mangler har et GeoGebra-skærmbillede, når det skal sættes ind i en opgave? Find fejlene, og tjek bagefter dit eget billede.', side:'skaerm-tjek/index.html', statNoegle:'sea_skaerm_v1', opgaver:[]},
  {id:'blandet', titel:'Blandet prøveoplæg', kort:'Alle opgavetyper i ét oplæg.', kommerSnart:true, opgaver:[]}
];

/* ---- Niveauer: forskel i tal, støtte, hints og opbygning ---- */
var NIVEAUER = [
  {id:1, navn:'Niveau 1', beskrivelse:'Støttet: positive heltal, hjælp på grafen, delopgaver trin for trin og uddybende hints.', aVals:[1,2,3], bMin:1, bMax:6},
  {id:2, navn:'Niveau 2', beskrivelse:'Standard: også negative tal, færre trin og kortere hints.', aVals:[-3,-2,-1,1,2,3], bMin:-6, bMax:6},
  {id:3, navn:'Niveau 3', beskrivelse:'Udfordring: også halve tal, ingen hjælp på grafen og ingen trin-for-trin. Du vælger selv fremgangsmåden, og hints giver kun et skub.', aVals:[-3,-2,-1.5,-1,-0.5,0.5,1,1.5,2,3], bMin:-6, bMax:6}
];

/* ---- Tekstopgaver. Tilføj en ny ved at kopiere en blok.
   retning: 1 = stigende (a positiv), -1 = faldende (a negativ). a og b skrives som positive tal i teksten.
   aMin/aMax/aStep: intervallet for |a| på niveau 1-2. aStep3: skridt på niveau 3 (kan give decimaltal).
   bMin/bMax/bStep: intervallet for b.   ---- */
var TEKSTER = [
  {id:'taxa', retning:1, aMin:8, aMax:15, aStep:1, aStep3:0.5, bMin:25, bMax:60, bStep:5,
   intro:function(a,b){return 'En taxa tager '+fmt(b)+' kr i startgebyr og '+fmt(a)+' kr for hver kørt kilometer.';},
   xnavn:'antal kørte kilometer', xenhed:'km', ynavn:'prisen', yenhed:'kr',
   spmB:'Hvad er startgebyret? (b-værdien)', spmA:'Hvad koster hver kørt kilometer? (a-værdien)', enhedB:'kr', enhedA:'kr pr. km',
   dV:function(k){return 'Hvad koster en tur på '+k+' km?';}, dO:function(P){return 'Hvor mange kilometer kan man køre for '+fmt(P)+' kr?';}},
  {id:'mobil', retning:1, aMin:10, aMax:30, aStep:5, aStep3:2.5, bMin:80, bMax:150, bStep:10,
   intro:function(a,b){return 'Et mobilabonnement koster '+fmt(b)+' kr om måneden. Derudover betaler man '+fmt(a)+' kr for hver ekstra GB data.';},
   xnavn:'antal ekstra GB', xenhed:'GB', ynavn:'månedsprisen', yenhed:'kr',
   spmB:'Hvad koster abonnementet uden ekstra data? (b-værdien)', spmA:'Hvad koster hver ekstra GB? (a-værdien)', enhedB:'kr', enhedA:'kr pr. GB',
   dV:function(k){return 'Hvad er månedsprisen, hvis man bruger '+k+' ekstra GB?';}, dO:function(P){return 'Hvor mange ekstra GB har man brugt, hvis månedsprisen er '+fmt(P)+' kr?';}},
  {id:'fitness', retning:1, aMin:50, aMax:120, aStep:10, aStep3:2.5, bMin:100, bMax:300, bStep:50,
   intro:function(a,b){return 'Et fitnesscenter tager '+fmt(b)+' kr i indmeldelsesgebyr og derefter '+fmt(a)+' kr om måneden.';},
   xnavn:'antal måneder', xenhed:'måneder', ynavn:'den samlede udgift', yenhed:'kr',
   spmB:'Hvad er indmeldelsesgebyret? (b-værdien)', spmA:'Hvad koster det pr. måned? (a-værdien)', enhedB:'kr', enhedA:'kr pr. måned',
   dV:function(k){return 'Hvad er den samlede udgift efter '+k+' måneder?';}, dO:function(P){return 'Efter hvor mange måneder er den samlede udgift '+fmt(P)+' kr?';}},
  {id:'opsparing', retning:1, aMin:20, aMax:80, aStep:10, aStep3:2.5, bMin:100, bMax:500, bStep:50,
   intro:function(a,b){return 'Sara har '+fmt(b)+' kr på sin konto. Hun sætter '+fmt(a)+' kr ind hver uge.';},
   xnavn:'antal uger', xenhed:'uger', ynavn:'beløbet på kontoen', yenhed:'kr',
   spmB:'Hvor mange kr er der på kontoen fra start? (b-værdien)', spmA:'Hvor mange kr stiger beløbet pr. uge? (a-værdien)', enhedB:'kr', enhedA:'kr pr. uge',
   dV:function(k){return 'Hvor mange kr er der på kontoen efter '+k+' uger?';}, dO:function(P){return 'Efter hvor mange uger er der '+fmt(P)+' kr på kontoen?';}},
  {id:'kano', retning:1, aMin:30, aMax:60, aStep:5, aStep3:2.5, bMin:50, bMax:150, bStep:25,
   intro:function(a,b){return 'Det koster '+fmt(b)+' kr i grundgebyr at leje en kano. Derudover koster det '+fmt(a)+' kr pr. time.';},
   xnavn:'antal timer', xenhed:'timer', ynavn:'prisen', yenhed:'kr',
   spmB:'Hvad er grundgebyret? (b-værdien)', spmA:'Hvad koster hver time? (a-værdien)', enhedB:'kr', enhedA:'kr pr. time',
   dV:function(k){return 'Hvad koster det at leje kanoen i '+k+' timer?';}, dO:function(P){return 'Hvor mange timer kan man leje kanoen for '+fmt(P)+' kr?';}},
  {id:'tank', retning:-1, aMin:4, aMax:12, aStep:1, aStep3:0.5, bMin:100, bMax:300, bStep:20,
   intro:function(a,b){return 'En vandtank indeholder '+fmt(b)+' liter vand. Der tappes '+fmt(a)+' liter ud af tanken hvert minut.';},
   xnavn:'antal minutter', xenhed:'min', ynavn:'antal liter i tanken', yenhed:'liter',
   spmB:'Hvor mange liter er der i tanken fra start? (b-værdien)', spmA:'Hvad er a-værdien? Tænk på fortegnet, for vandmængden ændrer sig hvert minut.', enhedB:'liter', enhedA:'liter pr. min',
   dV:function(k){return 'Hvor mange liter er der i tanken efter '+k+' minutter?';}, dO:function(P){return 'Efter hvor mange minutter er der '+fmt(P)+' liter tilbage i tanken?';}},
  {id:'lys', retning:-1, aMin:1, aMax:3, aStep:1, aStep3:0.5, bMin:20, bMax:30, bStep:2,
   intro:function(a,b){return 'Et stearinlys er '+fmt(b)+' cm højt, da det tændes. Det brænder ned med '+fmt(a)+' cm hver time.';},
   xnavn:'antal timer', xenhed:'timer', ynavn:'lysets højde', yenhed:'cm',
   spmB:'Hvor højt er lyset, da det tændes? (b-værdien)', spmA:'Hvad er a-værdien? Tænk på fortegnet, for lysets højde ændrer sig hver time.', enhedB:'cm', enhedA:'cm pr. time',
   dV:function(k){return 'Hvor højt er lyset efter '+k+' timer?';}, dO:function(P){return 'Efter hvor mange timer er lyset '+fmt(P)+' cm højt?';}},
  {id:'batteri', retning:-1, aMin:5, aMax:10, aStep:1, aStep3:0.5, bMin:100, bMax:100, bStep:1,
   intro:function(a,b){return 'En telefon er fuldt opladet ('+fmt(b)+' %). Derefter falder batteriniveauet med '+fmt(a)+' procentpoint hver time.';},
   xnavn:'antal timer', xenhed:'timer', ynavn:'batteriniveauet', yenhed:'%',
   spmB:'Hvad er batteriniveauet ved start? (b-værdien)', spmA:'Hvad er a-værdien? Tænk på fortegnet, for niveauet ændrer sig hver time.', enhedB:'%', enhedA:'% pr. time',
   dV:function(k){return 'Hvad er batteriniveauet efter '+k+' timer?';}, dO:function(P){return 'Efter hvor mange timer er batteriniveauet '+fmt(P)+' %?';}}
];

/* ---- Hjælpefunktioner ---- */
function tilfaeldig(min,max,rng){ return min+Math.floor((rng||Math.random)()*(max-min+1)); }
function vaelg(liste,rng){ return liste[Math.floor((rng||Math.random)()*liste.length)]; }
function rnd01(rng){ return (rng||Math.random)(); }
function rund(n){ return Math.round(n*1e6)/1e6; }
function near(a,b,t){ return Math.abs(a-b)<=(t===undefined?0.005:t); }
function fmt(n){
  var r=Math.round(n*1000)/1000;
  return String(r).replace('.',',').replace('-','−');
}
function fm(n){ return String(rund(n)); }
function fx(k){ return 'f('+fmt(k)+')'; }
function H(niv,h1,h2,h3){ return niv===1?h1:(niv===2?h2:(h3===undefined?h2:h3)); }
function heltalIv(min,max,even,rng){ var k,t=0; do{ k=tilfaeldig(min,max,rng); t++; }while(even&&k%2!==0&&t<200); return k; }
function forskriftTekst(a,b){
  if(a===0) return FN+' = '+fmt(b);
  var d=(a===1?'':(a===-1?'−':fmt(a)))+'x';
  if(b>0) d+=' + '+fmt(b); else if(b<0) d+=' − '+fmt(-b);
  return FN+' = '+d;
}
function normaliser(s){
  return String(s).toLowerCase().replace(/[−–—]/g,'-').replace(/,/g,'.').replace(/\s+/g,'').replace(/[\u00b7\u00d7]/g,'*').replace(/\u00f7/g,'/');
}
/* Gør tastet matematik pæn (HTML): 1/2 bliver en brøk, x^2 en potens, * bliver gangeprik, - bliver minus. Al tekst escapes først. */
function prydMatematik(s){
  var t=String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  var num='(?:\\([^()]*\\)|[0-9][0-9.,]*[a-z]?|[a-z])', den='(?:\\([^()]*\\)|[0-9][0-9.,]*|[a-z])';
  function sp(x){ return (x.charAt(0)==='('&&x.charAt(x.length-1)===')')?x.slice(1,-1):x; }
  t=t.replace(new RegExp('('+num+')\\s*\\/\\s*('+den+')','g'),function(m,a,b){ return '<span class="frac"><span class="fn">'+sp(a)+'</span><span class="fd">'+sp(b)+'</span></span>'; });
  t=t.replace(/\^(\([^()]*\)|-?[0-9]+)/g,function(m,e){ return '<sup>'+sp(e)+'</sup>'; });
  return t.replace(/\*/g,'\u00b7').replace(/-/g,'\u2212');
}
/* Læser et tal: 3, -2, 0,5, 1/2, "20 kr", "x = 4", "f(3) = 7" */
function parseNum(s){
  s=normaliser(s);
  s=s.replace(/^[a-zæøå]+(\([^)]*\))?=/,'');
  s=s.replace(/[a-wyzæøå%°]+$/,'');
  if(s==='') return null;
  var m=s.match(/^([+-]?)(\d+\.?\d*|\.\d+)(?:\/(\d+\.?\d*|\.\d+))?$/);
  if(!m) return null;
  var v=parseFloat(m[2]);
  if(m[3]!==undefined){ var d=parseFloat(m[3]); if(d===0) return null; v=v/d; }
  return m[1]==='-'?-v:v;
}
/* Læser en funktionsforskrift: f(x)=2x+3, y=-x+4, 3+2x, 0,5x-2, x/2+1 */
function parseForskrift(s){
  s=normaliser(s);
  s=s.replace(/^[a-zæøå]+(\(x\))?=/,'');
  s=s.replace(/\*/g,'');
  if(s==='') return null;
  var led=s.match(/[+-]?[^+-]+/g);
  if(!led || led.join('')!==s) return null;
  var a=0,b=0,harX=false;
  for(var i=0;i<led.length;i++){
    var t=led[i];
    if(t.indexOf('x')>=0){
      if(harX) return null;
      harX=true;
      var m=t.match(/^([+-]?)(\d*\.?\d*)(?:\/(\d+\.?\d*))?x(?:\/(\d+\.?\d*))?$/);
      if(!m || m[2]==='.') return null;
      var v=(m[2]===''?1:parseFloat(m[2]));
      if(m[3]!==undefined){ if(parseFloat(m[3])===0) return null; v=v/parseFloat(m[3]); }
      if(m[4]!==undefined){ if(parseFloat(m[4])===0) return null; v=v/parseFloat(m[4]); }
      a+= (m[1]==='-'?-v:v);
    } else {
      var c=parseNum(t);
      if(c===null) return null;
      b+=c;
    }
  }
  return {a:a,b:b};
}

/* ---- Konstruktion af felter og delopgaver ---- */
function felt(etikette,enhed,type,valg){ return {etikette:etikette||'',enhed:enhed||'',type:type||'tal',valg:valg||null}; }
/* facit = liste af tekster, der giver rigtigt svar i felterne (bruges i test) */
function del(bogstav,tekst,felter,hint,tjek,facit){ return {bogstav:bogstav,tekst:tekst,felter:felter,hint:hint,tjek:tjek,facit:facit||[]}; }
function ulaeseligt(){ return {ok:false,besked:'Jeg kan ikke læse svaret. Skriv et tal, fx 3 eller −2 (komma er i orden).'}; }
function fFs(){ return felt('Forskrift:','','forskrift'); }

/* ---- Rettefunktioner (feedback forklarer reglen) ---- */
function tjekB(svar,a,b){
  var v=parseNum(svar[0]); if(v===null) return ulaeseligt();
  if(near(v,b)) return {ok:true,besked:'Rigtigt. b er y-værdien, hvor grafen skærer y-aksen (x = 0), så b = '+fmt(b)+'.'};
  if(b!==0 && near(v,-b)) return {ok:false,besked:'Tallet er rigtigt, men fortegnet er forkert. Skærer grafen y-aksen over x-aksen, er b positiv. Skærer den under, er b negativ.'};
  if(near(v,a)) return {ok:false,besked:'Det er a-værdien (hældningen), du har skrevet. b aflæses dér, hvor grafen krydser den lodrette y-akse.'};
  return {ok:false,besked:'Ikke helt. b er det tal på y-aksen (den lodrette), hvor grafen skærer aksen. Find det sted og aflæs tallet.'};
}
function tjekA(svar,a,b){
  var v=parseNum(svar[0]); if(v===null) return ulaeseligt();
  if(near(v,a)) return {ok:true,besked:'Rigtigt. Når x vokser med 1, ændrer '+FN+' sig med '+fmt(a)+' ('+(a>0?'grafen går op':'grafen går ned')+'), så a = '+fmt(a)+'.'};
  if(near(v,-a)) return {ok:false,besked:'Tallet er rigtigt, men fortegnet er forkert. Går grafen opad mod højre, er a positiv. Går den nedad mod højre, er a negativ.'};
  if(near(v,b)) return {ok:false,besked:'Det er b-værdien, du har skrevet. a er hældningen: hvor meget '+FN+' ændrer sig, når x vokser med 1.'};
  return {ok:false,besked:'Ikke helt. Start i et punkt på grafen, gå 1 til højre og se, hvor mange enheder grafen går op (positiv) eller ned (negativ). Er a en halv, kan du gå 2 til højre og dele med 2.'};
}
function tjekAogB(svar,a,b,tekst){
  var va=parseNum(svar[0]), vb=parseNum(svar[1]);
  if(va===null||vb===null) return ulaeseligt();
  var oka=near(va,a), okb=near(vb,b);
  if(oka&&okb) return {ok:true,besked:'Rigtigt. a = '+fmt(a)+' og b = '+fmt(b)+'.',felterOk:[true,true]};
  var m;
  if(near(va,b)&&near(vb,a)) m='Du har byttet om på a og b. '+(tekst?'a er ændringen pr. enhed, og b er startværdien.':'a er hældningen, og b er skæringen med y-aksen.');
  else if(oka) m='a er rigtig, men b er forkert. '+(tekst?'b er startværdien, altså værdien når x = 0.':'b er der, hvor grafen skærer y-aksen (x = 0).');
  else if(okb) m='b er rigtig, men a er forkert. '+(tekst?'a er ændringen i '+FN+', når x vokser med 1. Falder den, er a negativ.':'a er hældningen: hvor meget '+FN+' ændrer sig, når x vokser med 1.');
  else if(near(va,-a)&&near(vb,-b)) m='Begge tal er rigtige, men fortegnene er forkerte.';
  else m='Hverken a eller b passer endnu. '+(tekst?'Find startværdien (b) og ændringen pr. enhed (a) i teksten.':'Aflæs b, hvor grafen skærer y-aksen, og a, som er hældningen.');
  return {ok:false,besked:m,felterOk:(near(va,b)&&near(vb,a))?[false,false]:[oka,okb]};
}
function tjekVoksende(svar,a){
  var v=svar[0];
  var facit=a>0?'voksende':(a<0?'aftagende':'konstant');
  if(v===facit) return {ok:true,besked:'Rigtigt. a er '+(a>0?'positiv':'negativ')+', så funktionen er '+facit+'.'};
  return {ok:false,besked:'Ikke helt. Er a positiv, går grafen opad mod højre (voksende). Er a negativ, går den nedad (aftagende).'};
}
function tjekYved(svar,a,b,k){
  var v=parseNum(svar[0]); if(v===null) return ulaeseligt();
  var y=a*k+b;
  if(near(v,y)) return {ok:true,besked:'Rigtigt. Ved x = '+k+' er '+fx(k)+' = '+fmt(y)+'.'};
  if(y!==0 && near(v,-y)) return {ok:false,besked:'Tallet er rigtigt, men fortegnet er forkert. Ligger grafen under x-aksen, er '+FN+' negativ.'};
  if(near(v,k)) return {ok:false,besked:'Det er x-værdien, du har skrevet. Find x = '+k+' på den vandrette akse, gå lodret til grafen og læs y på den lodrette akse.'};
  return {ok:false,besked:'Ikke helt. Find x = '+k+' på den vandrette akse, gå lodret op eller ned til grafen, og aflæs y-værdien på den lodrette akse.'};
}
function tjekForskrift(svar,a,b,tekst){
  var p=parseForskrift(svar[0]);
  if(!p) return {ok:false,besked:'Jeg kan ikke læse forskriften. Skriv den som fx '+FN+' = 2x + 3 (brug x som variabel).'};
  var aOk=near(p.a,a), bOk=near(p.b,b);
  if(aOk&&bOk) return {ok:true,besked:'Rigtigt: '+forskriftTekst(a,b)+'.'};
  if(a!==b && near(p.a,b)&&near(p.b,a)) return {ok:false,besked:'Du har byttet om på a og b. I '+FN+' = ax + b er a tallet foran x, og b er det tal, der står alene.'};
  if(a!==0 && near(p.a,-a)&&bOk) return {ok:false,besked:'b er rigtig, men a har forkert fortegn. Tjek, om '+(tekst?'størrelsen stiger eller falder':'grafen går op eller ned')+'.'};
  if(b!==0 && aOk&&near(p.b,-b)) return {ok:false,besked:'a er rigtig, men b har forkert fortegn.'};
  if(aOk) return {ok:false,besked:'a er rigtig, men b er forkert. '+(tekst?'b er startværdien, altså værdien når x = 0.':'b er y-værdien, hvor grafen skærer y-aksen.')};
  if(bOk) return {ok:false,besked:'b er rigtig, men a er forkert. '+(tekst?'a er det, '+FN+' ændrer sig med, når x vokser med 1.':'a er hældningen: hvor meget '+FN+' ændrer sig, når x vokser med 1.')};
  return {ok:false,besked:'Hverken a eller b passer endnu. Find først b og a hver for sig, og sæt dem ind i '+FN+' = ax + b.'};
}
function tjekBeregn(svar,facit,metode,tol){
  var v=parseNum(svar[0]); if(v===null) return ulaeseligt();
  if(near(v,facit,tol?tol:0.005)) return {ok:true,besked:'Rigtigt: '+fmt(facit)+'.'};
  return {ok:false,besked:'Ikke helt. '+metode};
}
function tjekJaNej(svar,facit,hvisRigtigt,hvisForkert){
  var f=facit?'ja':'nej';
  if(svar[0]===f) return {ok:true,besked:'Rigtigt. '+hvisRigtigt};
  return {ok:false,besked:'Ikke helt. '+hvisForkert};
}

/* ---- Genbrugelige delopgaver (a, b, c, d sættes af den, der kalder) ---- */
function dB(l,niv,a,b){
  return del(l,'Aflæs b (hvor skærer grafen y-aksen?)',[felt('b =')],
    H(niv,'Find stedet, hvor linjen krydser den lodrette akse (y-aksen), og aflæs tallet ved krydset. b er tallet, når x = 0. De grønne ringe viser punkter på linjen, der er lette at aflæse.','b er tallet på y-aksen, hvor grafen krydser (der hvor x = 0).'),
    function(s){return tjekB(s,a,b);},[fm(b)]);
}
function dA(l,niv,a,b){
  return del(l,'Aflæs a (hældningen).',[felt('a =')],
    H(niv,'Start i et punkt på linjen, og gå 1 til højre. Gå så op (a er positiv) eller ned (a er negativ), til du rammer linjen igen. Antal trin er a. Er a en halv, så gå 2 til højre og del med 2.','Gå 1 til højre fra et punkt på grafen. Hvor mange enheder går grafen op (+) eller ned (−)?'),
    function(s){return tjekA(s,a,b);},[fm(a)]);
}
function dVoksende(l,niv,a){
  return del(l,'Er funktionen voksende eller aftagende?',[felt('Funktionen er','','valg',['voksende','aftagende'])],
    H(niv,'Går linjen opad, når du går mod højre, er funktionen voksende. Går den nedad, er den aftagende. Det er det samme som fortegnet for a.','Se på fortegnet for a.','Hvad siger a om retningen?'),
    function(s){return tjekVoksende(s,a);},[a>0?'voksende':'aftagende']);
}
function dForskrift(l,niv,a,b,tekst){
  return del(l,tekst?'Opstil en forskrift for f.':'Skriv funktionsforskriften.',[fFs()],
    H(niv,'Brug formen '+FN+' = ax + b, og sæt dine værdier for a og b ind. Er b negativ, skriver du fx '+FN+' = 2x − 3.','Skriv '+FN+' = ax + b med a og b indsat.','Find a og b selv. Start med det, du hurtigst kan aflæse eller regne dig frem til.'),
    function(s){return tjekForskrift(s,a,b,!!tekst);},[forskriftTekst(a,b)]);
}
function dFk(l,niv,a,b,k,pre){
  var d_=del(l,(pre||'Beregn ')+fx(k)+'.',[felt(fx(k)+' =')],
    H(niv,'Sæt x = '+fmt(k)+' ind på x’s plads i forskriften: gang a med '+fmt(k)+', og læg b til (eller træk b fra, hvis b er negativ).','Sæt x = '+fmt(k)+' ind i forskriften og regn ud.','Brug forskriften.'),
    function(s){return tjekBeregn(s,rund(a*k+b),'Sæt x = '+fmt(k)+' ind i forskriften '+FN+' = ax + b, gang a med '+fmt(k)+', og læg b til.');},[fm(a*k+b)]);
  d_.regn=true; return d_;
}
function dXfor(l,niv,a,b,k){
  var P=rund(a*k+b);
  var d_=del(l,'For hvilken x er '+FN+' = '+fmt(P)+'?',[felt('x =')],
    H(niv,'Løs ligningen a · x + b = '+fmt(P)+' med dine tal: træk først b fra på begge sider, og del derefter med a.','Løs ligningen ax + b = '+fmt(P)+'.','Sæt forskriften lig med '+fmt(P)+' og isolér x.'),
    function(s){return tjekBeregn(s,k,'Løs ligningen a · x + b = '+fmt(P)+': træk b fra på begge sider, og del derefter med a.');},[fm(k)]);
  d_.regn=true; return d_;
}
function dNul(l,niv,a,b){
  var d_=del(l,'Hvor skærer grafen x-aksen? Skriv x-værdien (decimaltal med højst 2 decimaler, eller brøk).',[felt('x =')],
    H(niv,'Grafen skærer x-aksen, når '+FN+' = 0. Løs ligningen a · x + b = 0, så x = −b / a.','Grafen skærer x-aksen, når '+FN+' = 0. Løs ax + b = 0.','Hvad er '+FN+', når grafen rører x-aksen?'),
    function(s){return tjekBeregn(s,-b/a,'Grafen skærer x-aksen, når '+FN+' = 0. Løs a · x + b = 0, så x = −b / a.',0.006);},[fm(Math.round(-b/a*1000)/1000)]);
  d_.regn=true; return d_;
}
function punktOpg(a,b,even,rng){
  var pk=heltalIv(-6,10,even,rng), pon=rnd01(rng)<0.5, off=vaelg([-2,-1,1,2],rng);
  return {x:pk,y:rund(a*pk+b+(pon?0:off)),on:pon};
}
function dPunkt(l,niv,a,b,p){
  var d_=del(l,'Ligger punktet ('+p.x+', '+fmt(p.y)+') på grafen?',[felt('Svar:','','valg',['ja','nej'])],
    H(niv,'Sæt x = '+p.x+' ind i forskriften. Er resultatet lig med punktets y-værdi ('+fmt(p.y)+'), ligger punktet på grafen.','Sæt x = '+p.x+' ind i forskriften og sammenlign med punktets y-værdi.','Hvad kræves, for at et punkt ligger på grafen?'),
    function(s){
      var fv=rund(a*p.x+b);
      return tjekJaNej(s,p.on,p.on?(fx(p.x)+' = '+fmt(fv)+', og det er punktets y-værdi, så det ligger på grafen.'):(fx(p.x)+' = '+fmt(fv)+', men punktets y-værdi er '+fmt(p.y)+', så det ligger ikke på grafen.'),'Sæt x = '+p.x+' ind i forskriften og sammenlign med punktets y-værdi.');
    },[p.on?'ja':'nej']);
  d_.regn=true; return d_;
}

/* ---- Grafer ---- */
/* Punkter med hele koordinater, som kan aflæses i vinduet. Vinduet er 16 enheder bredt og højt med centrum (cx, cy).
   Kun punkter med mindst 1 enhed til kanten tages med, så alt, der skal aflæses, ligger tydeligt inde i billedet. */
function gitterpunkter(a,b,cx,cy){
  cx=cx||0; cy=cy||0;
  var res=[];
  for(var x=cx-7;x<=cx+7;x++){
    var y=a*x+b;
    if(Math.abs(y-Math.round(y))<1e-9 && Math.abs(Math.round(y)-cy)<=7) res.push({x:x,y:Math.round(y)});
  }
  return res;
}
/* Niveau 1: nulpunktet ligger i midten. Niveau 2 og 3: vinduet forskydes (op til 3 enheder), så (0, 0) ikke altid er i midten.
   Skæringen med y-aksen (0, b) skal stadig kunne ses og aflæses. */
function genGraf(niveau,rng){
  var N=NIVEAUER[niveau-1];
  for(var i=0;i<4000;i++){
    var a=vaelg(N.aVals,rng), b=tilfaeldig(N.bMin,N.bMax,rng);
    var cx=0, cy=0;
    if(niveau>=2){ do{ cx=tilfaeldig(-3,3,rng); cy=tilfaeldig(-3,3,rng); }while(cx===0&&cy===0); }
    if(Math.abs(b-cy)>6) continue;
    var gp=gitterpunkter(a,b,cx,cy);
    if(gp.length<4) continue;
    return {a:a,b:b,gp:gp,cx:cx,cy:cy};
  }
  return {a:1,b:1,gp:gitterpunkter(1,1),cx:0,cy:0};
}

/* ---- Aktivitet 1: aflæs a og b ---- */
function genAflaesAB(niveau,rng){
  for(var i=0;i<2000;i++){
    var g=genGraf(niveau,rng), a=g.a, b=g.b;
    var ks=g.gp.filter(function(p){return p.x!==0;});
    if(!ks.length) continue;
    var even=(a%1!==0), dele;
    if(niveau<3){
      var k=vaelg(ks,rng).x;
      dele=[
        dB('a',niveau,a,b), dA('b',niveau,a,b), dVoksende('c',niveau,a),
        del('d','Aflæs '+fx(k)+' (y, når x = '+k+').',[felt(fx(k)+' =')],
          H(niveau,'Find '+k+' på x-aksen, gå lodret op eller ned til linjen, og læs y-værdien på y-aksen.','Find '+k+' på x-aksen, gå lodret til grafen og læs y.'),
          function(s){return tjekYved(s,a,b,k);},[fm(a*k+b)])
      ];
    } else {
      var k2=heltalIv(9,15,even,rng), n=tilfaeldig(3,5,rng);
      dele=[
        del('a','Aflæs a og b.',[felt('a ='),felt('b =')],'Hvad betyder a og b for linjen?',function(s){return tjekAogB(s,a,b,false);},[fm(a),fm(b)]),
        dVoksende('b',3,a),
        dFk('c',3,a,b,k2,'Beregn '),
        del('d','Hvor meget ændrer '+FN+' sig, når x vokser med '+n+'?',[felt('Ændring =')],'Hvad fortæller a om en ændring på 1?',
          function(s){return tjekBeregn(s,rund(a*n),'a fortæller, hvor meget '+FN+' ændrer sig, når x vokser med 1. Hvad sker der så, når x vokser med '+n+'?');},[fm(a*n)])
      ];
      dele[3].regn=true;
    }
    return {akt:'afl_ab',niveau:niveau,a:a,b:b,graf:{a:a,b:b,cx:g.cx,cy:g.cy,punkter:[],hjaelp:niveau===1,stoette:niveau===1},
      intro:'Grafen herunder viser en lineær funktion med forskriften '+FN+' = ax + b.'+(niveau===1?' De stiplede støttestreger går 1 til højre og derefter op til grafen. Tæl, hvor mange felter den lodrette streg er, når du skal finde a.':''),dele:dele};
  }
}

/* ---- Aktivitet 2: aflæs funktionsforskrift ---- */
function genAflaesFS(niveau,rng){
  var g=genGraf(niveau,rng), a=g.a, b=g.b, even=(a%1!==0), dele;
  if(niveau===1){
    var k=heltalIv(3,8,even,rng);
    dele=[dB('a',1,a,b), dA('b',1,a,b), dForskrift('c',1,a,b,false), dFk('d',1,a,b,k,'Beregn ')];
  } else if(niveau===2){
    var k1=heltalIv(9,15,even,rng), k2=heltalIv(6,14,even,rng);
    dele=[dForskrift('a',2,a,b,false), dFk('b',2,a,b,k1,'Beregn '), dXfor('c',2,a,b,k2), dNul('d',2,a,b)];
  } else {
    var k3=heltalIv(-9,-3,even,rng), p=punktOpg(a,b,even,rng);
    dele=[dForskrift('a',3,a,b,false), dFk('b',3,a,b,k3,'Beregn '), dNul('c',3,a,b), dPunkt('d',3,a,b,p)];
  }
  return {akt:'afl_fs',niveau:niveau,a:a,b:b,graf:{a:a,b:b,cx:g.cx,cy:g.cy,punkter:[],hjaelp:niveau===1},
    intro:'Grafen herunder er graf for en lineær funktion f. Funktionen er på formen '+FN+' = ax + b.',dele:dele};
}

/* ---- Aktivitet 3: skriv forskrift til grafen ud fra to punkter ---- */
function genSkrivFS(niveau,rng){
  for(var i=0;i<4000;i++){
    var g=genGraf(niveau,rng), a=g.a, b=g.b;
    var p=g.gp.filter(function(q){return q.x!==0;});
    if(p.length<2) continue;
    var A=vaelg(p,rng), B=vaelg(p,rng);
    if(B.x-A.x<3) continue;
    return opbygSkrivFS(niveau,a,b,A,B,rng,g.cx,g.cy);
  }
  var gp=gitterpunkter(1,1).filter(function(q){return q.x!==0 && Math.abs(q.x)<=7 && Math.abs(q.y)<=7;});
  return opbygSkrivFS(niveau,1,1,gp[0],gp[gp.length-1],rng);
}
function dPunkter(l,niv,A,B){
  return del(l,'Aflæs koordinaterne til A og B.',[felt('A: x ='),felt('y ='),felt('B: x ='),felt('y =')],
    H(niv,'Gå fra punktet lodret til x-aksen (det er x), og vandret til y-aksen (det er y). x skrives først. De grønne ringe viser, hvor der er tydelige skæringer i nettet.','Aflæs x (vandret) og y (lodret) for hvert punkt. x skrives først.'),
    function(s){
      var f=[A.x,A.y,B.x,B.y], ok=[], alt=true;
      for(var i=0;i<4;i++){ var v=parseNum(s[i]); if(v===null) return ulaeseligt(); ok.push(near(v,f[i])); if(!ok[i]) alt=false; }
      if(alt) return {ok:true,besked:'Rigtigt. A = ('+A.x+', '+A.y+') og B = ('+B.x+', '+B.y+').',felterOk:ok};
      var bytA=near(parseNum(s[0]),A.y)&&near(parseNum(s[1]),A.x), bytB=near(parseNum(s[2]),B.y)&&near(parseNum(s[3]),B.x);
      var m=(bytA||bytB)?'Du har byttet om på x og y. I et punkt skriver man først x (vandret), så y (lodret).':'Mindst et tal er forkert (de røde felter). Tjek fortegn og aflæs punktet igen: x er det vandrette, y det lodrette.';
      return {ok:false,besked:m,felterOk:ok};
    },[String(A.x),String(A.y),String(B.x),String(B.y)]);
}
function opbygSkrivFS(niveau,a,b,A,B,rng,cx,cy){
  var dx=B.x-A.x, dy=B.y-A.y, even=(a%1!==0), dele;
  function par(v){ return v<0?'('+v+')':String(v); }
  if(niveau===1){
    dele=[
      dPunkter('a',1,A,B),
      del('b','Beregn a ud fra de to punkter.',[felt('a =')],'Brug a = (y₂ − y₁) / (x₂ − x₁). Træk først y-værdierne fra hinanden (B minus A), og træk så x-værdierne fra hinanden (B minus A). Del det første tal med det andet.',function(s){
        var v=parseNum(s[0]); if(v===null) return ulaeseligt();
        if(near(v,a)) return {ok:true,besked:'Rigtigt. a = ('+B.y+' − '+par(A.y)+') / ('+B.x+' − '+par(A.x)+') = '+fmt(dy)+' / '+fmt(dx)+' = '+fmt(a)+'.'};
        if(a!==0 && near(v,-a)) return {ok:false,besked:'Tallet er rigtigt, men fortegnet er forkert. Træk x-værdierne og y-værdierne fra hinanden i samme rækkefølge (B minus A i begge).'};
        if(a!==0 && near(v,1/a)) return {ok:false,besked:'Du har delt omvendt. a = ændring i y delt med ændring i x (op ad delt med hen ad).'};
        return {ok:false,besked:'Ikke helt. Regn a = (y₂ − y₁) / (x₂ − x₁) med de aflæste værdier fra A og B. Husk fortegn.'};
      },[fm(a)]),
      del('c','Beregn b. Indsæt et af punkterne og a i '+FN+' = ax + b.',[felt('b =')],'Sæt x og y fra et punkt ind: y = a · x + b, så b = y − a · x. Brug a fra delopgave b.',function(s){
        var v=parseNum(s[0]); if(v===null) return ulaeseligt();
        if(near(v,b)) return {ok:true,besked:'Rigtigt. b = '+A.y+' − '+fmt(a)+' · '+par(A.x)+' = '+fmt(b)+'.'};
        if(b!==0 && near(v,-b)) return {ok:false,besked:'Tallet er rigtigt, men fortegnet er forkert. Brug b = y − a · x og pas på fortegnene.'};
        return {ok:false,besked:'Ikke helt. Isolér b i y = a · x + b: b = y − a · x. Brug a fra delopgave b og x og y fra et af punkterne.'};
      },[fm(b)]),
      dForskrift('d',1,a,b,false)
    ];
    dele[1].regn=true; dele[2].regn=true;
  } else if(niveau===2){
    var k=heltalIv(6,12,even,rng);
    dele=[
      dPunkter('a',2,A,B),
      del('b','Beregn a og b ud fra de to punkter.',[felt('a ='),felt('b =')],'Brug a = (y₂ − y₁) / (x₂ − x₁). Find derefter b ved at sætte a og et punkt ind i '+FN+' = ax + b.',function(s){return tjekAogB(s,a,b,false);},[fm(a),fm(b)]),
      dForskrift('c',2,a,b,false),
      dFk('d',2,a,b,k,'Beregn ')
    ];
    dele[1].regn=true;
  } else {
    var k3=heltalIv(8,14,even,rng), k4=heltalIv(6,14,even,rng), p=punktOpg(a,b,even,rng);
    dele=[dForskrift('a',3,a,b,false), dFk('b',3,a,b,k3,'Beregn '), dXfor('c',3,a,b,k4), dPunkt('d',3,a,b,p)];
    dele[0].regn=true;
  }
  return {akt:'skriv_fs',niveau:niveau,a:a,b:b,A:A,B:B,
    graf:{a:a,b:b,cx:cx||0,cy:cy||0,punkter:[{navn:'A',x:A.x,y:A.y},{navn:'B',x:B.x,y:B.y}],hjaelp:niveau===1},
    intro:'Grafen herunder er graf for en lineær funktion. Punkterne A og B ligger på grafen.',dele:dele};
}

/* ---- Aktivitet 4: forskrift ud fra tekst ---- */
function blandListe(l,rng){
  var r=l.slice();
  for(var i=r.length-1;i>0;i--){ var j=Math.floor(rnd01(rng)*(i+1)); var t=r[i]; r[i]=r[j]; r[j]=t; }
  return r;
}
function genTekst(niveau,rng){
  var skabeloner=TEKSTER.filter(function(t){return niveau>1||t.retning===1;});
  for(var i=0;i<2000;i++){
    var t=vaelg(skabeloner,rng);
    var step=(niveau===3?t.aStep3:t.aStep);
    var aAbs=rund(t.aMin+tilfaeldig(0,Math.round((t.aMax-t.aMin)/step),rng)*step);
    var b=t.bMin+tilfaeldig(0,Math.round((t.bMax-t.bMin)/t.bStep),rng)*t.bStep;
    var a=t.retning*aAbs;
    var kMax=(t.retning===1)?12:Math.floor(rund(b/aAbs))-1;
    if(kMax<3) continue;
    kMax=Math.min(12,kMax);
    var k=tilfaeldig(2,kMax,rng), k2;
    do{ k2=tilfaeldig(2,kMax,rng); }while(k2===k);
    var omvendt=(rnd01(rng)<0.5);
    return opbygTekst(niveau,t,a,aAbs,b,k,k2,omvendt,rng);
  }
}
function tVaerdi(l,niv,t,a,b,k){
  var y=rund(a*k+b);
  var d_=del(l,t.dV(k),[felt(fx(k)+' =',t.yenhed)],
    H(niv,'Sæt x = '+k+' ind i din forskrift: gang a med '+k+', og læg b til.','Sæt x = '+k+' ind i din forskrift og regn ud.','Brug forskriften.'),
    function(s){return tjekBeregn(s,y,'Sæt x = '+k+' ind i forskriften '+FN+' = ax + b, og regn ud.');},[fm(y)]);
  d_.regn=true; return d_;
}
function tOmvendt(l,niv,t,a,b,k){
  var y=rund(a*k+b);
  var d_=del(l,t.dO(y),[felt('x =',t.xenhed)],
    H(niv,'Løs ligningen a · x + b = '+fmt(y)+' med dine værdier for a og b: træk b fra på begge sider, og del med a.','Løs ligningen ax + b = '+fmt(y)+'.','Sæt forskriften lig med '+fmt(y)+' og isolér x.'),
    function(s){return tjekBeregn(s,k,'Sæt '+FN+' = '+fmt(y)+' ind i din forskrift og løs ligningen: træk b fra på begge sider, og del med a.');},[fm(k)]);
  d_.regn=true; return d_;
}
/* ---- Sætningsstartere (niveau 3): eleven fuldfører selv sætningen, og siden leder efter tal og nøgleord ---- */
function tal_i_tekst(s){
  var m=String(s).replace(/−/g,'-').match(/\d+(?:[.,]\d+)?/g)||[];
  return m.map(function(x){ return parseFloat(x.replace(',','.')); });
}
function indeholder(s,ord){
  var l=String(s).toLowerCase();
  return ord.some(function(o){ return l.indexOf(o)>=0; });
}
var ORD_STIGER=['stiger','stige','vokser','vokse','større','øges','øger','forøges','mere','plus','lægges','lægger','kommer','tilføj','ekstra','koster','betaler','sætter','tjener','tager','op med','stigning'];
var ORD_FALDER=['falder','falde','mindre','aftager','formindsk','minus','trækkes','trækker','nedgang','ned med','taber','mister','bruger','brugt','forbruger','svinder','tømmes','spares','færre'];
var ORD_HVER=['hver','pr.','pr ','per ','for én','for en ','for 1','1 gang','med 1','med én','med en ','ad gangen','enhed','x bliver','x stiger','x vokser','x er 1','når x'];
var ORD_START=['start','begynd','fra første','i forvejen','til at starte','grund','indledende','når x er 0','når x=0','x = 0','x=0','nul','før','allerede','har på','gebyr','abonnement','udgangspunkt','i starten','oprindelig'];
function saetningsDel(l,t,a,aAbs,b){
  var stig=a>0;
  var modelA='Tallet a = '+fmt(a)+' betyder, at '+t.ynavn+' '+(stig?'stiger':'falder')+' med '+fmt(aAbs)+' '+t.yenhed+', hver gang x bliver 1 større.';
  var modelB='Tallet b = '+fmt(b)+' betyder, at '+t.ynavn+' er '+fmt(b)+' '+t.yenhed+', når x er 0 (fra start).';
  return del(l,'Fuldfør sætningerne med dine egne ord. Brug tallet og forklar, hvad det betyder her.',
    [felt('Tallet a = '+fmt(a)+' betyder, at','','saetning'),felt('Tallet b = '+fmt(b)+' betyder, at','','saetning')],
    'a: Hvad sker der med '+t.ynavn+', hver gang x bliver 1 større? Stiger eller falder det, og hvor meget? b: Hvad er '+t.ynavn+', når x er 0, altså fra start?',
    function(s){
      var A=s[0]||'', B=s[1]||'', ok=[false,false], bes=[];
      /* a */
      if(!A.trim()) bes.push('Skriv, hvad a betyder: hvad sker der med '+t.ynavn+', hver gang x bliver 1 større?');
      else {
        var tA=tal_i_tekst(A), harTalA=tA.some(function(v){return near(v,aAbs);});
        var rigtigRet=indeholder(A,stig?ORD_STIGER:ORD_FALDER), forkertRet=indeholder(A,stig?ORD_FALDER:ORD_STIGER);
        var hver=indeholder(A,ORD_HVER);
        if(!harTalA) bes.push('a: Brug tallet '+fmt(aAbs)+' i din sætning.');
        else if(forkertRet&&!rigtigRet) bes.push('a: Tjek retningen. '+t.ynavn.charAt(0).toUpperCase()+t.ynavn.slice(1)+' '+(stig?'stiger':'falder')+', når x bliver 1 større.');
        else if(!rigtigRet) bes.push('a: Skriv, om '+t.ynavn+' stiger eller falder, når x bliver 1 større.');
        else if(!hver) bes.push('a: Skriv også, hvornår det sker: hver gang x bliver 1 større.');
        else ok[0]=true;
      }
      /* b */
      if(!B.trim()) bes.push('Skriv, hvad b betyder: hvad er '+t.ynavn+', når x er 0?');
      else {
        var tB=tal_i_tekst(B), harTalB=tB.some(function(v){return near(v,b);});
        if(!harTalB) bes.push('b: Brug tallet '+fmt(b)+' i din sætning.');
        else if(!indeholder(B,ORD_START)) bes.push('b: Skriv, at det er startværdien, altså det, man har, når x er 0.');
        else ok[1]=true;
      }
      var alt=ok[0]&&ok[1];
      return {ok:alt,felterOk:ok,besked:alt?'Rigtigt. Du har forklaret både a og b med dine egne ord.':bes.join(' ')+' (Siden leder efter bestemte ord, så prøv gerne en anden formulering, hvis du mener, at dit svar er rigtigt, eller meld pas og få et eksempel.)'};
    },[modelA,modelB]);
}
function opbygTekst(niveau,t,a,aAbs,b,k,k2,omvendt,rng){
  var dele;
  var hintB=H(niveau,'b er startværdien, altså værdien af f(x), når x = 0. Led efter ord som start, grundbeløb eller fra start.','b er startværdien (x = 0).');
  var hintA=t.retning===1
    ? H(niveau,'a er det, f(x) vokser med, hver gang x bliver 1 større. Led efter ord som pr. eller hver.','a er ændringen pr. enhed.')
    : H(niveau,'Størrelsen falder, hver gang x bliver 1 større, så a er negativ. Led efter ord som pr. eller hver, og sæt minus foran.','Størrelsen falder, så a er negativ.');
  function dB1(l){ return del(l,t.spmB,[felt('b =',t.enhedB)],hintB,function(s){
    var v=parseNum(s[0]); if(v===null) return ulaeseligt();
    if(near(v,b)) return {ok:true,besked:'Rigtigt. b er startværdien, altså '+FN+' når x = 0: '+fmt(b)+'.'};
    if(near(v,aAbs)) return {ok:false,besked:'Det er tallet, der ændrer sig for hver enhed (a). b er startværdien, altså værdien når x = 0.'};
    return {ok:false,besked:'Ikke helt. b er det, man har fra start, før x begynder at vokse. Find det i teksten.'};
  },[fm(b)]); }
  function dA1(l){ return del(l,t.spmA,[felt('a =',t.enhedA)],hintA,function(s){
    var v=parseNum(s[0]); if(v===null) return ulaeseligt();
    if(near(v,a)) return {ok:true,besked:'Rigtigt. '+(t.retning===1?FN+' stiger med '+fmt(a)+' for hver gang x bliver 1 større, så a er positiv.':FN+' falder med '+fmt(aAbs)+' for hver gang x bliver 1 større, så a er negativ: a = '+fmt(a)+'.')};
    if(near(v,-a)) return {ok:false,besked:t.retning===1?'Tallet er rigtigt, men det vokser, så a er positiv.':'Tallet er rigtigt, men størrelsen falder, så a skal være negativ.'};
    if(near(v,b)) return {ok:false,besked:'Det er b-værdien. a er det, '+FN+' ændrer sig med, når x vokser med 1.'};
    return {ok:false,besked:'Ikke helt. a er ændringen i '+FN+' for hver gang x bliver 1 større. Find det i teksten, og tænk på, om det stiger eller falder.'};
  },[fm(a)]); }
  if(niveau===1){
    dele=[dB1('a'),dA1('b'),dForskrift('c',1,a,b,true), omvendt?tOmvendt('d',1,t,a,b,k):tVaerdi('d',1,t,a,b,k)];
  } else if(niveau===2){
    dele=[
      del('a','Find b og a i teksten.',[felt('b =',t.enhedB),felt('a =',t.enhedA)],hintB+' '+hintA,function(s){ var r=tjekAogB([s[1],s[0]],a,b,true); if(r.felterOk) r.felterOk=[r.felterOk[1],r.felterOk[0]]; return r; },[fm(b),fm(a)]),
      dForskrift('b',2,a,b,true), tVaerdi('c',2,t,a,b,k), tOmvendt('d',2,t,a,b,k2)
    ];
    /* e) Hvad fortæller a? (flyttet hertil fra niveau 3) */
    var rigtigt='Hvor meget '+t.ynavn+' ændrer sig, når x bliver 1 større';
    var valg=blandListe([rigtigt,'Værdien af '+t.ynavn+', når x er 0','Den største værdi, x kan have'],rng);
    dele.push(del('e','Hvad fortæller tallet a i denne sammenhæng?',[felt('a fortæller','','valg',valg)],'Tænk på, hvad der sker med '+t.ynavn+', når x vokser med 1.',function(s){
      if(s[0]===rigtigt) return {ok:true,besked:'Rigtigt. a er ændringen i '+t.ynavn+' for hver gang x bliver 1 større'+(a<0?' (negativ, fordi den falder)':'')+'.'};
      return {ok:false,besked:'Ikke helt. b er startværdien (x = 0). a er ændringen i '+FN+', når x bliver 1 større.'};
    },[rigtigt]));
  } else {
    dele=[
      dForskrift('a',3,a,b,true), tVaerdi('b',3,t,a,b,k), tOmvendt('c',3,t,a,b,k2),
      saetningsDel('d',t,a,aAbs,b)
    ];
  }
  return {akt:'tekst_fs',niveau:niveau,a:a,b:b,skabelon:t.id,k:k,graf:null,
    intro:t.intro(aAbs,b)+' Lad x være '+t.xnavn+', og lad '+FN+' være '+t.ynavn+' ('+t.yenhed+').',dele:dele};
}

/* ---- Statistik: rigtige første forsøg, stribe, sprunget over og hints (pr. aktivitet) ---- */
function nyStatistik(){ return {ret:0,total:0,loest:0,stribe:0,bedste:0,sprunget:0,hints:0}; }
/* Kaldes første gang en delopgave tjekkes */
function registrerForste(f,ok){
  f.total++;
  if(ok){ f.ret++; f.stribe++; if(f.stribe>f.bedste) f.bedste=f.stribe; } else { f.stribe=0; }
  return f;
}
/* Kaldes når en delopgave bliver rigtig (uanset hvilket forsøg) */
function registrerLoest(f){ f.loest++; return f; }
/* Kaldes når en delopgave ikke er løst, og eleven trykker Ny opgave eller skifter niveau */
function registrerSprunget(f,antal){ if(antal>0){ f.sprunget+=antal; f.stribe=0; } return f; }
function registrerHint(f){ f.hints++; return f; }

/* ---- Tilfældighed med frø (så en opgave kan gendannes) ---- */
function tilfaeldigtTal(frø){
  var s=frø%4294967296;
  var f=function(){ s=(s*1664525+1013904223)%4294967296; return s/4294967296; };
  f(); f(); f();
  return f;
}
