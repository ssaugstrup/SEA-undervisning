/* ============================================================
   Trin 7: Stykvise funktioner
   Generator, rettelse af Hvis(...)-forskrifter, graf med åbne og lukkede cirkler og levende graf (GeoGebra, med tegning som reserve).
   Model: n stykker. Stykke i gælder fra c0 til c1 og har forskriften a·x + b.
   Reglen i grænsen: x < c hører til stykket før grænsen, så grænsen selv hører til stykket efter (venstre lukket, højre åben).
   ============================================================ */

/* ---- Situationer. u = enhed for værdierne, så alle aflæsninger ligger på nettet. ---- */
var STYK = [
  {id:'taxa', pris:true, scene:'En taxa har en pris, der skifter, jo længere turen er.', x:'antal kørte km', f:'prisen i kr', xn:'km', pr:'hver km', yn:'prisen', ye:'kr', ylab:'Pris (kr)', xlab:'Kørte km', u:10, aV:[10,20,30], bV:[20,30,40,50], jV:[-20,-10,10,20,30], jP:0.8, c1:[2,3,4], w:[2,3], tail:[2,3]},
  {id:'ski', pris:true, scene:'En skiudlejning har en pris, der afhænger af, hvor mange dage man lejer udstyr.', x:'antal dage', f:'prisen i kr', xn:'dage', pr:'hver dag', yn:'prisen', ye:'kr', ylab:'Pris (kr)', xlab:'Dage', u:50, aV:[50,100,150], bV:[50,100,150], jV:[-100,-50,50,100], jP:0.8, c1:[2,3,4], w:[2,3], tail:[2,3]},
  {id:'parkering', pris:true, scene:'På en parkeringsplads afhænger prisen af, hvor længe bilen holder.', x:'antal timer', f:'prisen i kr', xn:'timer', pr:'hver time', yn:'prisen', ye:'kr', ylab:'Pris (kr)', xlab:'Timer', u:5, aV:[0,5,10,15,20], bV:[0,5,10,15], jV:[-10,-5,5,10,15,20], jP:0.8, c1:[2,3], w:[2,3], tail:[2,3]},
  {id:'haandbold', scene:'Til en håndboldtræning skyder spillerne på mål, og træneren tæller skuddene.', x:'antal minutter', f:'antal skud i alt', xn:'minutter', pr:'hvert minut', yn:'antallet af skud', ye:'', ylab:'Antal skud', xlab:'Minutter', u:2, aV:[0,2,4], bV:[0,2,4], jV:[], jP:0, c1:[3,4,5], w:[2,3], tail:[2,3]},
  {id:'fodbold', scene:'En fodboldspiller laver intervaltræning, hvor tempoet skifter.', x:'antal minutter', f:'den samlede løbedistance i meter', xn:'minutter', pr:'hvert minut', yn:'distancen', ye:'m', ylab:'Distance (m)', xlab:'Minutter', u:100, aV:[0,100,200,300], bV:[0], jV:[], jP:0, c1:[2,3,4], w:[2,3], tail:[2,3]},
  {id:'spring', scene:'En trampolinspringer træner og tæller, hvor mange spring der er lavet.', x:'antal minutter', f:'antal spring i alt', xn:'minutter', pr:'hvert minut', yn:'antallet af spring', ye:'', ylab:'Antal spring', xlab:'Minutter', u:2, aV:[2,4,6], bV:[0,2], jV:[], jP:0, c1:[3,4,5], w:[2,3], tail:[2,3]},
  {id:'langrend', scene:'En skiløber går langrend og skifter tempo undervejs.', x:'antal timer', f:'tilbagelagt afstand i km', xn:'timer', pr:'hver time', yn:'afstanden', ye:'km', ylab:'Afstand (km)', xlab:'Timer', u:5, aV:[5,10,15,20], bV:[0], jV:[], jP:0, c1:[1,2], w:[1,2], tail:[1,2]},
  {id:'cykel', scene:'En cykelrytter kører en tur med både flad vej og bakker.', x:'antal timer', f:'tilbagelagt afstand i km', xn:'timer', pr:'hver time', yn:'afstanden', ye:'km', ylab:'Afstand (km)', xlab:'Timer', u:10, aV:[10,20,30], bV:[0], jV:[], jP:0, c1:[1,2], w:[1,2], tail:[1,2]},
  {id:'tog', scene:'En rejse går med tog og bus, og farten skifter undervejs.', x:'antal timer', f:'tilbagelagt afstand i km', xn:'timer', pr:'hver time', yn:'afstanden', ye:'km', ylab:'Afstand (km)', xlab:'Timer', u:20, aV:[0,40,80,120], bV:[0], jV:[], jP:0, c1:[1,2], w:[1,2], tail:[1,2]}
];

function sFmtV(ctx,v){ return fmt(v)+(ctx.ye?' '+ctx.ye:''); }
function sVaerdi(P,x){
  var p=P.pieces, i;
  for(i=0;i<p.length-1;i++){ if(x<p[i].c1) return p[i].a*x+p[i].b; }
  return p[p.length-1].a*x+p[p.length-1].b;
}
function sStykeAt(P,x){ var p=P.pieces; for(var i=0;i<p.length-1;i++){ if(x<p[i].c1) return i; } return p.length-1; }
function sY0(p){ return p.a*p.c0+p.b; }
function sY1(p){ return p.a*p.c1+p.b; }
function sHvis(P){
  var p=P.pieces, d=[];
  for(var i=0;i<p.length-1;i++){ d.push('x < '+fm(p[i].c1)); d.push(sForsk(p[i])); }
  d.push(sForsk(p[p.length-1]));
  return 'Hvis('+d.join(', ')+')';
}
function sForsk(p){
  var t=(p.a===0?'':(p.a===1?'x':(p.a===-1?'-x':fm(p.a)+'x')));
  if(p.a===0) return fm(p.b);
  if(p.b>0) t+=' + '+fm(p.b); else if(p.b<0) t+=' - '+fm(-p.b);
  return t;
}
/* Antal løsninger til f(x) = P (bruges, så "find x" kun har ét svar) */
function sLoesninger(P,y){
  var res=[];
  P.pieces.forEach(function(p,i){
    if(p.a===0){ return; }
    var x=(y-p.b)/p.a, sidste=(i===P.pieces.length-1);
    if(x>=p.c0-1e-9 && (sidste?x<=p.c1+1e-9:x<p.c1-1e-9)) res.push(x);
  });
  return res;
}

/* ---- Generator ---- */
function sGenerer(niv,rng,ctx){
  ctx=ctx||(rnd01(rng)<0.55?vaelg(STYK.filter(function(c){return c.pris;}),rng):vaelg(STYK,rng));
  var n=niv===1?2:(niv===2?3:(rnd01(rng)<0.6?3:2));
  for(var forsoeg=0;forsoeg<500;forsoeg++){
    var cs=[vaelg(ctx.c1,rng)];
    if(n===3) cs.push(cs[0]+vaelg(ctx.w,rng));
    var xmax=cs[cs.length-1]+vaelg(ctx.tail,rng);
    var a=[],j=[],b=[vaelg(ctx.bV,rng)],i;
    for(i=0;i<n;i++) a.push(vaelg(ctx.aV,rng));
    for(i=0;i<n-1;i++){
      var spring=(ctx.jV.length>0&&rnd01(rng)<ctx.jP);
      j.push(spring?vaelg(ctx.jV,rng):0);
      if(j[i]===0&&a[i]===a[i+1]) { j[i]=-1; }   /* markeres som ugyldig */
      b.push(b[i]+(a[i]-a[i+1])*cs[i]+j[i]);
    }
    if(j.some(function(v){return v===-1;})) continue;
    if(xmax<5||(niv===1&&(cs[0]<2||xmax-cs[0]<2))) continue;
    var P={ctx:ctx,xmax:xmax,pieces:[]}, ok=true, ymax=0;
    for(i=0;i<n;i++){
      var p={c0:i===0?0:cs[i-1],c1:i===n-1?xmax:cs[i],a:a[i],b:b[i]};
      P.pieces.push(p);
      var v0=sY0(p), v1=sY1(p);
      if(v0<0||v1<0) ok=false;
      ymax=Math.max(ymax,v0,v1);
    }
    if(!ok||ymax>24*ctx.u||ymax<4*ctx.u) continue;
    P.jumps=j; P.ymax=ymax; P.vindue=sVindue(P);
    return P;
  }
  return null;
}
/* Nettet: tynde linjer for hver enhed u, tal for hver m·u */
function sVindue(P){
  var u=P.ctx.u, m=1, ymax=P.ymax, trin=[1,2,5,10];
  for(var i=0;i<trin.length;i++){ m=trin[i]; if(Math.ceil(ymax/(u*m))<=8) break; }
  var L=u*m, top=Math.max(2,Math.ceil(ymax/L))*L;
  return {xmax:P.xmax, ytop:top, u:u, L:L};
}

/* ---- Tegning ---- */
function tegnStykGraf(g){
  /* g: {pieces:[{c0,c1,a,b,vl,hl}], vindue:{xmax,ytop,u,L}, xlab, ylab, elev:true (blå tynd linje) } */
  var V=g.vindue, W=520, H=400, L=66, R=18, T=26, B=52;
  var iw=W-L-R, ih=H-T-B;
  function px(x){ return L+x/V.xmax*iw; }
  function py(y){ return T+ih-y/V.ytop*ih; }
  var s='<svg viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graf for en stykvis funktion">';
  s+='<rect x="'+L+'" y="'+T+'" width="'+iw+'" height="'+ih+'" fill="#fff" stroke="#c9d6d0"/>';
  var x, y;
  for(x=0;x<=V.xmax;x++) s+='<line x1="'+px(x)+'" y1="'+T+'" x2="'+px(x)+'" y2="'+(T+ih)+'" stroke="#dbe7e1" stroke-width="1"/>';
  for(y=0;y<=V.ytop+1e-9;y+=V.u) s+='<line x1="'+L+'" y1="'+py(y)+'" x2="'+(L+iw)+'" y2="'+py(y)+'" stroke="'+(Math.abs(y/V.L-Math.round(y/V.L))<1e-9?'#c3d3cb':'#e7efeb')+'" stroke-width="1"/>';
  s+='<line x1="'+L+'" y1="'+(T+ih)+'" x2="'+(L+iw)+'" y2="'+(T+ih)+'" stroke="#1d272d" stroke-width="2"/><line x1="'+L+'" y1="'+T+'" x2="'+L+'" y2="'+(T+ih)+'" stroke="#1d272d" stroke-width="2"/>';
  var xl=V.xmax>12?2:1;
  for(x=0;x<=V.xmax;x+=xl) s+='<text x="'+px(x)+'" y="'+(T+ih+17)+'" font-size="13" text-anchor="middle" fill="#41525a">'+x+'</text>';
  for(y=0;y<=V.ytop+1e-9;y+=V.L) s+='<text x="'+(L-8)+'" y="'+(py(y)+4)+'" font-size="13" text-anchor="end" fill="#41525a">'+fmt(y)+'</text>';
  s+='<text x="'+(L+iw/2)+'" y="'+(H-10)+'" font-size="14" text-anchor="middle" fill="#1d272d">'+(g.xlab||'x')+'</text>';
  s+='<text x="'+L+'" y="'+(T-9)+'" font-size="14" text-anchor="start" fill="#1d272d">'+(g.ylab||'f(x)')+'</text>';
  var farve=g.elev?'#2f6fb3':'#34ae89', kant=g.elev?'#1f4f86':'#1f7a5e';
  g.pieces.forEach(function(p){
    var y0=p.a*p.c0+p.b, y1=p.a*p.c1+p.b;
    s+='<line x1="'+px(p.c0)+'" y1="'+py(y0)+'" x2="'+px(p.c1)+'" y2="'+py(y1)+'" stroke="'+farve+'" stroke-width="4" stroke-linecap="round"/>';
  });
  /* cirkler: lukket = fyldt, åben = hvid med kant. Samler punkter i samme sted, så en lukket cirkel altid vinder. */
  var pkt={};
  function ret(x,y,lukket){ var k=x+'|'+y; if(!pkt[k]) pkt[k]={x:x,y:y,l:false}; if(lukket) pkt[k].l=true; }
  g.pieces.forEach(function(p){
    ret(p.c0,p.a*p.c0+p.b,p.vl!==false);
    ret(p.c1,p.a*p.c1+p.b,p.hl===true);
  });
  Object.keys(pkt).forEach(function(k){
    var q=pkt[k];
    s+='<circle cx="'+px(q.x)+'" cy="'+py(q.y)+'" r="6" fill="'+(q.l?kant:'#fff')+'" stroke="'+kant+'" stroke-width="2.5"/>';
  });
  return s+'</svg>';
}
/* Stykkerne i grafen for den rigtige funktion: venstre lukket, højre åben, bortset fra enden */
function sGrafPieces(P){
  return P.pieces.map(function(p,i){ return {c0:p.c0,c1:p.c1,a:p.a,b:p.b,vl:true,hl:i===P.pieces.length-1}; });
}
function sGraf(P){ return {styk:true,pieces:sGrafPieces(P),vindue:P.vindue,xlab:P.ctx.xlab,ylab:P.ctx.ylab}; }

/* ---- Tekst ---- */
function sRate(ctx,a){
  return a===0 ? 'ændrer '+ctx.yn+' sig ikke'
               : (a>0?'stiger ':'falder ')+ctx.yn+' med '+sFmtV(ctx,Math.abs(a))+' for '+ctx.pr;
}
function sTekst(P){
  var ctx=P.ctx, n=P.pieces.length, t=[];
  t.push('Ved start (x = 0) er '+ctx.yn+' '+sFmtV(ctx,P.pieces[0].b)+'.');
  P.pieces.forEach(function(p,i){
    if(i===0) t.push('De første '+fmt(p.c1)+' '+ctx.xn+' '+sRate(ctx,p.a)+'.');
    else {
      t.push('Fra og med '+fmt(p.c0)+' '+ctx.xn+' er '+ctx.yn+' '+sFmtV(ctx,sY0(p))+'. Derefter '+sRate(ctx,p.a)+(i<n-1?' indtil '+fmt(p.c1)+' '+ctx.xn:'')+'.');
    }
  });
  return t.join(' ');
}
function sIntro(P,medTekst){
  var ctx=P.ctx;
  var t=ctx.scene+' x er '+ctx.x+', og f(x) er '+ctx.f+'. Funktionen er kun defineret for 0 ≤ x ≤ '+fmt(P.xmax)+'.';
  return medTekst?t+' '+sTekst(P):t;
}

/* ---- Læsning og rettelse af Hvis(...) ---- */
function sDelTop(s){
  var res=[], d=0, cur='';
  for(var i=0;i<s.length;i++){
    var ch=s.charAt(i);
    if(ch==='(') d++; if(ch===')') d--;
    if(ch===','&&d===0){ res.push(cur); cur=''; } else cur+=ch;
  }
  res.push(cur); return res;
}
function sBetingelse(t){
  t=t.replace(/\s+/g,'');
  var m=t.match(/^x(<=|<)(-?\d+(?:\.\d+)?)$/);
  if(m) return {c:parseFloat(m[2]),lukket:m[1]==='<='};
  return null;
}
function parseHvis(s){
  var t=String(s).trim().replace(/[−–—]/g,'-').replace(/≤/g,'<=').replace(/;/g,',').replace(/\s*\*\s*/g,'*');
  t=t.replace(/^[a-zæøå]+\(x\)\s*=\s*/i,'');
  var m=t.match(/^(?:hvis|if)\s*\(([\s\S]*)\)\s*$/i);
  if(!m) return {fejl:'Jeg kan ikke læse formlen. Skriv den som i GeoGebra, fx Hvis(x < 5, 2x + 10, 3x).'};
  var arg=sDelTop(m[1]).map(function(x){ return x.trim(); });
  if(arg.length<3||arg.length%2===0) return {fejl:'Hvis skal have en betingelse og en forskrift for hvert stykke og til sidst en forskrift for det sidste stykke. Brug punktum som decimaltegn inde i Hvis, fx 0.5x.'};
  var st=[], i;
  for(i=0;i+1<arg.length;i+=2){
    var bet=sBetingelse(arg[i]); if(!bet) return {fejl:'Betingelsen "'+arg[i]+'" kan jeg ikke læse. Skriv den som x < 5.'};
    var f=parseForskrift(arg[i+1]); if(!f) return {fejl:'Forskriften "'+arg[i+1]+'" kan jeg ikke læse. Skriv den som fx 2x + 10.'};
    st.push({c:bet.c,lukket:bet.lukket,a:f.a,b:f.b});
  }
  var sidste=parseForskrift(arg[arg.length-1]);
  if(!sidste) return {fejl:'Den sidste forskrift "'+arg[arg.length-1]+'" kan jeg ikke læse.'};
  for(i=1;i<st.length;i++) if(st[i].c<=st[i-1].c) return {fejl:'Grænserne skal vokse: hver betingelse skal have en større x-værdi end den foregående.'};
  return {stykker:st,sidste:sidste};
}
function sElevVaerdi(E,x){
  for(var i=0;i<E.stykker.length;i++){
    var k=E.stykker[i];
    if(k.lukket?x<=k.c:x<k.c) return k.a*x+k.b;
  }
  return E.sidste.a*x+E.sidste.b;
}
/* Elevens funktion som stykker til tegning */
function sElevPieces(E,xmax){
  var res=[], m=E.stykker.length, i, left=0;
  for(i=0;i<=m;i++){
    var right=i<m?Math.min(Math.max(E.stykker[i].c,0),xmax):xmax;
    var f=i<m?E.stykker[i]:E.sidste;
    if(i<m&&right<=left){ continue; }
    res.push({c0:left,c1:right,a:f.a,b:f.b,vl:i===0?true:!E.stykker[i-1].lukket,hl:i<m?!!E.stykker[i].lukket:true});
    left=right;
  }
  return res;
}
/* Sammenligner en elevfunktion med den rigtige */
function sSammenlign(P,E){
  var n=P.pieces.length;
  var antalStykker=E.stykker.length+1;
  var fejl=[], i;
  var bruger=function(i){ return i<E.stykker.length?E.stykker[i]:E.sidste; };
  /* ens overalt? */
  var alleEns=true, xs=[];
  for(var x=0;x<=P.xmax+1e-9;x+=0.25) xs.push(x);
  P.pieces.forEach(function(p){ if(p.c1<P.xmax) xs.push(p.c1,p.c1-0.001,p.c1+0.001); });
  xs.forEach(function(x){ if(Math.abs(sVaerdi(P,x)-sElevVaerdi(E,x))>0.01) alleEns=false; });
  if(alleEns) return {ok:true,stykkeOk:P.pieces.map(function(){return true;})};
  if(antalStykker!==n) return {ok:false,antalFejl:true,besked:'Funktionen har '+n+' stykker, så Hvis skal have '+(n-1)+' betingelser og '+n+' forskrifter. Du har skrevet '+antalStykker+' forskrifter.'};
  var stykkeOk=[], bes=[];
  for(i=0;i<n;i++){
    var p=P.pieces[i], e=bruger(i), ok=true, dele=[];
    if(i<n-1&&Math.abs(e.c-p.c1)>1e-9){ ok=false; dele.push('grænsen'); }
    if(Math.abs(e.a-p.a)>0.005){ ok=false; dele.push('a'); }
    if(Math.abs(e.b-p.b)>0.005){ ok=false; dele.push('b'); }
    stykkeOk.push(ok);
    if(!ok) bes.push('Stykke '+(i+1)+': tjek '+dele.join(' og ')+'.');
  }
  var kunGraense=bes.length===0;
  if(kunGraense){
    return {ok:false,stykkeOk:stykkeOk,besked:'Stykkerne er rigtige, men i selve grænsen giver din funktion en forkert værdi. Tjek, om grænsen skal være < eller ≤: hvilket stykke gælder, når x er lig med grænsen?'};
  }
  var ekstra='';
  if(bes.some(function(b){return /b/.test(b.split(':')[1]);})) ekstra=' Husk: b er det tal, linjen ville have ved x = 0. Du kan finde det som b = (værdi i stykkets start) − a · (stykkets start).';
  return {ok:false,stykkeOk:stykkeOk,besked:bes.join(' ')+ekstra};
}

/* ---- Delopgaver ---- */
function sValgListe(rigtig,andre,rng){ return blandListe([rigtig].concat(andre),rng); }
function sFelterTilForskrift(P){
  var f=[];
  P.pieces.forEach(function(p,i){
    var sidste=(i===P.pieces.length-1), j=String.fromCharCode(8321+i);
    if(!sidste) f.push(felt('Stykke '+(i+1)+': x <','','tal'));
    f.push(felt('a'+j+' =','','tal'));
    f.push(felt('b'+j+' =','','tal'));
  });
  return f;
}
function sFacitFelter(P){
  var r=[];
  P.pieces.forEach(function(p,i){ if(i<P.pieces.length-1) r.push(fm(p.c1)); r.push(fm(p.a)); r.push(fm(p.b)); });
  return r;
}
/* Felterne fra niveau 2 til en elevfunktion */
function sFraFelter(P,svar){
  var n=P.pieces.length, v=svar.map(parseNum), k=0, i, E={stykker:[],sidste:null};
  for(i=0;i<n;i++){
    var c=null;
    if(i<n-1){ c=v[k++]; }
    var a=v[k++], b=v[k++];
    if((i<n-1&&c===null)||a===null||b===null) return null;
    if(i<n-1) E.stykker.push({c:c,lukket:false,a:a,b:b}); else E.sidste={a:a,b:b};
  }
  for(i=1;i<E.stykker.length;i++) if(E.stykker[i].c<=E.stykker[i-1].c) return null;
  return E;
}
function sGgbUdtryk(E,xmax){
  var d=[], num=function(v){ return String(Math.round(v*1e6)/1e6); }, ft=function(k){ return num(k.a)+'*x+'+num(k.b); };
  E.stykker.forEach(function(k){ d.push('x'+(k.lukket?'<=':'<')+num(k.c)); d.push(ft(k)); });
  d.push(ft(E.sidste));
  return 'If('+d.join(', ')+')';
}

function sTjekFelter(P,svar){
  var n=P.pieces.length, v=svar.map(parseNum);
  if(v.some(function(x){return x===null;})) return ulaeseligt();
  var E=sFraFelter(P,svar);
  var felterOk=[], k=0, bes=[], alt=true, i;
  for(i=0;i<n;i++){
    var p=P.pieces[i], d=[];
    if(i<n-1){ var okc=near(v[k],p.c1); felterOk.push(okc); if(!okc) d.push('grænsen'); k++; }
    var oka=near(v[k],p.a), okb=near(v[k+1],p.b);
    felterOk.push(oka,okb); if(!oka) d.push('a'); if(!okb) d.push('b'); k+=2;
    if(d.length){ alt=false; bes.push('Stykke '+(i+1)+': tjek '+d.join(' og ')+'.'); }
  }
  if(alt) return {ok:true,felterOk:felterOk,besked:'Rigtigt. Alle tre stykker er skrevet korrekt, og grænserne passer.'};
  var ekstra=bes.join(' ').indexOf(' b')>=0?' Husk: b er det tal, linjen ville have ved x = 0, altså b = (værdi i stykkets start) − a · (stykkets start).':'';
  return {ok:false,felterOk:felterOk,besked:bes.join(' ')+ekstra};
}

function sNiv3Sammenlign(P,rng){
  var ctx=P.ctx, mulige=[];
  var aListe=ctx.aV.concat([ctx.aV[ctx.aV.length-1]+ctx.u]);
  P.pieces.forEach(function(p,i){
    for(var xs=p.c0+1;xs<=p.c1-1+1e-9;xs++){
      if(xs<1||xs>P.xmax-1) continue;
      aListe.forEach(function(ag){ if(ag!==p.a) mulige.push({i:i,xs:xs,ag:ag}); });
    }
  });
  for(var t=0;t<mulige.length*2&&mulige.length;t++){
    var m=mulige[Math.floor(rnd01(rng)*mulige.length)], p=P.pieces[m.i];
    var bg=sVaerdi(P,m.xs)-m.ag*m.xs;
    if(bg<0||bg>ctx.bV[ctx.bV.length-1]+4*ctx.u) continue;
    var ag=m.ag;
    var d=function(x){ return ag*x+bg-sVaerdi(P,x); };
    var skift=0, sidste=null, x;
    for(x=0;x<=P.xmax+1e-9;x+=0.05){
      var v=d(x); if(Math.abs(v)<1e-9) v=0;
      var sg=v>0?1:(v<0?-1:0);
      if(sg===0) continue;
      if(sidste!==null&&sg!==sidste) skift++;
      sidste=sg;
    }
    if(skift!==1) continue;
    var xstar=(p.b-bg)/(ag-p.a);
    if(xstar<p.c0+0.4||xstar>p.c1-0.4) continue;
    var efter=d(Math.min(P.xmax,xstar+0.3));
    return {ag:ag,bg:bg,xstar:xstar,laverEfter:efter<0};
  }
  return null;
}

function sNiv1(P,rng){
  var ctx=P.ctx, p1=P.pieces[0], p2=P.pieces[1], c=p1.c1, X=P.xmax, spring=P.jumps[0]!==0;
  var graf=sGraf(P);
  var k1=tilfaeldig(1,c-1,rng);
  var k2=tilfaeldig(c+1,X-1,rng); if(k2<=c) k2=Math.min(X,c+1);
  var yAfl=function(k){ return sVaerdi(P,k); };
  var tjekAfl=function(k,vaerdi,hvorfor){ return function(s){ var v=parseNum(s[0]); if(v===null) return ulaeseligt();
    if(near(v,vaerdi,0.005)) return {ok:true,besked:'Rigtigt. Ved x = '+fmt(k)+' er f(x) = '+sFmtV(ctx,vaerdi)+'.'};
    return {ok:false,besked:'Ikke helt. Find x = '+fmt(k)+' på den vandrette akse, gå lodret op til grafen, og aflæs y-værdien på den lodrette akse. '+hvorfor};
  }; };
  var dele=[];
  dele.push(del('a','Aflæs f('+fmt(k1)+').',[felt('f('+fmt(k1)+') =','','tal')],'Find '+fmt(k1)+' på x-aksen, gå lodret til grafen, og aflæs tallet på y-aksen. Se på, hvilket stykke af grafen du rammer.',tjekAfl(k1,yAfl(k1),''),[fm(yAfl(k1))]));
  dele.push(del('b','Aflæs f('+fmt(k2)+').',[felt('f('+fmt(k2)+') =','','tal')],'Samme metode: find '+fmt(k2)+' på x-aksen, gå lodret til grafen, og aflæs y. Nu rammer du det andet stykke.',tjekAfl(k2,yAfl(k2),''),[fm(yAfl(k2))]));
  dele.push(del('c','Ved hvilken x skifter reglen? Skriv x-værdien, hvor grafen '+(spring?'springer':'knækker')+'.',[felt('x =','','tal')],'Find stedet, hvor grafen skifter fra det første stykke til det andet. '+(spring?'Se efter de to cirkler over hinanden.':'Se efter det sted, hvor hældningen ændrer sig.'),function(s){
    var v=parseNum(s[0]); if(v===null) return ulaeseligt();
    if(near(v,c)) return {ok:true,besked:'Rigtigt. Reglen skifter ved x = '+fmt(c)+'.'};
    return {ok:false,besked:'Ikke helt. Se på x-aksen, hvor det første stykke slutter, og det næste begynder.'};
  },[fm(c)]));
  var fc=sY0(p2), ft=sY1(p1);
  dele.push(del('d','Hvad er f('+fmt(c)+')? Tænk på, hvilken cirkel der er lukket.',[felt('f('+fmt(c)+') =','','tal')],'En lukket (udfyldt) cirkel betyder, at punktet hører til grafen. En åben cirkel betyder, at punktet ikke hører til. Aflæs y-værdien ved den lukkede cirkel i x = '+fmt(c)+'.',function(s){
    var v=parseNum(s[0]); if(v===null) return ulaeseligt();
    if(near(v,fc)) return {ok:true,besked:'Rigtigt. I x = '+fmt(c)+' er f('+fmt(c)+') = '+sFmtV(ctx,fc)+', fordi det er den lukkede cirkel, der hører til grafen.'};
    if(spring&&near(v,ft)) return {ok:false,besked:'Det er værdien ved den åbne cirkel. Den hører ikke til grafen. Aflæs den lukkede cirkel i stedet.'};
    return {ok:false,besked:'Ikke helt. Find x = '+fmt(c)+', og aflæs y-værdien ved den lukkede cirkel.'};
  },[fm(fc)]));
  var iv1=['0 ≤ x < '+fmt(c),'0 ≤ x ≤ '+fmt(c),'0 < x < '+fmt(c)], iv2=[fmt(c)+' ≤ x ≤ '+fmt(X),fmt(c)+' < x ≤ '+fmt(X),fmt(c)+' ≤ x < '+fmt(X)];
  var ok1=[iv1[0]].concat(spring?[]:[iv1[1]]), ok2=[iv2[0]].concat(spring?[]:[iv2[1]]);
  dele.push(del('e','Vælg de to intervaller, så de passer til grafen.',[felt('Første stykke:','','valg',blandListe(iv1.slice(),rng)),felt('Andet stykke:','','valg',blandListe(iv2.slice(),rng))],
    'Kig på cirklerne. Er cirklen i x = '+fmt(c)+' åben for det første stykke, skal der stå < '+fmt(c)+'. Er den lukket for det andet stykke, skal der stå ≤ eller ≥ '+fmt(c)+'.',function(s){
    var a=ok1.indexOf(s[0])>=0, b=ok2.indexOf(s[1])>=0;
    if(a&&b) return {ok:true,felterOk:[true,true],besked:'Rigtigt. Det første stykke gælder til lige før '+fmt(c)+', og det andet stykke gælder fra og med '+fmt(c)+' til '+fmt(X)+'.'};
    return {ok:false,felterOk:[a,b],besked:'Ikke helt. Se på, hvilken af grafens to cirkler der er lukket i x = '+fmt(c)+', og tjek om 0 og '+fmt(X)+' er med.'};
  },[ok1[0],ok2[0]]));
  var h2=function(){ return 'Gå 1 til højre på det andet stykke og se, hvor meget grafen går op eller ned.'; };
  dele.push(del('f','Hvor meget ændrer '+ctx.yn+' sig for '+ctx.pr+' i det andet stykke? Skriv a for det andet stykke (negativt tal, hvis grafen falder).',[felt('a =','','tal')],h2(),function(s){
    var v=parseNum(s[0]); if(v===null) return ulaeseligt();
    if(near(v,p2.a)) return {ok:true,besked:'Rigtigt. I det andet stykke ændrer '+ctx.yn+' sig med '+fmt(p2.a)+' '+(ctx.ye||'')+' for '+ctx.pr+'.'};
    return {ok:false,besked:'Ikke helt. a er, hvor meget y ændrer sig, når x bliver 1 større. Aflæs to punkter på det andet stykke, og find ændringen i y delt med ændringen i x.'};
  },[fm(p2.a)]));
  dele.forEach(function(d,i){ if(i<2) d.regn=false; });
  return {niveau:1,intro:ctx.scene+' Grafen viser '+ctx.yn+' som funktion af '+ctx.x+'. En lukket cirkel hører til grafen, en åben cirkel hører ikke til.',graf:graf,dele:dele,vindue:P.vindue};
}

function sNiv2(P,rng){
  var ctx=P.ctx, n=P.pieces.length, c1=P.pieces[0].c1, c2=P.pieces[1].c1, X=P.xmax;
  var skabelon='Hvis(x < c₁, a₁·x + b₁, x < c₂, a₂·x + b₂, a₃·x + b₃)';
  var dele=[];
  var a=del('a','Opstil forskriften som i GeoGebra: '+skabelon+'. Skriv tallene i felterne. Se grafen i GeoGebra, mens du skriver.',sFelterTilForskrift(P),
    'Grænserne c₁ og c₂ står i teksten (hvor reglen skifter). a er tallet "for hver" i hvert stykke. b er det tal, linjen ville have ved x = 0. Du finder det ved at tage værdien i stykkets start og trække a · (stykkets start) fra. Er a = 0, er b lig med værdien.',
    function(s){ return sTjekFelter(P,s); },sFacitFelter(P));
  dele.push(a);
  var k2=tilfaeldig(c1+1,c2-1,rng); if(c2-c1<2) k2=c1;
  var dk=del('b','Beregn f('+fmt(k2)+').',[felt('f('+fmt(k2)+') =','','tal')],'Find først det stykke, som x = '+fmt(k2)+' ligger i. Sæt så '+fmt(k2)+' ind i det stykkes forskrift.',function(s){
    return tjekBeregn(s,sVaerdi(P,k2),'Find stykket, som x = '+fmt(k2)+' ligger i, og sæt tallet ind i dets forskrift.');
  },[fm(sVaerdi(P,k2))]); dk.regn=true; dele.push(dk);
  var dc=del('c','Beregn f('+fmt(c2)+'). Tænk på, hvilket stykke der gælder præcis i x = '+fmt(c2)+'.',[felt('f('+fmt(c2)+') =','','tal')],'Betingelsen x < '+fmt(c2)+' er ikke opfyldt, når x er lig med '+fmt(c2)+'. Så det er det næste stykke, der gælder i x = '+fmt(c2)+'.',function(s){
    var v=parseNum(s[0]); if(v===null) return ulaeseligt();
    var rigtig=sVaerdi(P,c2), forkert=P.pieces[1].a*c2+P.pieces[1].b;
    if(near(v,rigtig)) return {ok:true,besked:'Rigtigt. I x = '+fmt(c2)+' gælder det sidste stykke, fordi x < '+fmt(c2)+' ikke er opfyldt. f('+fmt(c2)+') = '+sFmtV(ctx,rigtig)+'.'};
    if(P.jumps[1]!==0&&near(v,forkert)) return {ok:false,besked:'Du har brugt forskriften for stykket før grænsen. Men i x = '+fmt(c2)+' er betingelsen x < '+fmt(c2)+' falsk, så det næste stykke gælder.'};
    return {ok:false,besked:'Ikke helt. Find det stykke, der gælder i x = '+fmt(c2)+', og sæt '+fmt(c2)+' ind i dets forskrift.'};
  },[fm(sVaerdi(P,c2))]); dc.regn=true; dele.push(dc);
  /* find x: vælg et x med kun én løsning, helst i det sidste stykke */
  var kx=null, Py=null;
  for(var pi=n-1;pi>=0&&kx===null;pi--){
    var pp=P.pieces[pi]; if(pp.a===0) continue;
    for(var k=pp.c0+1;k<=pp.c1-(pi===n-1?0:1);k++){
      var y=sVaerdi(P,k);
      if(sLoesninger(P,y).length===1&&y>0){ kx=k; Py=y; if(rnd01(rng)<0.4) break; }
    }
  }
  if(kx===null) return null;
  var dx=del('d','For hvilken x er f(x) = '+fmt(Py)+'?',[felt('x =','','tal')],'Prøv at finde ud af, hvilket stykke '+fmt(Py)+' kan ligge i. Sæt forskriften for det stykke lig med '+fmt(Py)+', og løs ligningen.',function(s){
    var v=parseNum(s[0]); if(v===null) return ulaeseligt();
    var los=sLoesninger(P,Py);
    if(los.some(function(x){return near(v,x,0.006);})) return {ok:true,besked:'Rigtigt. f('+fmt(v)+') = '+fmt(Py)+'.'};
    return {ok:false,besked:'Ikke helt. Sæt forskriften for det rigtige stykke lig med '+fmt(Py)+', og løs ligningen. Tjek bagefter, at x ligger i stykkets interval.'};
  },[fm(sLoesninger(P,Py)[0])]); dx.regn=true; dele.push(dx);
  var live={del:0,bygg:function(svar){
    var E=sFraFelter(P,svar); if(!E) return {ggb:null,pieces:null,fejl:'Udfyld alle felter med tal, så tegnes grafen.'};
    return {ggb:sGgbUdtryk(E,X),pieces:sElevPieces(E,X)};
  }};
  return {niveau:2,intro:sIntro(P,true),dele:dele,vindue:P.vindue,live:live,styk:P,graf:null};
}

function sNiv3(P,rng){
  var ctx=P.ctx, n=P.pieces.length, X=P.xmax, dele=[];
  var hvis=sHvis(P);
  var a=del('a','Skriv hele forskriften som i GeoGebra med Hvis( … ). Grænserne skrives som x < tal. Brug punktum som decimaltegn.',[felt('f(x) =','','forskrift')],
    'Brug formen Hvis(x < c, forskrift for stykke 1, forskrift for stykke 2). Har du tre stykker, skriver du en betingelse mere. Find a og b i hvert stykke: a er ændringen "for hver", og b er det tal, linjen ville have ved x = 0, altså værdien i stykkets start minus a · stykkets start.',
    function(s){
      var E=parseHvis(s[0]); if(E.fejl) return {ok:false,besked:E.fejl};
      var r=sSammenlign(P,E);
      if(r.ok) return {ok:true,besked:'Rigtigt. Din forskrift passer til alle '+n+' stykker.'};
      return {ok:false,besked:r.besked};
    },[hvis]);
  dele.push(a);
  var c=P.pieces[0].c1;
  var dk=del('b','Beregn f('+fmt(c)+').',[felt('f('+fmt(c)+') =','','tal')],'Tænk på, hvilket stykke der gælder præcis i x = '+fmt(c)+', når betingelsen er x < '+fmt(c)+'.',function(s){
    var v=parseNum(s[0]); if(v===null) return ulaeseligt();
    var rigtig=sVaerdi(P,c), forkert=P.pieces[0].a*c+P.pieces[0].b;
    if(near(v,rigtig)) return {ok:true,besked:'Rigtigt. f('+fmt(c)+') = '+sFmtV(ctx,rigtig)+'.'};
    if(P.jumps[0]!==0&&near(v,forkert)) return {ok:false,besked:'Det er værdien for stykket før grænsen. Men x < '+fmt(c)+' er falsk, når x = '+fmt(c)+', så det næste stykke gælder.'};
    return {ok:false,besked:'Ikke helt. Find det stykke, der gælder i x = '+fmt(c)+', og sæt tallet ind.'};
  },[fm(sVaerdi(P,c))]); dk.regn=true; dele.push(dk);
  var G=sNiv3Sammenlign(P,rng);
  var ord=ctx.pris?'billigere':'lavere';
  if(G){
    var rate=ctx.pris?'Tilbud B':'Forløb B';
    var tekst=rate+': '+ctx.yn+' er '+sFmtV(ctx,G.bg)+' ved start, og derefter '+sRate(ctx,G.ag)+'. Sammenlign med funktionen i delopgave a).';
    var valg=['større end','mindre end'], rigtigValg=G.laverEfter?valg[0]:valg[1];
    var dd=del('c',tekst+' For hvilke x er '+rate+' '+ord+' end funktionen f? Vælg og skriv grænsen (afrundet til 1 decimal).',
      [felt(rate+' er '+ord+', når x er','','valg',valg.slice()),felt('grænsen x =','','tal')],
      'Tegn B som en ekstra linje i GeoGebra, og se, hvor den skærer grafen for f. Eller sæt forskriften for B lig med forskriften for det stykke af f, hvor de skærer hinanden. Husk at tjekke, at x ligger i stykkets interval.',
      function(s){
        var v=parseNum(s[1]); if(v===null) return ulaeseligt();
        var okV=(s[0]===rigtigValg), okX=near(v,G.xstar,0.06);
        if(okV&&okX) return {ok:true,felterOk:[true,true],besked:'Rigtigt. De skærer hinanden i x ≈ '+fmt(Math.round(G.xstar*10)/10)+', og '+rate+' er '+ord+' for x '+(G.laverEfter?'større':'mindre')+' end det.'};
        var m=!okX?'Grænsen passer ikke. Find det x, hvor B og f giver samme værdi, i det stykke, de skærer hinanden.':'Grænsen er rigtig, men tjek retningen: er B '+ord+' til højre eller til venstre for skæringspunktet?';
        return {ok:false,felterOk:[okV,okX],besked:m};
      },[rigtigValg,fm(Math.round(G.xstar*10)/10)]);
    dd.regn=true; dele.push(dd);
  }
  /* tolkning med sætningsstarter */
  var bi=0, bs=0; P.jumps.forEach(function(v,i){ if(Math.abs(v)>bs){ bs=Math.abs(v); bi=i; } });
  var cb=P.pieces[bi].c1, spring=bs>0, jb=P.jumps[bi], p2=P.pieces[bi+1], p1=P.pieces[bi];
  var starter=spring?'I x = '+fmt(cb)+' er der et spring på '+fmt(bs)+(ctx.ye?' '+ctx.ye:'')+', og det betyder, at':'I x = '+fmt(cb)+' er der et knæk, og det betyder, at';
  var model=spring?('I x = '+fmt(cb)+' er der et spring på '+fmt(bs)+(ctx.ye?' '+ctx.ye:'')+', og det betyder, at '+ctx.yn+' pludselig '+(jb>0?'stiger':'falder')+' med '+fmt(bs)+(ctx.ye?' '+ctx.ye:'')+', når x når '+fmt(cb)+'.'):('I x = '+fmt(cb)+' er der et knæk, og det betyder, at '+ctx.yn+' fra '+fmt(cb)+' '+sRate(ctx,p2.a)+'.');
  var ds=del('d','Fuldfør sætningen med dine egne ord, og forklar, hvad det betyder i situationen.',[felt(starter,'','saetning')],
    spring?'Hvad sker der med '+ctx.yn+' lige ved '+fmt(cb)+'? Stiger eller falder den, og med hvor meget?':'Hvad ændrer sig i '+ctx.yn+' efter '+fmt(cb)+'? Skriv det nye tal for '+ctx.pr+'.',
    function(s){
      var A=s[0]||'', tA=tal_i_tekst(A);
      if(spring){
        var harTal=tA.some(function(v){return near(v,bs);});
        var ret=indeholder(A,jb>0?ORD_STIGER.concat(['spring','pludselig','højere','dyrere','tillæg']):ORD_FALDER.concat(['rabat','billigere','pludselig','lavere','spring']));
        var forkertRet=indeholder(A,jb>0?['falder','rabat','billigere','mindre','lavere']:['stiger','dyrere','tillæg','højere','mere']);
        if(!harTal) return {ok:false,besked:'Brug tallet '+fmt(bs)+' i din sætning: hvor stor er ændringen i '+ctx.yn+'? (Siden leder efter bestemte ord. Prøv en anden formulering, hvis du mener, at dit svar er rigtigt, eller meld pas og få et eksempel.)'};
        if(forkertRet&&!ret) return {ok:false,besked:'Tjek retningen: springet er '+(jb>0?'opad':'nedad')+'.'};
        if(!ret) return {ok:false,besked:'Skriv, om '+ctx.yn+' stiger eller falder ved springet. (Siden leder efter bestemte ord. Prøv gerne en anden formulering.)'};
        return {ok:true,besked:'Rigtigt. Du har forklaret springet med dine egne ord.'};
      }
      var harA=tA.some(function(v){return near(v,Math.abs(p2.a));}) || p2.a===0;
      var skift=indeholder(A,['ændrer','skifter','hurtigere','langsommere','hældning','ny regel','derefter','herefter','fra nu','stiger','falder','nyt','anden']);
      if(!harA) return {ok:false,besked:'Brug det nye tal for '+ctx.pr+' i din sætning: '+fmt(Math.abs(p2.a))+'. (Siden leder efter bestemte ord. Prøv gerne en anden formulering.)'};
      if(!skift) return {ok:false,besked:'Skriv, hvad der ændrer sig efter knækket, fx hvor hurtigt '+ctx.yn+' ændrer sig.'};
      return {ok:true,besked:'Rigtigt. Du har forklaret knækket med dine egne ord.'};
    },[model]);
  dele.push(ds);
  var live={del:0,bygg:function(svar){
    var E=parseHvis(svar[0]||''); if(E.fejl) return {ggb:null,pieces:null,fejl:E.fejl};
    return {ggb:sGgbUdtryk(E,X),pieces:sElevPieces(E,X)};
  }};
  return {niveau:3,intro:sIntro(P,true),dele:dele,vindue:P.vindue,live:live,styk:P,graf:null,verktoej:['<',',']};
}

/* ---- Opgaven ---- */
function genStykvis(niveau,rng){
  var o=null;
  for(var t=0;t<60&&!o;t++){
    var P=sGenerer(niveau,rng);
    if(!P) continue;
    var kand=niveau===1?sNiv1(P,rng):(niveau===2?sNiv2(P,rng):sNiv3(P,rng));
    if(kand&&(niveau!==3||kand.dele.length===4)) o=kand;
  }
  if(!o){ var P2=sGenerer(niveau,rng,STYK[0]); o=niveau===1?sNiv1(P2,rng):(niveau===2?sNiv2(P2,rng):sNiv3(P2,rng)); }
  o.niveauTekst=['Støttet: to stykker og en graf. Du aflæser og vælger.','Standard: tre stykker i en tekst. Strukturen står der, og du udfylder tallene.','Udfordring: du skriver hele forskriften selv, sammenligner med et tilbud og forklarer med egne ord.'][niveau-1];
  return o;
}

/* ---- Levende graf: GeoGebra, og en tegning som reserve ---- */
var SL=null;
function stykHentGeoGebra(klar,fejl){
  if(typeof GGBApplet!=='undefined'){ klar(); return; }
  if(window.__ggbLaeser){ window.__ggbLaeser.push([klar,fejl]); return; }
  window.__ggbLaeser=[[klar,fejl]];
  var sc=document.createElement('script'); sc.src='https://www.geogebra.org/apps/deployggb.js'; sc.async=true;
  sc.onload=function(){ var l=window.__ggbLaeser; window.__ggbLaeser=null; l.forEach(function(x){ x[0](); }); };
  sc.onerror=function(){ var l=window.__ggbLaeser; window.__ggbLaeser=null; l.forEach(function(x){ x[1](); }); };
  document.head.appendChild(sc);
}
function stykLiveStart(kort,opg){
  var V=opg.vindue, tid=Date.now();
  kort.innerHTML='';
  var wrap=document.createElement('div'); wrap.className='stykLive';
  var ggbDiv=document.createElement('div'); ggbDiv.className='ggbStyk'; ggbDiv.hidden=true;
  var svgDiv=document.createElement('div'); svgDiv.className='svgStyk';
  var msg=document.createElement('p'); msg.className='grafnote'; msg.textContent='Henter GeoGebra … Imens ser du en tegning af din forskrift.';
  wrap.appendChild(ggbDiv); wrap.appendChild(svgDiv); wrap.appendChild(msg); kort.appendChild(wrap);
  var tom=sGraf(opg.styk); tom.pieces=[]; tom.elev=true;
  SL={id:tid,klar:false,api:null,seneste:null,ggbDiv:ggbDiv,svgDiv:svgDiv,msg:msg,opg:opg};
  svgDiv.innerHTML=tegnStykGraf(tom);
  var W=Math.max(280,Math.min(520,(kort.clientWidth||520)-28)), H=Math.round(W*0.76), mine=SL;
  stykHentGeoGebra(function(){
    if(SL!==mine) return;
    try{
      var app=new GGBApplet({appName:'graphing',width:W,height:H,showToolBar:false,showAlgebraInput:false,showMenuBar:false,showResetIcon:false,showZoomButtons:false,allowStyleBar:false,enableRightClick:false,enableShiftDragZoom:false,enableLabelDrags:false,perspective:'G',language:'en',appletOnLoad:function(api){
        if(SL!==mine) return;
        mine.api=api; mine.klar=true; ggbDiv.hidden=false; svgDiv.hidden=true; msg.textContent='Grafen tegnes i GeoGebra, mens du skriver.';
        try{ api.setAxesVisible(true,true); api.setGridVisible(true); api.setCoordSystem(-V.xmax*0.08,V.xmax*1.08,-V.ytop*0.08,V.ytop*1.08); }catch(e){}
        stykLiveOpdater(mine.seneste);
      }},true);
      app.inject(ggbDiv);
    }catch(e){ msg.textContent='GeoGebra kunne ikke starte. Du ser en tegning af din forskrift i stedet.'; }
  },function(){ if(SL===mine) msg.textContent='GeoGebra kunne ikke hentes. Du ser en tegning af din forskrift i stedet.'; });
  setTimeout(function(){ if(SL===mine&&!mine.klar&&!/kunne ikke/.test(msg.textContent)) msg.textContent='GeoGebra bruger lang tid. Imens ser du en tegning af din forskrift.'; },9000);
}
function stykLiveOpdater(r){
  if(!SL) return;
  SL.seneste=r;
  var opg=SL.opg, g=sGraf(opg.styk); g.elev=true; g.pieces=(r&&r.pieces)?r.pieces:[];
  SL.svgDiv.innerHTML=tegnStykGraf(g);
  if(SL.klar&&SL.api){
    try{
      if(r&&r.ggb){
        SL.api.evalCommand('f(x)=If(x>=0 && x<='+opg.styk.xmax+', '+r.ggb+')');
        SL.api.setColor('f',52,174,137); SL.api.setLineThickness('f',6); SL.api.setLabelVisible('f',false);
      } else if(!r||!r.ggb){ SL.api.deleteObject('f'); }
    }catch(e){}
  }
  var fm_=SL.msg;
  if(r&&r.fejl) fm_.textContent=r.fejl; else if(SL.klar) fm_.textContent='Grafen tegnes i GeoGebra, mens du skriver.';
}
function stykLiveBind(inputs,opg){
  var timer=null;
  function opd(){ var v=inputs.map(function(x){ return x.value.trim(); }); var r=opg.live.bygg(v); stykLiveOpdater(r); }
  inputs.forEach(function(x){ x.addEventListener('input',function(){ clearTimeout(timer); timer=setTimeout(opd,200); }); });
  opd();
}

/* Eksempel til teorisiden (fast) */
function sEksempel(){
  var ctx=STYK[0];
  var P={ctx:ctx,xmax:8,pieces:[{c0:0,c1:4,a:20,b:30},{c0:4,c1:8,a:8,b:88}],jumps:[0]}; P.ymax=0; P.pieces.forEach(function(p){ P.ymax=Math.max(P.ymax,sY0(p),sY1(p)); });
  P.vindue=sVindue(P);
  return sGraf(P);
}
