(function(){
  var NOEGLE='sea_graf_jagt_v1';
  var G={niveau:1,een:false,stat:nyStat()};
  try{ var l=JSON.parse(localStorage.getItem(NOEGLE)||'null'); if(l&&l.stat){ G.stat=l.stat; G.niveau=l.niveau||1; G.een=!!l.een; } }catch(e){}
  function gem(){ try{ localStorage.setItem(NOEGLE,JSON.stringify(G)); }catch(e){} }
  var $=function(id){ return document.getElementById(id); };
  var S={synlig:false,startet:false,opg:null,api:null,klar:false,tjekket:false,laast:false,hintBrugt:false,sa:0,sb:0,liveTekst:'',W:0,H:0};
  var vis=function(f){ try{ f(); }catch(e){} };

  function visStat(){ $('sRet').textContent=G.stat.ret; $('sTotal').textContent=G.stat.total; }
  function byggNiveauer(){
    var r=$('niveauer'); r.innerHTML='';
    NIVEAUER.forEach(function(n){
      var b=document.createElement('button'); b.type='button'; b.className='opt'+(G.niveau===n.id?' on':''); b.textContent=n.navn;
      b.onclick=function(){ if(G.niveau===n.id) return; G.niveau=n.id; gem(); byggNiveauer(); ny(); };
      r.appendChild(b);
    });
    $('niveauTekst').textContent=NIVEAUER[G.niveau-1].tekst;
    var p=$('prove'); p.innerHTML='';
    var eb=document.createElement('button'); eb.type='button'; eb.className='opt'+(G.een?' on':''); eb.textContent='Kun ét forsøg';
    eb.onclick=function(){ G.een=!G.een; gem(); byggNiveauer(); ny(); };
    p.appendChild(eb);
    $('proveTekst').textContent=G.een?'Du kan kun tjekke én gang, og så låses grafen. Du får den rigtige graf at se, hvis du tager fejl.':'Slå til for at øve som til prøven: ét forsøg pr. opgave.';
  }
  /* Hint koster på niveau 3 og i prøvemodus: åbner du hintet, før du tjekker, tæller opgaven ikke som rigtig første forsøg */
  function koster(){ return G.een||G.niveau===3; }
  function opdHintKnap(){ $('hintKnap').textContent=koster()?'Hint (koster)':'Hint'; $('hintKnap').title=koster()?'Hvis du åbner hintet, før du tjekker, tæller opgaven ikke som rigtig første forsøg':''; }
  function visFb(ok,tekst){ var f=$('fb'); f.hidden=false; f.className='fb '+(ok?'ok':'fejl'); f.textContent=(ok?'✓ ':'✗ ')+tekst; }

  /* ---- Udseende og akser i GeoGebra ---- */
  function paenOp(){
    if(!S.klar) return;
    var api=S.api, o=S.opg, st=o.step, sf=synsfelt(S.W,S.H,st);
    vis(function(){ api.setPerspective('G'); });
    vis(function(){ api.setCoordSystem(-sf.xr,sf.xr,-sf.yr,sf.yr); });
    vis(function(){ api.setAxesVisible(true,true); });
    vis(function(){ api.setGridVisible(true); });
    /* Enhed på akserne: hvert trin er 'step' (1 som grundenhed). Tallene på akserne vises for hvert trin. */
    vis(function(){ api.setAxisSteps(1,st,st,st); });
    vis(function(){ api.setColor('l',52,174,137); });
    vis(function(){ api.setLineThickness('l',6); });
    vis(function(){ api.setLabelVisible('l',false); });
    if(o.mode==='skyder'){
      vis(function(){ api.setVisible('sa',false); });
      vis(function(){ api.setVisible('sb',false); });
    } else {
      vis(function(){ api.setPointCapture(1,1); }); /* punkterne snapper til nettet */
      ['A','B'].forEach(function(n){
        vis(function(){ api.setColor(n,217,72,15); });
        vis(function(){ api.setPointSize(n,6); });
        vis(function(){ api.setLabelVisible(n,true); });
        vis(function(){ api.setLabelStyle(n,0); }); /* kun navnet på tegningen. Koordinaterne står i venstre side. */
      });
      if(o.mode==='laast'){
        vis(function(){ api.setFixed('A',true,false); });
        vis(function(){ api.setColor('A',29,39,45); });
      }
    }
  }
  /* Bygger tegningen op fra bunden til den aktuelle opgave */
  function opsaet(){
    var o=S.opg, st=o.step, skyd=(o.mode==='skyder'), s=o.start;
    $('skydere').hidden=!skyd; $('live').hidden=false;
    $('nulKnap').textContent=skyd?'Nulstil skyderne':(o.mode==='laast'?'Sæt B tilbage':'Sæt punkterne tilbage');
    if(skyd){
      var s0=skyderStart(st); S.sa=s0.a; S.sb=s0.b;
      var sA=$('sA'), sB=$('sB');
      sA.min=-5; sA.max=5; sA.step=1; sA.value=S.sa;
      sB.min=-8*st; sB.max=8*st; sB.step=st; sB.value=S.sb;
      visSkydeTal();
    }
    if(!S.klar) return;
    var api=S.api;
    vis(function(){ api.newConstruction(); });
    if(skyd){
      api.evalCommand('sa='+S.sa); api.evalCommand('sb='+S.sb);
      api.evalCommand('l=Line((0,sb),(1,sa+sb))');
    } else {
      api.evalCommand('A=('+s.A.x+','+s.A.y+')');
      api.evalCommand('B=('+s.B.x+','+s.B.y+')');
      api.evalCommand('l=Line(A,B)');
    }
    paenOp();
    setTimeout(paenOp,400);
  }
  function visSkydeTal(){ $('vA').textContent=fmt(S.sa); $('vB').textContent=fmt(S.sb); if(typeof opdaterLive==='function') opdaterLive(); }
  $('sA').addEventListener('input',function(){ S.sa=+this.value; vis(function(){ S.api.setValue('sa',S.sa); }); visSkydeTal(); });
  $('sB').addEventListener('input',function(){ S.sb=+this.value; vis(function(){ S.api.setValue('sb',S.sb); }); visSkydeTal(); });

  function laesPunkter(){
    var api=S.api;
    return {A:{x:api.getXcoord('A'),y:api.getYcoord('A')}, B:{x:api.getXcoord('B'),y:api.getYcoord('B')}};
  }
  /* Viser elevens linje og punkternes koordinater i venstre side. Opdateres, mens eleven trækker. */
  function opdaterLive(){
    var o=S.opg; if(!o||$('live').hidden) return;
    var t='';
    if(o.mode==='skyder'){
      t='<b>Din linje:</b> '+linjeTekst(S.sa,S.sb);
    } else if(S.klar){
      try{
        var p=laesPunkter(), dx=p.B.x-p.A.x;
        var koord='A = ('+fmt(round2(p.A.x))+', '+fmt(round2(p.A.y))+')'+(o.mode==='laast'?' (låst)':'')+'<br>B = ('+fmt(round2(p.B.x))+', '+fmt(round2(p.B.y))+')';
        if(o.algebra){
          var m=(p.B.y-p.A.y)/dx, c=p.A.y-m*p.A.x;
          t='<b>Din linje:</b> '+(Math.abs(dx)<0.01?'lodret (x = '+fmt(round2(p.A.x))+')':linjeTekst(m,c))+'<small>'+koord+'</small>';
        } else {
          t='<b>Dine punkter:</b><br>'+koord;
        }
      }catch(e){ t=''; }
    }
    if(t!==S.liveTekst){ S.liveTekst=t; $('live').innerHTML=t; }
  }
  setInterval(opdaterLive,250);

  /* ---- GeoGebra fylder hele højre side ---- */
  function startGeoGebra(){
    var wrap=$('ggbWrap');
    var W=Math.max(300,Math.floor(wrap.clientWidth-4)), H=Math.max(300,Math.floor(wrap.clientHeight-4));
    S.W=W; S.H=H; S.klar=false; $('ggb').innerHTML=''; $('ggbMsg').hidden=false; $('ggbMsg').textContent='Henter GeoGebra …';
    if(typeof GGBApplet==='undefined'){
      $('ggbMsg').textContent='GeoGebra kunne ikke hentes. Tjek internetforbindelsen, og genindlæs siden.';
      return;
    }
    var params={
      appName:'graphing', width:W, height:H,
      showToolBar:false, showAlgebraInput:false, showMenuBar:false,
      showResetIcon:false, showZoomButtons:false, allowStyleBar:false,
      enableRightClick:false, enableShiftDragZoom:false, enableLabelDrags:false,
      perspective:'G', borderColor:null,
      appletOnLoad:function(api){
        S.api=api; S.klar=true; $('ggbMsg').hidden=true;
        opsaet();
      }
    };
    var app=new GGBApplet(params,true);
    app.inject('ggb');
    setTimeout(function(){
      if(!S.klar) $('ggbMsg').textContent='GeoGebra bruger lang tid på at starte. Tjek internetforbindelsen, eller genindlæs siden.';
    },10000);
  }
  /* Ændres vinduets størrelse (fx ved at dreje en iPad), tegnes GeoGebra igen i den nye størrelse */
  var resizeT=null;
  window.addEventListener('resize',function(){
    clearTimeout(resizeT);
    resizeT=setTimeout(function(){
      var wrap=$('ggbWrap'), W=Math.floor(wrap.clientWidth-4), H=Math.floor(wrap.clientHeight-4);
      if(S.synlig && S.klar && (Math.abs(W-S.W)>30||Math.abs(H-S.H)>30)) startGeoGebra();
    },500);
  });

  /* ---- Opgave ---- */
  function ny(){
    S.opg=nyOpgave(G.niveau); S.tjekket=false; S.laast=false; S.hintBrugt=false; S.liveTekst='';
    $('sA').disabled=false; $('sB').disabled=false; $('hintKnap').disabled=false; $('nulKnap').disabled=false; opdHintKnap();
    $('intro').textContent=introTekst(S.opg);
    $('forskrift').textContent=forskriftTekst(S.opg.a,S.opg.b);
    $('hint').hidden=true; $('fb').hidden=true; $('tjekKnap').disabled=false;
    opsaet(); opdaterLive();
  }
  function tjek(){
    var o=S.opg, r;
    if(o.mode==='skyder'){
      var s0=skyderStart(o.step);
      if(S.sa===s0.a&&S.sb===s0.b){ visFb(false,'Du har ikke flyttet skyderne endnu. Justér a og b, så linjen bliver grafen, og tryk så på Tjek.'); return; }
      r=bedoemSkyder(o,S.sa,S.sb);
    } else {
      if(!S.klar){ visFb(false,'GeoGebra er ikke klar endnu. Vent et øjeblik, og prøv igen.'); return; }
      var p=laesPunkter();
      if(erUbevaeget(o,p.A,p.B)){ visFb(false,'Du har ikke flyttet '+(o.mode==='laast'?'punkt B':'punkterne')+' endnu. Træk i '+(o.mode==='laast'?'B':'A og B')+', så linjen bliver grafen, og tryk så på Tjek.'); return; }
      r=bedoem(o,p.A,p.B);
    }
    var hintTael=S.hintBrugt&&koster();
    if(!S.tjekket){ S.tjekket=true; G.stat.total++; if(r.ok&&!hintTael) G.stat.ret++; gem(); visStat(); }
    var txt=r.besked;
    if(r.ok&&hintTael) txt+=' Du brugte et hint, så den tæller ikke som rigtig første forsøg.';
    if(G.een){
      S.laast=true;
      if(!r.ok){
        txt+=' Rigtigt svar: '+forskriftTekst(o.a,o.b)+'.';
        if(S.klar){
          vis(function(){ S.api.evalCommand('fasit=Line((0,'+o.b+'),(1,'+(o.a+o.b)+'))'); });
          vis(function(){ S.api.setColor('fasit',90,107,106); });
          vis(function(){ S.api.setLineThickness('fasit',4); });
          vis(function(){ S.api.setLineStyle('fasit',1); });
          vis(function(){ S.api.setLabelVisible('fasit',false); });
          txt+=' Den stiplede grå linje viser den rigtige graf.';
        }
      }
      $('tjekKnap').disabled=true; $('hintKnap').disabled=true; $('nulKnap').disabled=true;
      $('sA').disabled=true; $('sB').disabled=true;
      if(o.mode!=='skyder') ['A','B'].forEach(function(n){ vis(function(){ S.api.setFixed(n,true,false); }); });
    }
    visFb(r.ok,txt);
    if(r.ok) $('tjekKnap').disabled=true;
  }

  $('tjekKnap').onclick=tjek;
  $('nyKnap').onclick=ny;
  $('nulKnap').onclick=function(){ if(S.laast) return; opsaet(); $('fb').hidden=true; };
  $('hintKnap').onclick=function(){ if(S.laast) return; var h=$('hint'); h.hidden=!h.hidden; if(!h.hidden){ h.textContent=hintTekst(S.opg)+(koster()&&!S.tjekket?' (Hint brugt: opgaven tæller ikke som rigtig første forsøg.)':''); S.hintBrugt=true; } };

  /* ---- Teori ---- */
  var TEORI=[
    {h:'Sådan tegner du en lineær funktion',p:[
      'Forskriften f(x) = ax + b fortæller to ting: hvor grafen starter (b), og hvordan den hælder (a).',
      'Grafen er en ret linje, og to punkter er nok til at lægge den fast.']},
    {h:'Find det første punkt med b',p:[
      'b er der, hvor grafen skærer y-aksen, altså punktet (0, b).',
      'Eksempel: f(x) = 2x + 1 giver punktet (0, 1).']},
    {h:'Find det næste punkt med a',p:[
      'Start i (0, b), og gå 1 til højre.',
      'Er a positiv, går du a op. Er a negativ, går du a ned.',
      'Eksempel: a = 2. Fra (0, 1) går du 1 til højre og 2 op og lander i (1, 3).',
      'Er a en halv, fx 0,5, så gå 2 til højre og 1 op.']},
    {h:'Sådan bruger du Graf-jagt',p:[
      'Niveau 1: Brug skyderne til a og b, eller træk i punkt B, mens A er låst i (0, b).',
      'Niveau 2: Træk i begge punkter, så linjen går gennem de to punkter, du har fundet.',
      'Niveau 3: Samme opgave, men akserne går i spring af 5, og du kan ikke se forskriften for din linje. Her er b et tal i 5-tabellen, og a kan være et halvt tal.',
      'Punkterne snapper til nettet. Sæt dem i skæringspunkter, og husk at x står først i et punkt.',
      'Sidder du fast, så brug knappen Hint. På niveau 3 og i prøvemodus koster et hint: Åbner du det, før du tjekker, tæller opgaven ikke som rigtig første forsøg.',
      'Prøvemodus "Kun ét forsøg" træner prøven: Du kan kun tjekke én gang, og så låses grafen.']},
    {h:'Tjek selv bagefter',p:[
      'Sæt et punkts x ind i forskriften. Giver det punktets y? Fx (1, 3): f(1) = 2 · 1 + 1 = 3.',
      'Går linjen op mod højre, er a positiv. Går den ned mod højre, er a negativ.',
      'Er linjen vandret, er a = 0.']}
  ];
  function byggTeori(){
    var t=$('teoriTekst'); t.innerHTML='';
    TEORI.forEach(function(s){
      var h=document.createElement('h3'); h.textContent=s.h; t.appendChild(h);
      var ul=document.createElement('ul'); s.p.forEach(function(x){ var li=document.createElement('li'); li.textContent=x; ul.appendChild(li); }); t.appendChild(ul);
    });
    var tb=document.createElement('div'); tb.className='toolbar';
    var b=document.createElement('button'); b.type='button'; b.className='btn primary'; b.textContent='Gå til opgaven →'; b.onclick=function(){ visFane('opg'); };
    tb.appendChild(b); t.appendChild(tb);
    $('teoriGraf').innerHTML=teoriGraf();
    $('teoriGrafTekst').textContent='Eksempel: f(x) = 2x + 1. Start i A = (0, 1). Gå 1 til højre og 2 op, så er du i B = (1, 3). Træk linjen gennem de to punkter.';
  }
  function teoriGraf(){
    var U=32,X0=-3,X1=5,Y0=-2,Y1=7,L=24,T=14,W=(X1-X0)*U,H=(Y1-Y0)*U;
    var px=function(x){return L+(x-X0)*U;}, py=function(y){return T+(Y1-y)*U;};
    var s='<svg viewBox="0 0 '+(W+L+14)+' '+(H+T+26)+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eksempelgraf for f(x) = 2x + 1">';
    s+='<defs><clipPath id="tk"><rect x="'+L+'" y="'+T+'" width="'+W+'" height="'+H+'"/></clipPath></defs>';
    s+='<rect x="'+L+'" y="'+T+'" width="'+W+'" height="'+H+'" fill="#fff" stroke="#c9d6d0"/>';
    for(var x=X0;x<=X1;x++) s+='<line x1="'+px(x)+'" y1="'+T+'" x2="'+px(x)+'" y2="'+(T+H)+'" stroke="#dbe7e1"/>';
    for(var y=Y0;y<=Y1;y++) s+='<line x1="'+L+'" y1="'+py(y)+'" x2="'+(L+W)+'" y2="'+py(y)+'" stroke="#dbe7e1"/>';
    s+='<line x1="'+L+'" y1="'+py(0)+'" x2="'+(L+W)+'" y2="'+py(0)+'" stroke="#1d272d" stroke-width="2"/><line x1="'+px(0)+'" y1="'+T+'" x2="'+px(0)+'" y2="'+(T+H)+'" stroke="#1d272d" stroke-width="2"/>';
    for(var a=X0;a<=X1;a++){ if(a===0) continue; s+='<text x="'+px(a)+'" y="'+(py(0)+15)+'" font-size="11" text-anchor="middle" fill="#41525a">'+String(a).replace('-','\u2212')+'</text>'; }
    for(var c=Y0;c<=Y1;c++){ if(c===0) continue; s+='<text x="'+(px(0)-5)+'" y="'+(py(c)+4)+'" font-size="11" text-anchor="end" fill="#41525a">'+String(c).replace('-','\u2212')+'</text>'; }
    s+='<g clip-path="url(#tk)"><line x1="'+px(X0)+'" y1="'+py(2*X0+1)+'" x2="'+px(X1)+'" y2="'+py(2*X1+1)+'" stroke="#34ae89" stroke-width="3.5" stroke-linecap="round"/></g>';
    s+='<line x1="'+px(0)+'" y1="'+py(1)+'" x2="'+px(1)+'" y2="'+py(1)+'" stroke="#d9480f" stroke-width="2" stroke-dasharray="5 4"/>';
    s+='<line x1="'+px(1)+'" y1="'+py(1)+'" x2="'+px(1)+'" y2="'+py(3)+'" stroke="#d9480f" stroke-width="2" stroke-dasharray="5 4"/>';
    s+='<text x="'+px(0.5)+'" y="'+(py(1)+16)+'" font-size="14" text-anchor="middle" fill="#d9480f" font-weight="700">1</text>';
    s+='<text x="'+(px(1)+6)+'" y="'+(py(2)+5)+'" font-size="14" fill="#d9480f" font-weight="700">2</text>';
    [[0,1,'A'],[1,3,'B']].forEach(function(q){ s+='<circle cx="'+px(q[0])+'" cy="'+py(q[1])+'" r="6" fill="#d9480f" stroke="#fff" stroke-width="2"/><text x="'+(px(q[0])-16)+'" y="'+(py(q[1])-8)+'" font-size="15" font-weight="700" fill="#d9480f">'+q[2]+'</text>'; });
    return s+'</svg>';
  }
  function visFane(f){
    var opg=(f==='opg');
    S.synlig=opg;
    $('teoriView').hidden=opg; $('opgView').hidden=!opg;
    $('tabTeori').className='tab'+(opg?'':' active'); $('tabOpg').className='tab'+(opg?' active':'');
    if(opg){
      if(!S.startet){ S.startet=true; startGeoGebra(); }
      else if(S.klar){ setTimeout(function(){ paenOp(); },100); }
    }
    window.scrollTo(0,0);
  }
  $('tabTeori').onclick=function(){ visFane('teori'); };
  $('tabOpg').onclick=function(){ visFane('opg'); };

  /* ---- Nulstil med kode ---- */
  function el(tag,cls,tekst){ var e=document.createElement(tag); if(cls) e.className=cls; if(tekst!==undefined) e.textContent=tekst; return e; }
  function nulstilDialog(){
    var m=$('modal'); m.hidden=false; m.innerHTML='';
    var b=el('div','boks');
    b.appendChild(el('h2','','Nulstil denne aktivitet'));
    var p=el('p','note','Skriv koden for at slette statistik og niveau for Graf-jagt. Andre aktiviteter bliver ikke ændret.'); b.appendChild(p);
    var inp=document.createElement('input'); inp.type='password'; inp.autocomplete='off'; inp.setAttribute('aria-label','Kode'); b.appendChild(inp);
    var fb=el('div','fejl'); b.appendChild(fb);
    var tb=el('div','toolbar'); tb.style.marginTop='10px';
    var ok=el('button','btn primary','Nulstil'); ok.type='button';
    var an=el('button','btn','Annuller'); an.type='button';
    var go=function(){
      if(inp.value===NULSTIL_KODE){
        G.stat=nyStat(); G.niveau=1; G.een=false; gem(); m.hidden=true; visStat(); byggNiveauer(); ny();
      } else { fb.textContent='Forkert kode.'; inp.value=''; inp.focus(); }
    };
    ok.onclick=go; an.onclick=function(){ m.hidden=true; };
    inp.addEventListener('keydown',function(e){ if(e.key==='Enter') go(); if(e.key==='Escape') m.hidden=true; });
    tb.appendChild(ok); tb.appendChild(an); b.appendChild(tb); m.appendChild(b); inp.focus();
  }
  $('nulstilKnap').onclick=nulstilDialog;

  byggTeori(); byggNiveauer(); visStat(); ny();
  window.__side={S:S,G:G,tjek:tjek,ny:ny};
})();
