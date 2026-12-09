(function(){
  var NOEGLE='sea_dagenstal_v1';
  var store={forsoeg:[],niveau:1};
  try{
    var l=JSON.parse(localStorage.getItem(NOEGLE)||'null');
    if(l&&Array.isArray(l.forsoeg)){ store.forsoeg=l.forsoeg.filter(DT.forsoegGyldigt); store.niveau=DT.niveauAf(l.niveau)?l.niveau:1; }
  }catch(e){}
  function gem(){ try{ localStorage.setItem(NOEGLE,JSON.stringify(store)); }catch(e){} }
  var $=function(id){ return document.getElementById(id); };
  function el(tag,cls,tekst){ var e=document.createElement(tag); if(cls) e.className=cls; if(tekst!==undefined) e.textContent=tekst; return e; }

  var S={idag:DT.idag(),dato:null,niveau:store.niveau,opg:null,trin:[],a:null,op:null,afleveret:false,visning:false,sen:null,msg:'',msgType:'',flere:30};

  /* ---- datoer ---- */
  function datoTekst(d,kort){
    var t=new Date(d+'T00:00:00Z');
    return new Intl.DateTimeFormat('da-DK',{timeZone:'UTC',weekday:'short',day:'numeric',month:'short'}).format(t).replace(/\.$/,'');
  }
  function dagNavn(d){ if(d===S.idag) return 'I dag'; if(d===DT.flytDato(S.idag,-1)) return 'I går'; return datoTekst(d); }

  /* ---- åbn en opgave (dato + niveau) ---- */
  function aaben(dato,niveau){
    S.dato=dato; S.niveau=niveau; store.niveau=niveau; gem();
    S.sen=DT.seneste(store.forsoeg,dato,niveau);
    if(S.sen) S.opg={dato:dato,niveau:niveau,kort:S.sen.kort.slice(),maal:S.sen.maal,tolerance:S.sen.tolerance};
    else S.opg=DT.lavOpgave(dato,niveau);
    nulstilBraet(); S.msg=''; tegnAlt();
  }
  function nulstilBraet(){ S.trin=[]; S.a=null; S.op=null; S.afleveret=false; S.visning=false; S.msg=''; S.msgType=''; }

  /* ---- spil ---- */
  function bygNu(){ return DT.byg(S.opg.kort,S.trin); }
  function tolTekst(t){ return t===0?'Ram målet præcist.':'Kom inden for '+t+' fra målet.'; }
  function klikKort(id){
    if(S.afleveret) return;
    if(S.a===null){ S.a=id; S.msg=''; }
    else if(S.a===id){ S.a=null; S.op=null; S.msg=''; }
    else if(S.op===null){ S.a=id; S.msg=''; }
    else {
      var b=bygNu(), ka=b.kort.filter(function(c){ return c.id===S.a; })[0], kb=b.kort.filter(function(c){ return c.id===id; })[0];
      var r=DT.udregn(ka.v,S.op,kb.v);
      if(!r.ok){ S.msg=r.tekst; S.msgType='fejl'; S.op=null; }
      else { S.trin.push({a:S.a,op:S.op,b:id}); S.a=null; S.op=null; S.msg='ok'; S.msgType=''; }
    }
    tegnSpil();
  }
  function klikOp(op){
    if(S.afleveret) return;
    if(S.a===null){ S.msg='Vælg først et tal.'; S.msgType='fejl'; }
    else { S.op=(S.op===op)?null:op; S.msg=''; S.msgType=''; }
    tegnSpil();
  }
  function fortryd(){ if(S.afleveret||!S.trin.length) return; S.trin.pop(); S.a=null; S.op=null; S.msg=''; S.msgType=''; tegnSpil(); }
  function nulKnap(){ nulstilBraet(); tegnSpil(); }
  function aflever(){
    if(S.afleveret||!S.trin.length) return;
    var f=DT.nytForsoeg(S.opg,S.trin,Date.now()); if(!f) return;
    store.forsoeg.push(f); gem();
    S.sen=DT.seneste(store.forsoeg,S.dato,S.niveau);
    S.afleveret=true;
    S.msg=f.loest?'Forsøget er gemt, og opgaven er løst.':'Forsøget er gemt. Du var '+f.afvigelse+' fra målet. Tryk på Prøv igen for et nyt forsøg.';
    S.msgType=f.loest?'ok':'';
    tegnAlt();
  }
  function visLoesning(){
    if(!S.sen) return;
    nulstilBraet(); S.trin=S.sen.trin.map(function(s){ return {a:s.a,op:s.op,b:s.b}; }); S.afleveret=true; S.visning=true;
    S.msg='Din gemte løsning fra '+datoTekst(S.dato)+'. Tryk på Prøv igen for at prøve forfra.'; S.msgType='';
    tegnSpil();
  }

  /* ---- tegn ---- */
  function tegnSpil(){
    var b=bygNu(), o=S.opg;
    $('maal').textContent=o.maal;
    // info
    var inf=$('info'); inf.innerHTML='';
    var gammel=S.dato!==S.idag;
    var l1=el('div',gammel?'gammel':'',(gammel?'Gammel opgave: ':'Dagens opgave: ')+datoTekst(S.dato)+' · Niveau '+S.niveau); inf.appendChild(l1);
    inf.appendChild(el('div','',tolTekst(o.tolerance)));
    var l3=el('div','');
    if(S.sen){ l3.appendChild(document.createTextNode(S.sen.loest?'Løst tidligere':'Bedste forsøg: '+S.sen.afvigelse+' fra')); var vb=el('button','knap','Vis min løsning'); vb.type='button'; vb.onclick=visLoesning; l3.appendChild(vb); }
    if(gammel){ var tb=el('button','knap','Til i dag'); tb.type='button'; tb.onclick=function(){ aaben(S.idag,S.niveau); }; l3.appendChild(tb); }
    inf.appendChild(l3);
    // kort
    var k=$('kort'); k.innerHTML='';
    var v=DT.vurder(o.maal,o.tolerance,b.kort);
    if(!b.kort.length){ k.appendChild(el('div','tomt','Alle kort er brugt')); }
    b.kort.forEach(function(c){
      var cls='kort'+(c.v>10&&c.id<6?' stor':'')+(c.ny?' ny':'')+(S.a===c.id?' valgt':'')+(S.trin.length&&Math.abs(c.v-o.maal)<=o.tolerance?' mal':'');
      var kn=el('button',cls,String(c.v)); kn.type='button'; kn.disabled=S.afleveret; kn.setAttribute('aria-label','Kort '+c.v);
      kn.onclick=function(){ klikKort(c.id); }; k.appendChild(kn);
    });
    // operationer
    var p=$('ops'); p.innerHTML='';
    DT.OPS.forEach(function(op){
      var kn=el('button','op'+(S.op===op?' valgt':''),op); kn.type='button'; kn.disabled=S.afleveret;
      kn.onclick=function(){ klikOp(op); }; p.appendChild(kn);
    });
    // trin
    var ol=$('trin'); ol.innerHTML='';
    if(!b.trin.length) ol.appendChild(el('li','tom','Tryk på et tal, en regneart og et tal mere.'));
    b.trin.forEach(function(t){ ol.appendChild(el('li','',DT.regnestykke(t))); });
    ol.parentNode.scrollTop=ol.parentNode.scrollHeight;
    // feedback
    var fb=$('fb'), t='', typ=S.msgType;
    if(S.msg&&S.msg!=='ok') t=S.msg;
    else if(!b.trin.length) t='Mål: '+o.maal+'. '+tolTekst(o.tolerance);
    else {
      var sidste=DT.regnestykke(b.trin[b.trin.length-1]);
      if(v.loest){ typ='ok'; t=sidste+'. '+(v.afvigelse===0?'Præcis ramt! Tryk på Aflever.':'Du er '+v.afvigelse+' fra målet og dermed inden for grænsen. Aflever, eller prøv at komme tættere på.'); }
      else t=sidste+'. Tættest nu: '+v.v+', der mangler '+v.afvigelse+'.';
    }
    fb.textContent=t; fb.className='fb'+(typ?' '+typ:'');
    // knapper
    $('fortrydKnap').disabled=S.afleveret||!S.trin.length;
    $('nulKnap').textContent=S.afleveret?'Prøv igen':'Nulstil'; $('nulKnap').disabled=!S.afleveret&&!S.trin.length;
    $('afleverKnap').disabled=S.afleveret||!S.trin.length;
  }
  function tegnTabs(){
    var t=$('tabs'); t.innerHTML='';
    DT.NIVEAUER.forEach(function(n){
      var b=el('button','tab'+(S.niveau===n.id?' active':''),n.navn); b.type='button'; b.title=n.tekst;
      b.onclick=function(){ if(S.niveau!==n.id) aaben(S.dato,n.id); }; t.appendChild(b);
    });
  }
  function tegnStat(){
    var s=DT.dagStat(store.forsoeg,S.idag); $('sDage').textContent=s.loesteDage; $('sRaekke').textContent=s.raekke;
  }
  function tegnHistorik(){
    var liste=$('liste'); var top=liste.scrollTop; liste.innerHTML='';
    var dage={}, i;
    for(i=0;i<S.flere;i++) dage[DT.flytDato(S.idag,-i)]=1;
    store.forsoeg.forEach(function(f){ dage[f.dato]=1; });
    Object.keys(dage).sort().reverse().forEach(function(d){
      var st=DT.NIVEAUER.map(function(n){ return DT.status(store.forsoeg,d,n.id); });
      var rk=el('div','dag'+(d===S.idag?' idag':'')+(st.some(function(x){ return x.s==='loest'; })?' loest':''));
      rk.appendChild(el('span','d',dagNavn(d)));
      var ch=el('div','chips');
      DT.NIVEAUER.forEach(function(n,ix){
        var s=st[ix];
        var c=el('button','chip '+s.s+(S.dato===d&&S.niveau===n.id?' valgt':''),String(n.id)); c.type='button';
        c.title='Niveau '+n.id+': '+(s.s==='loest'?'løst':s.s==='proevet'?'prøvet, bedst '+s.bedst+' fra':'ikke prøvet');
        c.onclick=function(){ aaben(d,n.id); closeHist(); };
        ch.appendChild(c);
      });
      rk.appendChild(ch); liste.appendChild(rk);
    });
    var mb=el('button','btn mere','Vis 30 dage mere'); mb.type='button'; mb.onclick=function(){ S.flere+=30; tegnHistorik(); }; liste.appendChild(mb);
    liste.scrollTop=top;
  }
  function tegnAlt(){ tegnTabs(); tegnSpil(); tegnStat(); tegnHistorik(); }

  /* ---- historik på smalle skærme ---- */
  function closeHist(){ if(window.matchMedia('(max-width:900px)').matches) $('hist').hidden=true; }
  function syncHist(){ if(window.matchMedia('(max-width:900px)').matches){ if(!S.histSat){ $('hist').hidden=true; S.histSat=true; } } else { $('hist').hidden=false; S.histSat=false; } }
  $('histKnap').onclick=function(){ $('hist').hidden=!$('hist').hidden; };
  window.addEventListener('resize',syncHist);

  /* ---- kopiér / indsæt ---- */
  function modal(bygIndhold){
    var m=$('modal'); m.hidden=false; m.innerHTML=''; var b=el('div','boks'); m.appendChild(b); bygIndhold(b,function(){ m.hidden=true; }); 
  }
  $('kopierKnap').onclick=function(){
    var t=DT.tilTekst(store.forsoeg), kn=$('kopierKnap');
    function fallback(){
      modal(function(b,luk){
        b.appendChild(el('h2','','Kopiér historikken'));
        b.appendChild(el('p','note','Din browser tillod ikke automatisk kopiering. Marker teksten, kopiér den, og gem den et sikkert sted.'));
        var ta=document.createElement('textarea'); ta.value=t; ta.readOnly=true; b.appendChild(ta);
        var tb=el('div','toolbar'); tb.style.marginTop='10px'; var lk=el('button','btn primary','Luk'); lk.type='button'; lk.onclick=luk; tb.appendChild(lk); b.appendChild(tb);
        ta.focus(); ta.select();
      });
    }
    function ok(){ kn.textContent='Kopieret ✓'; setTimeout(function(){ kn.textContent='Kopiér historik'; },1800); }
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(ok,fallback); return; }
    }catch(e){}
    fallback();
  };
  $('indsaetKnap').onclick=function(){
    modal(function(b,luk){
      b.appendChild(el('h2','','Indsæt historik'));
      b.appendChild(el('p','note','Indsæt den kopierede tekst her. Forsøg, du allerede har, bliver ikke dobbelt, og dine egne forsøg bliver ikke slettet.'));
      var ta=document.createElement('textarea'); ta.setAttribute('aria-label','Historik'); b.appendChild(ta);
      var besked=el('div',''); b.appendChild(besked);
      var tb=el('div','toolbar'); tb.style.marginTop='10px';
      var ok=el('button','btn primary','Indsæt'); ok.type='button'; var an=el('button','btn','Luk'); an.type='button';
      ok.onclick=function(){
        var nye=DT.fraTekst(ta.value);
        if(!nye){ besked.className='fejl'; besked.textContent='Teksten ligner ikke en kopieret historik.'; return; }
        var r=DT.saetSammen(store.forsoeg,nye); store.forsoeg=r.liste; gem();
        besked.className='ok'; besked.textContent=r.tilfoejet+' forsøg tilføjet'+(r.afvist?' ('+r.afvist+' kunne ikke bruges)':'')+'.';
        S.sen=DT.seneste(store.forsoeg,S.dato,S.niveau); tegnSpil(); tegnStat(); tegnHistorik();
      };
      an.onclick=luk; tb.appendChild(ok); tb.appendChild(an); b.appendChild(tb); ta.focus();
    });
  };

  /* ---- nulstil (kodebeskyttet) ---- */
  $('nulstilKnap').onclick=function(){
    modal(function(b,luk){
      b.appendChild(el('h2','','Nulstil Dagens tal'));
      b.appendChild(el('p','note','Skriv koden for at slette historikken for Dagens tal. Andre aktiviteter bliver ikke ændret.'));
      var inp=document.createElement('input'); inp.type='password'; inp.autocomplete='off'; inp.setAttribute('aria-label','Kode'); b.appendChild(inp);
      var fb=el('div','fejl'); b.appendChild(fb);
      var tb=el('div','toolbar'); tb.style.marginTop='10px';
      var ok=el('button','btn primary','Nulstil'); ok.type='button'; var an=el('button','btn','Annuller'); an.type='button';
      var go=function(){
        if(inp.value===NULSTIL_KODE){ store.forsoeg=[]; gem(); luk(); aaben(S.idag,S.niveau); }
        else { fb.textContent='Forkert kode.'; inp.value=''; inp.focus(); }
      };
      ok.onclick=go; an.onclick=luk; inp.addEventListener('keydown',function(e){ if(e.key==='Enter') go(); if(e.key==='Escape') luk(); });
      tb.appendChild(ok); tb.appendChild(an); b.appendChild(tb); inp.focus();
    });
  };

  $('fortrydKnap').onclick=fortryd; $('nulKnap').onclick=nulKnap; $('afleverKnap').onclick=aflever;

  /* Ny dag, mens siden står åben */
  function tjekDato(){
    var nu=DT.idag(); if(nu===S.idag) return;
    var gammelIdag=S.idag; S.idag=nu;
    if(S.dato===gammelIdag&&!S.trin.length) aaben(nu,S.niveau); else tegnAlt();
  }
  document.addEventListener('visibilitychange',tjekDato); window.addEventListener('focus',tjekDato);

  syncHist(); aaben(S.idag,S.niveau);
  window.__side={S:S,store:store,aaben:aaben,klikKort:klikKort,klikOp:klikOp};
})();
