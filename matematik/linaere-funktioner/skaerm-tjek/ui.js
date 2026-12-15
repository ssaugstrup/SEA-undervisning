(function(){
  var NOEGLE='sea_skaerm_v1';
  var G={een:false,egne:0,stat:{ret:0,total:0}};
  try{ var l=JSON.parse(localStorage.getItem(NOEGLE)||'null'); if(l&&l.stat){ G.stat=l.stat; G.een=!!l.een; G.egne=l.egne||0; } }catch(e){}
  function gem(){ try{ localStorage.setItem(NOEGLE,JSON.stringify(G)); }catch(e){} }
  var $=function(id){ return document.getElementById(id); };
  function el(tag,cls,tekst){ var e=document.createElement(tag); if(cls) e.className=cls; if(tekst!==undefined) e.textContent=tekst; return e; }
  function rnd(n){ return Math.floor(Math.random()*n); }
  function vaelg(a){ return a[rnd(a.length)]; }
  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=rnd(i+1),t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function m(n){ return String(n).replace('-','−'); }
  function forskrift(a,b){
    var ax=a===1?'x':(a===-1?'−x':m(a)+'x');
    if(b===0) return 'f(x) = '+ax;
    return 'f(x) = '+ax+(b>0?' + '+b:' − '+(-b));
  }

  /* ---------- Krav, fejl og rettelser ---------- */
  var KRAV=[
    {id:'tal',      fejl:'Akserne mangler tal',
      krav:'Akserne har tal, så man kan aflæse værdier.',
      ret:'Åbn indstillingerne for Grafik (højreklik i grafikvinduet), vælg fanerne xAkse og yAkse, og sæt flueben ved Vis tal.'},
    {id:'navne',    fejl:'Akserne er ikke navngivet',
      krav:'Akserne har navne (x og y, eller størrelse og enhed i en tekstopgave).',
      ret:'I de samme indstillinger kan du skrive navnet på hver akse i feltet til navn (label). I en tekstopgave skriver du fx timer og kr.'},
    {id:'zoom',     fejl:'Forkert udsnit: grafen eller vigtige punkter kan ikke aflæses',
      krav:'Udsnittet er valgt, så hele grafen og de vigtige punkter kan ses.',
      ret:'Træk i grafikvinduet og brug musehjulet, eller skriv ZoomIn(-5, -5, 5, 5) i inputfeltet (xmin, ymin, xmax, ymax).'},
    {id:'besk',     fejl:'Billedet er klippet forkert: noget af grafen eller akserne mangler',
      krav:'Billedet er klippet pænt: akserne er ikke skåret over, og intet vigtigt mangler.',
      ret:'Tag skærmbilledet igen, og træk rammen helt rundt om grafikvinduet. Pas på, at akserne og tallene ikke bliver klippet.'},
    {id:'ekstra',   fejl:'For meget med: algebrafelt, værktøjslinje eller andet fylder',
      krav:'Der er kun det med, som opgaven kræver (fx ikke værktøjslinje, andre vinduer eller faner).',
      ret:'Klip billedet, så kun grafikvinduet er med, eller luk algebrafeltet under Visning og skjul værktøjslinjen.'},
    {id:'forskrift',fejl:'Grafen har ikke navn eller forskrift',
      krav:'Grafen har navn eller forskrift på billedet.',
      ret:'Højreklik på grafen og vælg Vis mærkat. Vælg så, at mærkaten viser forskriften.'},
    {id:'punkt',    fejl:'Det punkt, opgaven beder om, er ikke markeret',
      krav:'De punkter, opgaven beder om, er markeret og har koordinater.',
      ret:'Brug værktøjet Skæring mellem to objekter, eller skriv fx A = (0, -1) i inputfeltet, og vis mærkaten med koordinater.'},
    {id:'uskarp',   fejl:'Billedet er uskarpt eller for lille at læse',
      krav:'Billedet er skarpt og stort nok til, at tal og tekst kan læses.',
      ret:'Tag skærmbilledet i fuld størrelse. Undgå at forstørre et lille billede, og gem det som png.'},
    {id:'forkert',  fejl:'Grafen passer ikke til opgaven',
      krav:'Grafen passer til opgaven (rigtig a og b, og de rigtige funktioner).',
      ret:'Sammenlign forskriften i billedet med opgaven. Tjek, at linjen går gennem (0, b), og at den for hver 1 til højre går a op eller ned.'}
  ];
  var TEKSTKRAV={id:'tekst',krav:'Billedet står i besvarelsen med delopgavens bogstav, en billedtekst og en kort konklusion.',
    ret:'Skriv delopgavens bogstav, en billedtekst (fx "Figur 1: Grafen for f(x) = 2x − 3") og en kort konklusion med enheder.'};
  function kravById(id){ for(var i=0;i<KRAV.length;i++) if(KRAV[i].id===id) return KRAV[i]; return null; }

  /* ---------- Tegn et GeoGebra-lignende skærmbillede (SVG) ---------- */
  var uidN=0;
  function mock(p){
    var uid='g'+(++uidN), W=600, H=380;
    var px=p.panel?150:0, ty=p.vaerktoej?30:0, x0=px, y0=ty, w=W-px, h=H-ty;
    var cx=p.centrum?p.centrum[0]:0, cy=p.centrum?p.centrum[1]:1, yr=p.yr||12, xr=yr*w/h;
    var xmin=cx-xr/2, xmax=cx+xr/2, ymin=cy-yr/2, ymax=cy+yr/2;
    function sx(x){ return x0+(x-xmin)/(xmax-xmin)*w; }
    function sy(y){ return y0+h-(y-ymin)/(ymax-ymin)*h; }
    function nice(r){ var t=r/12, e=Math.pow(10,Math.floor(Math.log10(t))), f=t/e; return (f<=1?1:f<=2?2:f<=5?5:10)*e; }
    var d=nice(yr), s=[];
    s.push('<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="#fff"/>');
    s.push('<g'+(p.uskarp?' filter="url(#'+uid+'b)"':'')+'>');
    s.push('<clipPath id="'+uid+'c"><rect x="'+x0+'" y="'+y0+'" width="'+w+'" height="'+h+'"/></clipPath>');
    s.push('<g clip-path="url(#'+uid+'c)">');
    var i, k0, k1;
    k0=Math.ceil(xmin/d); k1=Math.floor(xmax/d);
    for(i=k0;i<=k1;i++) s.push('<line x1="'+sx(i*d)+'" y1="'+y0+'" x2="'+sx(i*d)+'" y2="'+(y0+h)+'" stroke="#e1e4ea" stroke-width="1"/>');
    k0=Math.ceil(ymin/d); k1=Math.floor(ymax/d);
    for(i=k0;i<=k1;i++) s.push('<line x1="'+x0+'" y1="'+sy(i*d)+'" x2="'+(x0+w)+'" y2="'+sy(i*d)+'" stroke="#e1e4ea" stroke-width="1"/>');
    var xInde=(ymin<=0&&ymax>=0), yInde=(xmin<=0&&xmax>=0);
    if(xInde) s.push('<line x1="'+x0+'" y1="'+sy(0)+'" x2="'+(x0+w)+'" y2="'+sy(0)+'" stroke="#222" stroke-width="1.6"/>');
    if(yInde) s.push('<line x1="'+sx(0)+'" y1="'+y0+'" x2="'+sx(0)+'" y2="'+(y0+h)+'" stroke="#222" stroke-width="1.6"/>');
    if(xInde && p.pile!==false) s.push('<polygon points="'+(x0+w-1)+','+sy(0)+' '+(x0+w-10)+','+(sy(0)-4)+' '+(x0+w-10)+','+(sy(0)+4)+'" fill="#222"/>');
    if(yInde && p.pile!==false) s.push('<polygon points="'+sx(0)+','+(y0+1)+' '+(sx(0)-4)+','+(y0+10)+' '+(sx(0)+4)+','+(y0+10)+'" fill="#222"/>');
    // grafen
    var a=p.a, b=p.b;
    s.push('<line x1="'+sx(xmin)+'" y1="'+sy(a*xmin+b)+'" x2="'+sx(xmax)+'" y2="'+sy(a*xmax+b)+'" stroke="#1565c0" stroke-width="3"/>');
    if(p.punkt && b>=ymin && b<=ymax && yInde) s.push('<circle cx="'+sx(0)+'" cy="'+sy(b)+'" r="5" fill="#d6455d" stroke="#fff" stroke-width="1.5"/>');
    s.push('</g>');
    // tal
    if(p.tal){
      var fs='font-size="11" fill="#333" font-family="Arial,sans-serif"';
      k0=Math.ceil(xmin/d); k1=Math.floor(xmax/d);
      var ly=xInde?Math.min(sy(0)+14,y0+h-4):y0+h-4;
      for(i=k0;i<=k1;i++){ if(i===0) continue; s.push('<text x="'+sx(i*d)+'" y="'+ly+'" text-anchor="middle" '+fs+'>'+m(+(i*d).toFixed(6))+'</text>'); }
      k0=Math.ceil(ymin/d); k1=Math.floor(ymax/d);
      var lx=yInde?Math.max(sx(0)-6,x0+22):x0+4, anker=yInde&&sx(0)-6>=x0+22?'end':'start';
      for(i=k0;i<=k1;i++){ if(i===0) continue; s.push('<text x="'+lx+'" y="'+(sy(i*d)+4)+'" text-anchor="'+anker+'" '+fs+'>'+m(+(i*d).toFixed(6))+'</text>'); }
      if(xInde&&yInde) s.push('<text x="'+(sx(0)-6)+'" y="'+(sy(0)+14)+'" text-anchor="end" '+fs+'>0</text>');
    }
    // aksenavne
    if(p.navne){
      var nf='font-size="14" font-style="italic" font-weight="700" fill="#222" font-family="Arial,sans-serif"';
      if(xInde) s.push('<text x="'+(x0+w-16)+'" y="'+(sy(0)-8)+'" text-anchor="end" '+nf+'>'+(p.xnavn||'x')+'</text>');
      if(yInde) s.push('<text x="'+(sx(0)+10)+'" y="'+(y0+16)+'" '+nf+'>'+(p.ynavn||'y')+'</text>');
    }
    // forskrift ved grafen
    if(p.forskrift){
      for(var f=0.78;f>=0.1;f-=0.08){
        var xl=xmin+f*(xmax-xmin), yl=a*xl+b;
        if(yl>ymin+0.12*yr && yl<ymax-0.1*yr){
          s.push('<text x="'+(sx(xl)+8)+'" y="'+(sy(yl)-9)+'" font-size="15" font-weight="700" fill="#1565c0" font-family="Arial,sans-serif" stroke="#fff" stroke-width="4" paint-order="stroke">'+forskrift(a,b)+'</text>'); break;
        }
      }
    }
    if(p.punkt && yInde && b>=ymin && b<=ymax) s.push('<text x="'+(sx(0)+9)+'" y="'+(sy(b)+(a>0?16:-8))+'" font-size="13" fill="#d6455d" font-weight="700" font-family="Arial,sans-serif" stroke="#fff" stroke-width="4" paint-order="stroke">A = (0, '+m(b)+')</text>');
    // algebrafelt
    if(p.panel){
      s.push('<rect x="0" y="'+ty+'" width="'+px+'" height="'+h+'" fill="#f6f7f9"/><line x1="'+px+'" y1="'+ty+'" x2="'+px+'" y2="'+H+'" stroke="#c4c9d2"/>');
      s.push('<text x="10" y="'+(ty+20)+'" font-size="12" font-weight="700" fill="#555" font-family="Arial,sans-serif">Algebra</text>');
      s.push('<circle cx="16" cy="'+(ty+46)+'" r="5" fill="#1565c0"/><text x="28" y="'+(ty+51)+'" font-size="13" fill="#222" font-family="Arial,sans-serif">'+forskrift(a,b)+'</text>');
      if(p.punkt) s.push('<circle cx="16" cy="'+(ty+74)+'" r="5" fill="#d6455d"/><text x="28" y="'+(ty+79)+'" font-size="13" fill="#222" font-family="Arial,sans-serif">A = (0, '+m(b)+')</text>');
    }
    if(p.vaerktoej){
      s.push('<rect x="0" y="0" width="'+W+'" height="'+ty+'" fill="#e9ebf1"/><line x1="0" y1="'+ty+'" x2="'+W+'" y2="'+ty+'" stroke="#c4c9d2"/>');
      for(i=0;i<9;i++) s.push('<rect x="'+(8+i*34)+'" y="5" width="24" height="20" rx="4" fill="#fff" stroke="#b9bfca"/>');
      s.push('<text x="'+(W-10)+'" y="20" text-anchor="end" font-size="12" fill="#555" font-family="Arial,sans-serif">GeoGebra Klassisk</text>');
    }
    s.push('</g>');
    s.push('<rect x="0.5" y="0.5" width="'+(W-1)+'" height="'+(H-1)+'" fill="none" stroke="#9aa1ad"/>');
    var defs=p.uskarp?'<defs><filter id="'+uid+'b"><feGaussianBlur stdDeviation="2.3"/></filter></defs>':'';
    var vb=p.beskaaret?'0 0 440 285':'0 0 '+W+' '+H;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'" role="img" aria-label="Skærmbillede fra GeoGebra">'+defs+s.join('')+'</svg>';
  }
  function mockFraFejl(fejl,a,b){
    var p={a:a,b:b,tal:true,navne:true,forskrift:true,punkt:true,panel:false,vaerktoej:false};
    var drawA=a, drawB=b;
    fejl.forEach(function(f){
      if(f==='tal') p.tal=false;
      if(f==='navne') p.navne=false;
      if(f==='forskrift'){ p.forskrift=false; p.panel=false; }
      if(f==='punkt') p.punkt=false;
      if(f==='ekstra'){ p.panel=true; p.vaerktoej=true; }
      if(f==='uskarp') p.uskarp=true;
      if(f==='besk') p.beskaaret=true;
      if(f==='zoom'){
        if(Math.random()<.5){ p.centrum=[0,0]; p.yr=110; }
        else { p.centrum=[11,a*11+b]; p.yr=14; if(a<0){ p.centrum=[11,a*11+b]; } }
      }
      if(f==='forkert'){ if(Math.random()<.5) drawA=-a; else drawB=b+(b>1?-2:2); }
    });
    p.a=drawA; p.b=drawB;
    return p;
  }

  /* ---------- Teori ---------- */
  function byggTeori(){
    var t=$('teoriTekst'); t.innerHTML='';
    function h3(x){ t.appendChild(el('h3','',x)); }
    function ul(l){ var u=el('ul'); l.forEach(function(x){ u.appendChild(el('li','',x)); }); t.appendChild(u); }
    h3('Hvorfor skal skærmbilledet være godt?');
    t.appendChild(el('p','','Når du sætter et billede fra GeoGebra ind i en opgave, er det en del af din besvarelse. Læseren skal kunne se, hvad du har tegnet, og aflæse det vigtigste uden at gætte. Et billede, der mangler tal, navne eller et vigtigt punkt, er svært at bruge som begrundelse.'));
    h3('Tjekliste til et skærmbillede fra GeoGebra');
    ul(KRAV.map(function(k){ return k.krav; }).concat([TEKSTKRAV.krav]));
    h3('Sådan tager du et skærmbillede');
    ul(['Windows: tryk på Windows-tasten + Shift + S, og træk en ramme om grafikvinduet. Billedet ligger så på udklipsholderen, og du kan indsætte det med Ctrl + V.',
        'Mac: tryk på Cmd + Shift + 4, og træk en ramme. Tilføj Ctrl, så billedet kopieres til udklipsholderen, og indsæt det med Cmd + V.',
        'Chromebook: tryk på Ctrl + Shift + vis vinduer, og vælg Delvis skærmbillede.']);
    h3('Sådan bruger du siden');
    ul(['Find fejlene: Se et billede, og sæt kryds ved de fejl og mangler, du kan finde. Tryk på Tjek.',
        'Mit skærmbillede: Tag et billede af din egen graf fra GeoGebra, og sæt det ind. Vurdér det mod tjeklisten, og se, hvad du skal rette.']);
    var kn=el('div','toolbar'); var b=el('button','btn primary','Start med Find fejlene'); b.type='button'; b.onclick=function(){ visFane('find'); };
    kn.appendChild(b); t.appendChild(kn);
    $('teoriGod').innerHTML=mock({a:2,b:-1,tal:true,navne:true,forskrift:true,punkt:true});
    $('teoriDarlig').innerHTML=mock({a:2,b:-1,tal:false,navne:false,forskrift:true,punkt:false,panel:true,vaerktoej:true});
  }

  /* ---------- Find fejlene ---------- */
  var EKS=[[],['tal','navne'],['ekstra'],['punkt','forskrift'],['zoom'],['forkert'],['besk','uskarp'],['ekstra','tal','punkt'],['navne','forskrift','zoom']];
  var F={rk:[],i:0,ek:null,valg:{},tjekket:false,laast:false,hint:false,ingen:false};

  function visStat(){ $('sRet').textContent=G.stat.ret; $('sTotal').textContent=G.stat.total; $('sEgne').textContent=G.egne; }
  function byggProve(){
    var p=$('prove'); p.innerHTML='';
    var b=el('button','opt'+(G.een?' on':''),'Kun ét forsøg'); b.type='button';
    b.onclick=function(){ G.een=!G.een; gem(); byggProve(); nyttBillede(); };
    p.appendChild(b);
    $('proveTekst').textContent=G.een?'Du kan kun tjekke én gang pr. billede, og så vises svaret.':'Slå til for at øve som til prøven. Hint koster altid: Hvis du bruger det før dit første tjek, tæller billedet ikke som rigtigt første forsøg.';
  }
  function nyttBillede(){
    if(F.i>=F.rk.length){ F.rk=shuffle(EKS.map(function(_,i){ return i; })); F.i=0; }
    var fejl=EKS[F.rk[F.i]];
    var a=vaelg([-3,-2,-1,1,2,3]), b=vaelg([-4,-3,-2,-1,1,2,3,4]);
    if(fejl.indexOf('zoom')>=0&&a<0) a=-a;
    F.ek={fejl:fejl,a:a,b:b}; F.valg={}; F.tjekket=false; F.laast=false; F.hint=false; F.ingen=false;
    $('opgTekst').textContent='Opgave: Tegn grafen for '+forskrift(a,b)+' i GeoGebra, og markér, hvor den skærer y-aksen. Eleven har sat dette skærmbillede ind i sin besvarelse.';
    $('mockRamme').innerHTML=mock(mockFraFejl(fejl,a,b));
    $('fremdrift').textContent='Billede '+(F.i+1)+' af '+F.rk.length;
    $('hint').hidden=true; $('fb').hidden=true; $('tjekKnap').disabled=false; $('hintKnap').disabled=false;
    byggFejlliste();
  }
  function byggFejlliste(visFasit){
    var l=$('fejlliste'); l.innerHTML='';
    function raekke(id,tekst){
      var lab=el('label','chk'), cb=document.createElement('input'); cb.type='checkbox'; cb.value=id;
      var on=(id==='ingen')?F.ingen:!!F.valg[id];
      cb.checked=on; if(on) lab.className+=' on';
      if(F.laast){ cb.disabled=true; lab.className+=' laast'; }
      if(visFasit){
        var er=(id==='ingen')?F.ek.fejl.length===0:F.ek.fejl.indexOf(id)>=0;
        if(er&&on) lab.className+=' rigtig'; else if(er&&!on) lab.className+=' mangler'; else if(!er&&on) lab.className+=' falsk';
      }
      cb.onchange=function(){
        if(F.laast) return;
        if(id==='ingen'){ F.ingen=cb.checked; if(cb.checked) F.valg={}; }
        else { F.valg[id]=cb.checked; if(cb.checked) F.ingen=false; }
        byggFejlliste();
      };
      lab.appendChild(cb); lab.appendChild(el('span','',tekst)); l.appendChild(lab);
    }
    KRAV.forEach(function(k){ raekke(k.id,k.fejl); });
    raekke('ingen','Ingen fejl: billedet er klar til at blive sat ind i opgaven');
  }
  function tjekFind(){
    if(F.laast) return;
    var valgte=KRAV.filter(function(k){ return F.valg[k.id]; }).map(function(k){ return k.id; });
    if(!valgte.length&&!F.ingen){ visFb(false,'Sæt kryds ved de fejl, du kan finde, eller vælg Ingen fejl.'); return; }
    var fejl=F.ek.fejl;
    var mangler=fejl.filter(function(f){ return valgte.indexOf(f)<0; });
    var falske=valgte.filter(function(f){ return fejl.indexOf(f)<0; });
    var ok=!mangler.length&&!falske.length&&(fejl.length>0||F.ingen);
    if(!F.tjekket){ F.tjekket=true; G.stat.total++; if(ok&&!F.hint) G.stat.ret++; gem(); visStat(); }
    var t;
    if(ok){
      t=fejl.length?'Rigtigt. Du fandt alle fejlene.':'Rigtigt. Billedet har ingen fejl og er klar til opgaven.';
      if(F.hint) t+=' Du brugte et hint, så billedet tæller ikke som rigtigt første forsøg.';
    } else {
      t='Ikke helt.';
      if(mangler.length) t+=' Du overså: '+mangler.map(function(f){ return kravById(f).fejl.toLowerCase(); }).join('; ')+'.';
      if(falske.length) t+=' Det her er i orden: '+falske.map(function(f){ return kravById(f).fejl.toLowerCase(); }).join('; ')+'.';
      if(!fejl.length&&F.ingen===false) t+=' Billedet havde faktisk ingen fejl.';
    }
    if(G.een||ok){
      F.laast=true; $('tjekKnap').disabled=true; $('hintKnap').disabled=true;
      if(fejl.length){ t+=' Sådan retter du: '+fejl.map(function(f){ return kravById(f).ret; }).join(' '); }
      byggFejlliste(true);
    }
    visFb(ok,t);
  }
  function visFb(ok,tekst){ var f=$('fb'); f.hidden=false; f.className='fb '+(ok?'ok':'fejl'); f.textContent=(ok?'✓ ':'✗ ')+tekst; }
  $('tjekKnap').onclick=tjekFind;
  $('nyKnap').onclick=function(){ F.i++; nyttBillede(); };
  $('hintKnap').onclick=function(){
    if(F.laast) return;
    var n=F.ek.fejl.length; F.hint=true;
    var h=$('hint'); h.hidden=false;
    h.textContent=(n===0?'Billedet har ingen fejl.':(n===1?'Billedet har 1 fejl eller mangel.':'Billedet har '+n+' fejl eller mangler.'))+' (Hint brugt: billedet tæller ikke som rigtigt første forsøg.)';
  };

  /* ---------- Mit skærmbillede ---------- */
  var OPG=[
    {navn:'Forskrift og skæring',tekst:'Tegn grafen for f(x) = 2x − 3 i GeoGebra. Markér, hvor grafen skærer y-aksen, og sæt skærmbilledet ind i din besvarelse.',
      krav:{punkt:'Skæringen med y-aksen er markeret og har koordinater.',navne:'Akserne har navne (x og y).'}},
    {navn:'To funktioner',tekst:'Tegn grafen for f(x) = x + 1 og for g(x) = −2x + 7 i samme koordinatsystem. Markér, hvor graferne skærer hinanden, og sæt skærmbilledet ind i din besvarelse.',
      krav:{punkt:'Skæringspunktet mellem graferne er markeret og har koordinater.',forskrift:'Begge grafer har hver sit navn eller forskrift, så man kan se, hvilken der er hvilken.',navne:'Akserne har navne (x og y).'}},
    {navn:'Tekstopgave',tekst:'Et fitnesscenter tager 40 kr. i indmeldelse og 5 kr. pr. besøg. Tegn grafen for prisen som funktion af antal besøg, og sæt skærmbilledet ind i din besvarelse. Vis, hvad prisen er efter 10 besøg.',
      krav:{punkt:'Punktet for 10 besøg er markeret og har koordinater.',navne:'Akserne har navne med enhed: antal besøg og pris (kr).',forskrift:'Grafen har navn eller forskrift, fx P(x) = 5x + 40.'}}
  ];
  var E={opg:0,url:null,svar:{},talt:false,fuld:false,navn:''};

  function egenKrav(){
    var o=OPG[E.opg];
    var l=KRAV.map(function(k){ return {id:k.id,krav:(o.krav&&o.krav[k.id])||k.krav,ret:k.ret}; });
    l.push({id:TEKSTKRAV.id,krav:TEKSTKRAV.krav,ret:TEKSTKRAV.ret});
    return l;
  }
  function byggOpgvalg(){
    var r=$('opgvalg'); r.innerHTML='';
    OPG.forEach(function(o,i){
      var b=el('button','opt'+(E.opg===i?' on':''),o.navn); b.type='button';
      b.onclick=function(){ if(E.opg===i) return; E.opg=i; E.svar={}; E.talt=false; $('vurdering').hidden=true; aiNulstil(); byggOpgvalg(); byggEgenListe(); };
      r.appendChild(b);
    });
    $('egenOpg').textContent=OPG[E.opg].tekst;
  }
  function byggEgenListe(){
    var l=$('egenListe'); l.innerHTML='';
    egenKrav().forEach(function(k){
      var r=el('div','krav'); r.appendChild(el('span','',k.krav));
      var jn=el('div','jn');
      ['ja','nej'].forEach(function(v){
        var b=el('button',v+(E.svar[k.id]===v?' on':''),v==='ja'?'Ja':'Nej'); b.type='button';
        b.onclick=function(){ E.svar[k.id]=v; $('vurdering').hidden=true; byggEgenListe(); };
        jn.appendChild(b);
      });
      r.appendChild(jn); l.appendChild(r);
    });
    var alle=egenKrav().every(function(k){ return E.svar[k.id]; });
    $('vurdKnap').disabled=!(alle&&E.url);
    $('vurdKnap').title=!E.url?'Sæt først et billede ind':(alle?'':'Svar på alle krav først');
  }
  function visBillede(){
    var h=$('egenHoejre'); h.innerHTML='';
    if(!E.url){
      var dz=el('div','dz'); dz.id='dropzone';
      dz.appendChild(el('b','','Sæt dit skærmbillede ind her'));
      dz.appendChild(el('span','','Tryk Ctrl + V (Mac: Cmd + V), træk en billedfil hertil, eller vælg en fil.'));
      var lab=el('label','filknap','Vælg billedfil'); var inp=document.createElement('input'); inp.type='file'; inp.accept='image/*'; inp.hidden=true;
      inp.onchange=function(){ if(inp.files&&inp.files[0]) saetBillede(inp.files[0]); };
      lab.appendChild(inp); dz.appendChild(lab);
      dz.addEventListener('dragover',function(e){ e.preventDefault(); dz.classList.add('over'); });
      dz.addEventListener('dragleave',function(){ dz.classList.remove('over'); });
      dz.addEventListener('drop',function(e){ e.preventDefault(); dz.classList.remove('over'); var f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0]; if(f&&/^image\//.test(f.type)) saetBillede(f); });
      h.appendChild(dz);
    } else {
      var w=el('div','egenbillede'); var r=el('div','ramme'); var img=document.createElement('img'); img.id='egetBillede'; img.alt='Dit skærmbillede'; img.src=E.url;
      img.onclick=function(){ E.fuld=!E.fuld; img.className=E.fuld?'fuld':''; };
      img.onload=function(){
        var adv=$('advar'); if(!adv) return;
        var t=[]; if(img.naturalWidth<500) t.push('Billedet er kun '+img.naturalWidth+' px bredt. Det kan blive uskarpt i opgaven.');
        if(img.naturalWidth/img.naturalHeight>2.6||img.naturalHeight/img.naturalWidth>2.2) t.push('Billedets form er meget aflang. Er der klippet rigtigt?');
        adv.textContent=t.join(' '); adv.hidden=!t.length;
      };
      r.appendChild(img); w.appendChild(el('div','advar')); w.lastChild.id='advar'; w.lastChild.hidden=true; w.appendChild(r);
      w.appendChild(el('p','note','Tryk på billedet for at se det i fuld størrelse. Billedet gemmes ikke, det bliver kun i din browser.'));
      h.appendChild(w);
    }
  }
  function saetBillede(file){
    if(E.url){ try{ URL.revokeObjectURL(E.url); }catch(e){} }
    E.url=URL.createObjectURL(file); E.fuld=false; E.talt=false; E.svar={}; $('vurdering').hidden=true;
    aiNulstil(); visBillede(); byggEgenListe(); aiTilstand();
  }
  $('fjernKnap').onclick=function(){
    if(E.url){ try{ URL.revokeObjectURL(E.url); }catch(e){} }
    E.url=null; E.svar={}; E.talt=false; $('vurdering').hidden=true; aiNulstil(); visBillede(); byggEgenListe(); aiTilstand();
  };
  document.addEventListener('paste',function(e){
    if($('egenView').hidden) return;
    var items=(e.clipboardData&&e.clipboardData.items)||[];
    for(var i=0;i<items.length;i++){
      if(items[i].kind==='file'&&/^image\//.test(items[i].type)){ var f=items[i].getAsFile(); if(f){ e.preventDefault(); saetBillede(f); return; } }
    }
  });
  function vurderingTekst(){
    var k=egenKrav(), nej=k.filter(function(x){ return E.svar[x.id]==='nej'; }), ja=k.length-nej.length;
    var t='Vurdering af skærmbillede: '+OPG[E.opg].navn+(E.navn?' (vurderet af '+E.navn+')':'')+'\n';
    t+=ja+' af '+k.length+' krav er opfyldt.\n';
    if(nej.length){ t+='Skal rettes:\n'; nej.forEach(function(x){ t+='- '+x.krav+'\n  Sådan: '+x.ret+'\n'; }); }
    else t+='Billedet opfylder alle krav og er klar til opgaven.\n';
    return t;
  }
  $('vurdKnap').onclick=function(){
    var k=egenKrav(), nej=k.filter(function(x){ return E.svar[x.id]==='nej'; }), ja=k.length-nej.length;
    if(!E.talt){ E.talt=true; G.egne++; gem(); visStat(); }
    var v=$('vurdering'); v.hidden=false; v.innerHTML='';
    v.appendChild(el('h3','',ja+' af '+k.length+' krav er opfyldt'));
    if(!nej.length) v.appendChild(el('p','','Billedet er klar til at blive sat ind i opgaven. Husk billedtekst og konklusion.'));
    else {
      v.appendChild(el('p','note','Det skal du rette, før billedet sættes ind:'));
      var u=el('ul'); nej.forEach(function(x){ var li=el('li'); li.appendChild(el('b','',x.krav)); li.appendChild(document.createElement('br')); li.appendChild(document.createTextNode(x.ret)); u.appendChild(li); });
      v.appendChild(u);
    }
    var inp=document.createElement('input'); inp.type='text'; inp.placeholder='Vurderet af (dit navn, eller en kammerat)'; inp.value=E.navn; inp.setAttribute('aria-label','Vurderet af');
    inp.oninput=function(){ E.navn=inp.value; };
    v.appendChild(inp);
    var tb=el('div','toolbar');
    var kb=el('button','btn primary','Kopiér vurderingen'); kb.type='button';
    kb.onclick=function(){
      var t=vurderingTekst();
      function fallback(){ var ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select(); try{ document.execCommand('copy'); }catch(e){} document.body.removeChild(ta); }
      try{ navigator.clipboard.writeText(t).catch(fallback); }catch(e){ fallback(); }
      kb.textContent='Kopieret ✓';
    };
    var pb=el('button','btn','Udskriv'); pb.type='button'; pb.onclick=function(){ window.print(); };
    tb.appendChild(kb); tb.appendChild(pb); v.appendChild(tb);
    v.scrollIntoView({behavior:'smooth',block:'nearest'});
  };

  /* ---------- Feedback fra Claude ---------- */
  var KODENOEGLE='sea_skaerm_kode';
  function aiKlar(){ return typeof FEEDBACK_URL==='string' && !!FEEDBACK_URL; }
  function aiTilstand(){
    $('aiBoks').hidden=!aiKlar();
    if(!aiKlar()) return;
    $('aiKnap').disabled=!E.url;
    $('aiKnap').title=E.url?'':'Sæt først et billede ind';
    var kode=''; try{ kode=localStorage.getItem(KODENOEGLE)||''; }catch(e){}
    $('aiKode').value=kode; $('aiKodeRk').hidden=(FEEDBACK_URL==='demo'||!!kode);
  }
  function aiNulstil(){ var f=$('aiFb'); f.hidden=true; f.innerHTML=''; }
  function formindsk(url,cb){
    var img=new Image();
    img.onload=function(){
      var s=Math.min(1,1568/Math.max(img.naturalWidth,img.naturalHeight)), c=document.createElement('canvas');
      c.width=Math.max(1,Math.round(img.naturalWidth*s)); c.height=Math.max(1,Math.round(img.naturalHeight*s));
      var x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(img,0,0,c.width,c.height);
      cb(c.toDataURL('image/jpeg',0.85));
    };
    img.onerror=function(){ cb(null); };
    img.src=url;
  }
  function aiVis(d,krav){
    var f=$('aiFb'); f.hidden=false; f.innerHTML='';
    if(d.ikke_et_skaermbillede){ f.appendChild(el('div','fejlbesked','Det ligner ikke et skærmbillede af en graf fra GeoGebra. Sæt det rigtige billede ind og prøv igen.')); return; }
    if(d.samlet) f.appendChild(el('div','samlet',d.samlet));
    var byId={}; krav.forEach(function(k){ byId[k.id]=k; });
    var ok=[]; var skalRettes=0;
    d.vurdering.forEach(function(v){
      var k=byId[v.id]; if(!k) return;
      if(v.status==='ok'){ ok.push(k.krav); return; }
      skalRettes++;
      var p=el('div','pkt '+v.status); p.appendChild(el('b','',k.krav+(v.status==='usikker'?' (kan ikke afgøres på billedet)':'')));
      if(v.kommentar) p.appendChild(el('div','',v.kommentar));
      p.appendChild(el('div','sadan','Sådan: '+k.ret));
      f.appendChild(p);
    });
    if(!skalRettes) f.appendChild(el('div','pkt',"Claude kan ikke se noget, der skal rettes. Husk selv billedtekst og konklusion i besvarelsen."));
    if(ok.length){ var dt=document.createElement('details'); dt.appendChild(el('summary','',ok.length+' krav ser fine ud')); var u=el('ul'); ok.forEach(function(t){ u.appendChild(el('li','',t)); }); dt.appendChild(u); f.appendChild(dt); }
    f.appendChild(el('p','note','Billedtekst og konklusion i besvarelsen kan Claude ikke se på billedet. Tjek selv: '+TEKSTKRAV.krav));
  }
  function aiFejl(t){ var f=$('aiFb'); f.hidden=false; f.innerHTML=''; f.appendChild(el('div','fejlbesked',t)); }
  function demoSvar(krav){
    var v=krav.map(function(k,i){ return i===0?{id:k.id,status:'mangler',kommentar:'Eksempel: Det her er kun en demo, ikke en rigtig vurdering.'}:{id:k.id,status:i%3===0?'usikker':'ok',kommentar:''}; });
    return {ikke_et_skaermbillede:false,vurdering:v,samlet:'DEMO: Sådan ser feedbacken ud, når serveren er sat op. Billedet er ikke blevet vurderet.'};
  }
  $('aiKnap').onclick=function(){
    if(!E.url||!aiKlar()) return;
    var krav=egenKrav().filter(function(k){ return k.id!==TEKSTKRAV.id; });
    var kode=$('aiKode').value.trim();
    if(FEEDBACK_URL!=='demo'&&!kode){ aiFejl('Skriv koden fra din lærer først.'); $('aiKodeRk').hidden=false; $('aiKode').focus(); return; }
    var kn=$('aiKnap'); kn.disabled=true; kn.textContent='Claude kigger på billedet …';
    aiNulstil();
    function slut(){ kn.textContent='Få feedback igen'; kn.disabled=!E.url; }
    function laes(d){ if(!E.talt){ E.talt=true; G.egne++; gem(); visStat(); } aiVis(d,krav); $('aiFb').scrollIntoView({behavior:'smooth',block:'nearest'}); }
    if(FEEDBACK_URL==='demo'){ setTimeout(function(){ laes(demoSvar(krav)); slut(); },900); return; }
    formindsk(E.url,function(dataurl){
      if(!dataurl){ aiFejl('Billedet kunne ikke læses. Prøv at gemme det som png og sæt det ind igen.'); slut(); return; }
      fetch(FEEDBACK_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kode:kode,billede:dataurl,opgave:OPG[E.opg].tekst,krav:krav.map(function(k){ return {id:k.id,krav:k.krav}; })})})
        .then(function(r){ return r.json().then(function(d){ return {r:r,d:d}; }); })
        .then(function(x){
          if(x.r.status===401){ try{ localStorage.removeItem(KODENOEGLE); }catch(e){} $('aiKodeRk').hidden=false; aiFejl('Forkert kode. Spørg din lærer.'); }
          else if(!x.r.ok||!x.d||!x.d.vurdering){ aiFejl((x.d&&x.d.fejl)||'Noget gik galt. Prøv igen om lidt.'); }
          else { try{ localStorage.setItem(KODENOEGLE,kode); }catch(e){} laes(x.d); }
          slut();
        })
        .catch(function(){ aiFejl('Kunne ikke komme i kontakt med feedback-tjenesten. Tjek internettet, og prøv igen.'); slut(); });
    });
  };

  /* ---------- Faner ---------- */
  var S={fane:'teori'};
  function visFane(f){
    S.fane=f;
    $('teoriView').hidden=f!=='teori'; $('findView').hidden=f!=='find'; $('egenView').hidden=f!=='egen';
    $('tabTeori').className='tab'+(f==='teori'?' active':''); $('tabFind').className='tab'+(f==='find'?' active':''); $('tabEgen').className='tab'+(f==='egen'?' active':'');
  }
  $('tabTeori').onclick=function(){ visFane('teori'); };
  $('tabFind').onclick=function(){ visFane('find'); };
  $('tabEgen').onclick=function(){ visFane('egen'); };

  /* ---------- Nulstil (kodebeskyttet) ---------- */
  function nulstilDialog(){
    var mo=$('modal'); mo.hidden=false; mo.innerHTML='';
    var b=el('div','boks');
    b.appendChild(el('h2','','Nulstil denne aktivitet'));
    b.appendChild(el('p','note','Skriv koden for at slette statistikken for Skærmbillede-tjek. Andre aktiviteter bliver ikke ændret.'));
    var inp=document.createElement('input'); inp.type='password'; inp.autocomplete='off'; inp.setAttribute('aria-label','Kode'); b.appendChild(inp);
    var fb=el('div','fejl'); b.appendChild(fb);
    var tb=el('div','toolbar'); tb.style.marginTop='10px';
    var ok=el('button','btn primary','Nulstil'); ok.type='button';
    var an=el('button','btn','Annuller'); an.type='button';
    var go=function(){
      if(inp.value===NULSTIL_KODE){
        G.stat={ret:0,total:0}; G.een=false; G.egne=0; gem(); mo.hidden=true; visStat(); byggProve();
        F.rk=[]; nyttBillede();
      } else { fb.textContent='Forkert kode.'; inp.value=''; inp.focus(); }
    };
    ok.onclick=go; an.onclick=function(){ mo.hidden=true; };
    inp.addEventListener('keydown',function(e){ if(e.key==='Enter') go(); if(e.key==='Escape') mo.hidden=true; });
    tb.appendChild(ok); tb.appendChild(an); b.appendChild(tb); mo.appendChild(b); inp.focus();
  }
  $('nulstilKnap').onclick=nulstilDialog;

  byggTeori(); byggProve(); visStat(); nyttBillede(); byggOpgvalg(); byggEgenListe(); visBillede(); aiTilstand();
  window.__side={F:F,E:E,G:G,tjekFind:tjekFind,nyttBillede:nyttBillede,mock:mock,EKS:EKS,saetBillede:saetBillede};
})();
