/* Niveauer.
   modes: hvilke opgavetyper niveauet blander (vælges tilfældigt for hver ny opgave)
     'skyder'  : eleven justerer a og b med skyder, og GeoGebra tegner linjen.
     'laast'   : punkt A er låst i (0, b). Eleven trækker i punkt B.
     'punkter' : eleven trækker i to punkter, A og B.
   algebra:true viser linjens forskrift under tegningen (punkternes koordinater vises altid).
   step = enhed på akserne (1 = hver gridlinje er 1). Større tal: sæt step til fx 5 eller 10, så bliver akserne
          -40..40 eller -80..80, b bliver et multiplum af step, og grafen er stadig i synsfeltet. */
var NIVEAUER = [
  {id:1, navn:'Niveau 1', modes:['skyder','laast'], algebra:true, step:1, tekst:'Med hjælp: skydere eller et låst punkt. Du kan se din linjes forskrift.', aVals:[1,2,3], bMin:1, bMax:6},
  {id:2, navn:'Niveau 2', modes:['punkter'], algebra:true, step:1, tekst:'Træk i punkterne. Du kan se koordinater og din linjes forskrift. Også negative tal.', aVals:[-3,-2,-1,1,2,3], bMin:-6, bMax:6},
  {id:3, navn:'Niveau 3', modes:['punkter'], algebra:false, step:5, tekst:'Svær: akserne går i spring af 5, og du kan kun se koordinaterne. Også halve tal.', aVals:[-3,-2,-1.5,-1,-0.5,0.5,1,1.5,2,3], bMin:-6, bMax:6}
];
var TOL=0.25; /* hvor langt (i enheder) et punkt må ligge fra den rigtige graf, gange step */

function tilfaeldig(min,max){ return min+Math.floor(Math.random()*(max-min+1)); }
function vaelg(l){ return l[Math.floor(Math.random()*l.length)]; }
function fmt(n){
  var r=Math.round(n*1000)/1000;
  return String(r).replace('.',',').replace('-','−');
}
function round2(n){ return Math.round(n*100)/100; }
function forskriftTekst(a,b,navn){
  navn=navn||'f(x)';
  if(a===0) return navn+' = '+fmt(b);
  var d=(a===1?'':(a===-1?'−':fmt(a)))+'x';
  if(b>0) d+=' + '+fmt(b); else if(b<0) d+=' − '+fmt(-b);
  return navn+' = '+d;
}
function linjeTekst(m,c){ return forskriftTekst(round2(m),round2(c),'y'); }
/* Startplacering. Punkterne ligger på y = -5·step (vandret linje), så den aldrig er rigtig.
   Ved 'laast' ligger A låst i (0, b), og B starter nede til højre. */
function startFor(step,mode,b){
  if(mode==='laast') return {A:{x:0,y:b}, B:{x:3*step,y:-5*step}};
  return {A:{x:-3*step,y:-5*step}, B:{x:3*step,y:-5*step}};
}
function nyOpgave(niveau){
  var N=NIVEAUER[niveau-1], st=N.step||1, mode=vaelg(N.modes);
  var a=vaelg(N.aVals), b=tilfaeldig(N.bMin,N.bMax)*st;
  return {niveau:niveau, mode:mode, algebra:!!N.algebra, step:st, a:a, b:b, start:startFor(st,mode,b)};
}
function skyderStart(step){ return {a:0, b:-5*step}; }
function erUbevaeget(opg,A,B){
  var s=opg.start, e=0.01*opg.step;
  var same=function(p,q){ return Math.abs(p.x-q.x)<e&&Math.abs(p.y-q.y)<e; };
  return opg.mode==='laast' ? same(B,s.B) : (same(A,s.A)&&same(B,s.B));
}

/* Forklarer en forkert graf ud fra linjens hældning m og skæring c. t = tolerancer for a og b. */
function forklar(opg,m,c,t){
  var a=opg.a, b=opg.b, st=opg.step;
  var aOk=Math.abs(m-a)<=t.a, bOk=Math.abs(c-b)<=t.b;
  var neg=function(p,q){ return Math.abs(p-q)<=0.3; };
  var negC=function(p,q){ return Math.abs(p-q)<=0.4*st; };
  if(aOk&&bOk) return 'Næsten! Linjen er tæt på, men et af punkterne ligger ikke præcist på grafen. Sæt dem, hvor linjen går gennem et skæringspunkt i nettet.';
  if(aOk) return 'Hældningen er rigtig, men linjen skærer ikke y-aksen det rigtige sted. Hvad er b i forskriften, og hvor skal grafen derfor krydse den lodrette akse?';
  if(bOk){
    var h=(a!==0&&neg(m,-a))?' Tjek fortegnet for a: skal grafen gå op eller ned, når du går mod højre?':' Husk: a er, hvor mange grafen går op (eller ned), når du går 1 til højre.';
    return 'Linjen skærer y-aksen det rigtige sted, men hældningen passer ikke.'+h;
  }
  if(a!==0&&neg(m,-a)&&negC(c,-b)) return 'Begge tal ligner de rigtige, men fortegnene er forkerte. Tjek, om a og b er positive eller negative.';
  if(a!==0&&neg(m,-a)) return 'Fortegnet for a ser forkert ud. Skal grafen gå op eller ned, når du går mod højre? Tjek også, hvor linjen skærer y-aksen.';
  if(a*st!==b&&neg(m,b/st)&&negC(c,a*st)) return 'Det ligner, at du har byttet om på a og b. Tallet foran x er a (hældningen), og tallet, der står alene, er b (skæringen med y-aksen).';
  if(opg.mode==='skyder') return 'Linjen passer ikke endnu. Find a (tallet foran x) og b (tallet, der står alene) i forskriften, og sæt skyderne til dem.';
  return 'Linjen passer ikke endnu. Find først b, og placér et punkt dér, hvor grafen skærer y-aksen. Brug så a til at finde det andet punkt.';
}
function succesTekst(opg){
  var a=opg.a, b=opg.b;
  return 'Rigtigt. Linjen er grafen for '+forskriftTekst(a,b)+'. Den skærer y-aksen i '+fmt(b)+', og for hver 1 til højre går den '+(a>0?'op':'ned')+' '+fmt(Math.abs(a))+'.';
}

/* Opgaver med punkter: A og B er koordinater fra GeoGebra. */
function bedoem(opg,A,B){
  var a=opg.a, b=opg.b, st=opg.step, tol=TOL*st;
  var dx=B.x-A.x;
  if(Math.abs(dx)<0.5*st){
    return {ok:false, besked:'Punkterne ligger næsten lige over hinanden, så linjen bliver lodret (eller uklar). Flyt det ene punkt til en anden x-værdi.'};
  }
  var dA=Math.abs(A.y-(a*A.x+b)), dB=Math.abs(B.y-(a*B.x+b));
  if(dA<=tol && dB<=tol){
    if(Math.abs(dx)<st) return {ok:false, besked:'Begge punkter ligger på grafen, men de er for tæt på hinanden. Flyt dem længere fra hinanden, så grafen bliver tydelig.'};
    return {ok:true, besked:succesTekst(opg)};
  }
  var m=(B.y-A.y)/dx, c=A.y-m*A.x;
  return {ok:false, besked:forklar(opg,m,c,{a:0.3,b:0.4*st})};
}
/* Opgaver med skydere: va og vb er skydernes værdier. */
function bedoemSkyder(opg,va,vb){
  var e=0.000001;
  if(Math.abs(va-opg.a)<e && Math.abs(vb-opg.b)<e) return {ok:true, besked:succesTekst(opg)};
  return {ok:false, besked:forklar(opg,va,vb,{a:e,b:e})};
}
function introTekst(opg){
  if(opg.mode==='skyder') return 'Brug skyderne til at ændre a og b, så linjen bliver grafen for funktionen.';
  if(opg.mode==='laast') return 'Punkt A er låst dér, hvor grafen skærer y-aksen. Træk i punkt B, så linjen bliver grafen for funktionen.';
  return 'Træk i punkterne A og B, så linjen bliver grafen for funktionen.';
}
function hintTekst(opg){
  if(opg.mode==='skyder') return 'I forskriften f(x) = ax + b er a tallet foran x, og b er tallet, der står alene. Prøv at flytte skyderne ét ad gangen og se, hvad der sker med linjen: Hvad gør a? Hvad gør b?';
  if(opg.mode==='laast') return 'A ligger allerede, hvor grafen skærer y-aksen. Gå 1 til højre fra A, og gå så a op (eller ned, hvis a er negativ). Dér ligger et punkt mere på grafen. Træk B derhen.';
  if(opg.niveau===2) return 'Din linjes forskrift står i venstre side. Flyt punkterne, til den bliver helt ens med f(x). Start med at sætte et punkt, hvor grafen skærer y-aksen (x = 0).';
  if(opg.step>1) return 'Husk, at hvert kvadrat er '+opg.step+' både på x-aksen og y-aksen. Find b, og sæt det ene punkt i (0, b). a gælder for 1 til højre, så hvis du går '+opg.step+' til højre, går grafen '+opg.step+' · a op (eller ned, hvis a er negativ). Er a et halvt tal, kan du gå '+(2*opg.step)+' til højre. Falder punktet uden for billedet, så gå mod venstre i stedet.';
  return 'Find b og a i forskriften. Sæt det ene punkt i (0, b), og brug a til at finde det næste.';
}
/* Størrelse på koordinatsystemet, så 1 enhed på x-aksen er lige så lang som 1 enhed på y-aksen. */
function synsfelt(W,H,step){
  var V=8*step;
  if(!(W>0&&H>0)) return {xr:V,yr:V};
  return W>=H ? {xr:V*W/H, yr:V} : {xr:V, yr:V*H/W};
}
/* Statistik */
function nyStat(){ return {ret:0,total:0}; }
