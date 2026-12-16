function startApp(){
  var NOEGLE='sea_linfkt_v2';
  var G={stat:{},opg:{},niveau:{},een:{},forlob:{},statOpen:false};
  try{ var l=JSON.parse(localStorage.getItem(NOEGLE)||'null'); if(l&&typeof l==='object'){ G.stat=l.stat||{}; G.opg=l.opg||{}; G.niveau=l.niveau||{}; G.een=l.een||{}; G.forlob=l.forlob||{}; G.statOpen=!!l.statOpen; } }catch(e){}
  function gem(){ try{ localStorage.setItem(NOEGLE,JSON.stringify(G)); }catch(e){} }
  var S={akt:null,opgId:null,opg:null,ui:[],key:null,saved:null};
  var $=function(id){ return document.getElementById(id); };
  function el(tag,cls,tekst){ var e=document.createElement(tag); if(cls) e.className=cls; if(tekst!==undefined&&tekst!==null) e.textContent=tekst; return e; }
  function hentAkt(id){ for(var i=0;i<AKTIVITETER.length;i++) if(AKTIVITETER[i].id===id) return AKTIVITETER[i]; }
  function hentOpg(){ var a=hentAkt(S.akt); for(var i=0;i<a.opgaver.length;i++) if(a.opgaver[i].id===S.opgId) return a.opgaver[i]; return a.opgaver[0]; }
  function fr(id){
    if(!G.stat[id]) G.stat[id]=nyStatistik();
    var f=G.stat[id], n=nyStatistik();
    for(var k in n) if(typeof f[k]!=='number') f[k]=0;
    return f;
  }
  function nytFroe(){ return 1+Math.floor(Math.random()*2147483000); }

  /* ---------- forside ---------- */
  function byggForside(){
    var h=$('home'); h.innerHTML='';
    h.appendChild(el('h2','','Vælg en aktivitet'));
    h.appendChild(el('p','sub','Du skriver dine svar i felterne og får at vide med det samme, om de er rigtige.'));
    var g=el('div','cards');
    AKTIVITETER.forEach(function(a,ix){
      var k0=el('button','hcard'); k0.type='button';
      var bill=el('div','bill'); bill.innerHTML=(window.SEA_ILL&&SEA_ILL[a.id])||kortBillede(ix); k0.appendChild(bill);
      var k=el('div','krop'); k0.appendChild(k);
      k.appendChild(el('h3','',a.titel)); k.appendChild(el('p','',a.kort));
      if(a.kommerSnart){ k0.disabled=true; k.appendChild(el('span','soon','Kommer snart')); }
      else {
        if(a.side){
          var gs=null; try{ gs=(JSON.parse(localStorage.getItem(a.statNoegle)||'null')||{}).stat; }catch(e){}
          k.appendChild(el('p','fr',gs&&gs.total?('Rigtige første forsøg: '+gs.ret+' af '+gs.total):'Ikke startet'));
          k.appendChild(el('span','go','Start →'));
          k0.onclick=function(){ location.href=a.side; };
          g.appendChild(k0); return;
        }
        var f=fr(a.id);
        k.appendChild(el('p','fr',f.total?('Rigtige første forsøg: '+f.ret+' af '+f.total+' · Længste stribe: '+f.bedste+' · Sprunget over: '+f.sprunget):'Ikke startet'));
        k.appendChild(el('span','go','Start →'));
        k0.onclick=function(){ visAkt(a.id); };
      }
      g.appendChild(k0);
    });
    h.appendChild(g);
  }
  /* Lille illustration på kortene: koordinatsystem med en linje, hver aktivitet med sin hældning */
  function kortBillede(i){
    var y1=[175,150,185,120,160,190,140][i%7], y2=[40,60,25,90,30,55,80][i%7], px=[0.35,0.55,0.45,0.6,0.4,0.5,0.65][i%7];
    var py=y1+(y2-y1)*px;
    var g=''; for(var x=80;x<520;x+=80) g+='<line x1="'+x+'" y1="0" x2="'+x+'" y2="210"/>'; for(var y=50;y<210;y+=60) g+='<line x1="0" y1="'+y+'" x2="520" y2="'+y+'"/>';
    return '<svg viewBox="0 0 520 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="#33434b" stroke-width="1">'+g+'</g><line x1="0" y1="'+y1+'" x2="520" y2="'+y2+'" stroke="#34ae89" stroke-width="6" stroke-linecap="round"/><circle cx="'+(520*px)+'" cy="'+py+'" r="10" fill="#fff" stroke="#34ae89" stroke-width="4"/></svg>';
  }
  function visForside(){
    S.akt=null; $('nulstilKnap').hidden=true;
    $('titel').innerHTML='Lineære <span>funktioner</span>'; $('sidehoved').className='sidehoved';
    $('home').hidden=false; $('app').hidden=true; $('tabs').hidden=true; $('homebtn').hidden=true;
    document.title='9./10. klasse Matematik – Lineære funktioner';
    byggForside(); window.scrollTo(0,0);
  }

  /* ---------- aktivitet ---------- */
  function visAkt(id,opgId){
    S.akt=id; $('nulstilKnap').hidden=false;
    $('home').hidden=true; $('app').hidden=false; $('tabs').hidden=false; $('homebtn').hidden=false;
    $('titel').textContent=hentAkt(id).titel; $('sidehoved').className='sidehoved lille';
    visFane(opgId||'teori'); window.scrollTo(0,0);
  }
  function visFane(opgId){
    S.opgId=opgId; byggFaner();
    if(opgId==='teori') byggTeori(); else indlaesOpgave(false);
  }
  function byggFaner(){
    var t=$('tabs'); t.innerHTML='';
    var a=hentAkt(S.akt);
    var liste=[{id:'teori',fane:'Teori'}].concat(a.opgaver);
    liste.forEach(function(o){
      var b=el('button','tab'+(o.id===S.opgId?' active':''),o.fane); b.type='button';
      b.onclick=function(){ visFane(o.id); window.scrollTo(0,0); };
      t.appendChild(b);
    });
  }

  /* ---------- teoriside ---------- */
  function byggTeori(){
    var a=hentAkt(S.akt), T=a.teori;
    document.title='9./10. klasse Matematik – Teori: '+a.titel;
    var c=$('infoCard'); c.innerHTML='';
    c.appendChild(el('h2','','Teori'));
    c.appendChild(el('p','muted',a.titel));
    c.appendChild(el('p','muted','Læs teorien først. Tryk derefter på fanen med opgaver.')).style.fontSize='14px';
    byggStat();
    var gc=$('grafCard');
    if(T.eksempel&&T.eksempel.styk){
      gc.hidden=false; gc.innerHTML=tegnStykGraf(T.eksempel.styk());
      gc.appendChild(el('p','grafnote',T.eksempel.tekst)); $('app').className='layout';
    } else if(T.eksempel&&T.eksempel.graf){
      gc.hidden=false; gc.innerHTML=tegnGraf(T.eksempel.graf);
      var n=el('p','grafnote',T.eksempel.tekst); gc.appendChild(n);
      $('app').className='layout';
    } else { gc.hidden=true; gc.innerHTML=''; $('app').className='layout nograf'; }
    var o=$('opgCard'); o.innerHTML='';
    var d=el('div','teori');
    T.sektioner.forEach(function(s){
      d.appendChild(el('h3','',s.h));
      var ul=el('ul'); s.p.forEach(function(p){ ul.appendChild(el('li','',p)); }); d.appendChild(ul);
    });
    var tb=el('div','toolbar');
    var b=el('button','btn primary','Gå til opgaverne →'); b.type='button';
    b.onclick=function(){ visFane(a.opgaver[0].id); window.scrollTo(0,0); }; tb.appendChild(b);
    d.appendChild(tb);
    o.appendChild(d);
  }

  /* ---------- opgaver (tilstand gemmes pr. aktivitet og opgave) ---------- */
  function niveauNu(){ return G.niveau[S.key]||1; }
  /* forløb = antal afsluttede opgaver og stribe (rigtige første forsøg i træk) på det aktuelle niveau */
  function forl(){ if(!G.forlob[S.key]) G.forlob[S.key]={antal:0,stribe:0}; return G.forlob[S.key]; }
  function skiftNiveau(n){ afslut(); G.niveau[S.key]=n; G.forlob[S.key]={antal:0,stribe:0}; gem(); indlaesOpgave(true); }
  function naesteAkt(){
    var ix=-1; AKTIVITETER.forEach(function(a,i){ if(a.id===S.akt) ix=i; });
    for(var i=ix+1;i<AKTIVITETER.length;i++) if(!AKTIVITETER[i].kommerSnart) return AKTIVITETER[i];
    return null;
  }
  function gaaTil(a){ if(a.side) location.href=a.side; else visAkt(a.id); }
  function indlaesOpgave(ny){
    var o=hentOpg();
    S.key=S.akt+':'+o.id;
    var niv=o.niveauer===false?1:niveauNu();
    var een=!!G.een[S.key];
    var saved=G.opg[S.key];
    if(ny||!saved||saved.niveau!==niv||!!saved.een!==een){ saved=G.opg[S.key]={seed:nytFroe(),niveau:niv,een:een,dele:[]}; gem(); }
    S.saved=saved;
    S.opg=o.gen(niv,tilfaeldigtTal(saved.seed));
    document.title='9./10. klasse Matematik – '+o.titel;
    byggInfo(); byggStat(); byggGraf(); byggOpgaveKort();
  }
  function afslut(){
    var antal=0;
    S.opg.dele.forEach(function(d,i){ var st=S.saved.dele[i]; if(!st||(!st.rigtig&&!st.pas&&!st.laast)) antal++; });
    registrerSprunget(fr(S.akt),antal); gem();
  }
  function nyOpgave(){ afslut(); indlaesOpgave(true); }
  function byggInfo(){
    var o=hentOpg(), c=$('infoCard'); c.innerHTML='';
    c.appendChild(el('h2','',o.titel));
    c.appendChild(el('p','muted',o.beskrivelse));
    if(o.niveauer!==false){
      var h=el('h3','','Niveau'); h.style.marginTop='14px'; c.appendChild(h);
      var r=el('div','opts');
      NIVEAUER.forEach(function(n){
        var b=el('button','opt'+(niveauNu()===n.id?' on':''),n.navn); b.type='button';
        b.onclick=function(){ if(niveauNu()===n.id) return; skiftNiveau(n.id); };
        r.appendChild(b);
      });
      c.appendChild(r);
      c.appendChild(el('p','muted',S.opg.niveauTekst||NIVEAUER[niveauNu()-1].beskrivelse)).style.fontSize='13px';
    }
    var h2=el('h3','','Prøvemodus'); h2.style.marginTop='14px'; c.appendChild(h2);
    var eb=el('button','opt'+(S.saved.een?' on':''),'Kun ét forsøg'); eb.type='button';
    eb.onclick=function(){ afslut(); G.een[S.key]=!G.een[S.key]; gem(); indlaesOpgave(true); };
    var er=el('div','opts'); er.appendChild(eb); c.appendChild(er);
    c.appendChild(el('p','eennote',S.saved.een?'Hver delopgave kan kun tjekkes én gang og låses derefter. Du får det rigtige svar at se, hvis du svarer forkert.':'Slå til for at øve som til prøven: ét forsøg pr. delopgave.'));
  }
  function byggStat(){
    var f=fr(S.akt), c=$('statCard'); c.innerHTML='';
    c.appendChild(el('h3','','Din status'));
    function boks(g,v,t){ var x=el('div','stat'); x.appendChild(el('b','',v)); x.appendChild(el('span','',t)); g.appendChild(x); }
    var g=el('div','stats');
    boks(g,f.ret+' af '+f.total,'rigtige første forsøg'); boks(g,String(f.sprunget),'sprunget over');
    c.appendChild(g);
    var mk=el('button','merknap',G.statOpen?'Vis mindre ▴':'Vis mere ▾'); mk.type='button';
    mk.onclick=function(){ G.statOpen=!G.statOpen; gem(); byggStat(); };
    c.appendChild(mk);
    if(G.statOpen){
      var g2=el('div','stats'); g2.style.marginTop='8px';
      boks(g2,String(f.loest),'delopgaver løst'); boks(g2,String(f.stribe),'rigtige i træk nu'); boks(g2,String(f.bedste),'længste stribe'); boks(g2,String(f.hints),'hints brugt');
      c.appendChild(g2);
      c.appendChild(el('p','statnote','Stribe = delopgaver i træk, der er rigtige første forsøg. Sprunget over = Pas eller ikke løst, før man trykkede Ny opgave eller skiftede niveau eller prøvemodus. På niveau 3 og i prøvemodus tæller en delopgave ikke som rigtig første forsøg, hvis du har åbnet hintet først.'));
    }
  }
  function byggGraf(){
    var c=$('grafCard');
    if(S.opg.live){ c.hidden=false; $('app').className='layout'; stykLiveStart(c,S.opg); }
    else if(S.opg.graf&&S.opg.graf.styk){ c.hidden=false; c.innerHTML=tegnStykGraf(S.opg.graf); $('app').className='layout'; }
    else if(S.opg.graf){ c.hidden=false; c.innerHTML=tegnGraf(S.opg.graf); $('app').className='layout'; }
    else { c.hidden=true; c.innerHTML=''; $('app').className='layout nograf'; }
  }
  function st(i){ if(!S.saved.dele[i]) S.saved.dele[i]={svar:[],tjekket:false,rigtig:false,foerste:false,pas:false,hint:false}; return S.saved.dele[i]; }
  function hintKoster(){ return S.opg.niveau===3||!!S.saved.een; }
  function visFb(i,r){
    var u=S.ui[i], s=st(i);
    var txt=(r.ok?'\u2713 ':'\u2717 ')+r.besked;
    if(r.ok&&s.hintBrugt) txt+=' Du brugte et hint, så den tæller ikke som rigtig første forsøg.';
    if(!r.ok&&S.saved.een) txt+=' Rigtigt svar: '+S.opg.dele[i].facit.join(', ')+'.';
    u.fb.hidden=false; u.fb.className='fb '+(r.ok?'ok':'fejl'); u.fb.textContent=txt;
    u.inputs.forEach(function(x,j){
      x.classList.remove('rigtig','forkert');
      var okFelt=r.felterOk?r.felterOk[j]:r.ok;
      x.classList.add(okFelt?'rigtig':'forkert');
      if(r.ok||(S.saved.een&&s.laast)) x.disabled=true;
    });
    if(r.ok||(S.saved.een&&s.laast)){ u.pasKnap.disabled=true; u.hintKnap.disabled=true; }
  }
 function maakTb(){
    var t=el('div','mtool');
    ['\u2212','\u00b7','/','^','(',')','x','='].concat((S.opg&&S.opg.verktoej)||[]).forEach(function(sym){
      var b=el('button','',sym); b.type='button'; b.tabIndex=-1;
      b.title=sym==='/'?'Brøk (skriv fx 1/2)':(sym==='^'?'Potens (skriv fx x^2)':(sym==='\u00b7'?'Gange':'Indsæt '+sym));
      b.addEventListener('pointerdown',function(e){ e.preventDefault(); });
      b.addEventListener('mousedown',function(e){ e.preventDefault(); });
      b.addEventListener('click',function(){
        var f=S.fokus; if(!f||f.disabled) return;
        var a=f.selectionStart, z=f.selectionEnd;
        if(a===null||a===undefined){ a=z=f.value.length; }
        f.value=f.value.slice(0,a)+sym+f.value.slice(z);
        f.setSelectionRange(a+sym.length,a+sym.length);
        f.dispatchEvent(new Event('input',{bubbles:true})); f.focus();
      });
      t.appendChild(b);
    });
    return t;
  }
  function flytTb(inp,container){
    if(!S.tb) S.tb=maakTb();
    S.fokus=inp; S.tb.hidden=false;
    container.parentNode.insertBefore(S.tb,container.nextSibling);
  }
  function byggOpgaveKort(){
    var opg=S.opg, h=$('opgCard'); h.innerHTML=''; S.ui=[]; S.tb=null; S.fokus=null;
    h.appendChild(el('p','intro',opg.intro));
    opg.dele.forEach(function(d,i){
      var s=st(i);
      var rk=el('div','del'), hd=el('div','delhd');
      hd.appendChild(el('span','bogstav',d.bogstav+')')); hd.appendChild(el('span','deltekst',d.tekst));
      var hk=el('button','mini',hintKoster()?'Hint (koster)':'Hint'); hk.type='button'; if(hintKoster()) hk.title='Hvis du åbner hintet, før du tjekker, tæller delopgaven ikke som rigtig første forsøg'; hd.appendChild(hk);
      var pk=el('button','mini','Pas'); pk.type='button'; pk.title='Meld pas på denne delopgave'; hd.appendChild(pk);
      var kn=null;
      if(d.regn){ kn=el('button','mini',s.kladdeOpen?'Skjul kladde':'Regn her'); kn.type='button'; kn.title='Åbn en kladde til mellemregninger'; hd.appendChild(kn); }
      rk.appendChild(hd);
      var fl=el('div','felter'), u={inputs:[],hintKnap:hk,pasKnap:pk};
      d.felter.forEach(function(f,j){
        var w=el('div','felt');
        if(f.etikette) w.appendChild(el('label','',f.etikette));
        var inp;
        if(f.type==='valg'){
          inp=document.createElement('select');
          var o0=el('option','','Vælg …'); o0.value=''; inp.appendChild(o0);
          f.valg.forEach(function(v){ var o=el('option','',v); o.value=v; inp.appendChild(o); });
        } else if(f.type==='saetning'){
          inp=document.createElement('textarea'); inp.rows=2; inp.className='saetning'; inp.spellcheck=true;
          inp.placeholder='… skriv resten af sætningen her'; w.className='felt saetningfelt';
        } else {
          inp=document.createElement('input'); inp.type='text'; inp.autocomplete='off'; inp.spellcheck=false;
          inp.setAttribute('autocapitalize','none'); inp.setAttribute('inputmode','text');
          if(f.type==='forskrift'){ inp.className='bred'; inp.placeholder=FN+' = …'; }
        }
        inp.setAttribute('aria-label',d.bogstav+') '+(f.etikette||'svar'));
        if(s.svar[j]!==undefined) inp.value=s.svar[j];
        inp.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); tjekAlle(); } });
        var pv=el('span','preview pretty'); pv.hidden=true;
        var opdPv=function(){ var v=inp.value; if(f.type!=='valg'&&f.type!=='saetning'&&/[\/^*]/.test(v)){ pv.innerHTML='<small>Skrives pænt:</small>'+prydMatematik(v); pv.hidden=false; } else { pv.hidden=true; } };
        var gemSvar=function(){ s.svar[j]=inp.value; opdPv(); gem(); };
        inp.addEventListener('input',gemSvar); inp.addEventListener('change',gemSvar);
        if(f.type!=='valg'&&f.type!=='saetning') inp.addEventListener('focus',function(){ flytTb(inp,fl); });
        w.appendChild(inp);
        if(f.enhed) w.appendChild(el('span','enh',f.enhed));
        w.appendChild(pv); opdPv();
        fl.appendChild(w); u.inputs.push(inp);
      });
      rk.appendChild(fl);
      u.hint=el('div','hint',d.hint); u.hint.hidden=!s.hint; rk.appendChild(u.hint);
      hk.onclick=function(){
        u.hint.hidden=!u.hint.hidden;
        if(!s.hint){ s.hint=true; registrerHint(fr(S.akt)); gem(); byggStat(); }
      };
      pk.onclick=function(){ meldPas(i); };
      if(kn){
        var kl=el('div','kladde'); kl.hidden=!s.kladdeOpen;
        var ta=document.createElement('textarea'); ta.value=s.kladde||'';
        ta.placeholder='Skriv dine mellemregninger her. Brug / til brøk, ^ til potens og * til gange. Tryk Enter for ny linje.';
        ta.setAttribute('aria-label',d.bogstav+') mellemregninger');
        var kp=el('div','kpv pretty');
        var opdK=function(){ kp.innerHTML='<small>Skrevet pænt:</small>'; (ta.value||'').split('\n').forEach(function(l){ var dv=el('div'); dv.innerHTML=prydMatematik(l); kp.appendChild(dv); }); kp.hidden=!ta.value.trim(); };
        ta.addEventListener('input',function(){ s.kladde=ta.value; opdK(); gem(); });
        ta.addEventListener('focus',function(){ flytTb(ta,ta); });
        kl.appendChild(ta); kl.appendChild(kp); opdK(); rk.appendChild(kl);
        kn.onclick=function(){ s.kladdeOpen=kl.hidden; kl.hidden=!s.kladdeOpen; kn.textContent=s.kladdeOpen?'Skjul kladde':'Regn her'; if(s.kladdeOpen) ta.focus(); gem(); };
      }
      u.fb=el('div','fb'); u.fb.hidden=true; rk.appendChild(u.fb);
      h.appendChild(rk); S.ui.push(u);
    });
    var kr=el('div','toolbar');
    var tk=el('button','btn primary','Tjek mine svar'); tk.type='button'; tk.onclick=tjekAlle; kr.appendChild(tk);
    var nk=el('button','btn','Ny opgave'); nk.type='button'; nk.onclick=nyOpgave; kr.appendChild(nk);
    h.appendChild(kr);
    h.appendChild(el('p','muted','Skriv dine svar og tryk på Tjek mine svar. Du kan også trykke Enter. Under svarfeltet er der knapper til −, gange, brøk (/) og potens (^), og knappen Regn her åbner en kladde til mellemregninger. Dine svar og din kladde bliver gemt, når du skifter side.')).style.fontSize='13px';
    S.succesEl=el('div','succes'); S.succesEl.hidden=true; h.appendChild(S.succesEl);
    if(opg.live&&S.ui[opg.live.del]) stykLiveBind(S.ui[opg.live.del].inputs,opg);
    /* gendan status for delopgaver, der allerede er tjekket */
    opg.dele.forEach(function(d,i){
      var s=st(i), u=S.ui[i];
      if(s.tjekket){ var r=d.tjek(s.svar.slice(0,d.felter.length).map(function(x){return (x||'').trim();})); visFb(i,r); }
      if(s.pas&&!s.rigtig){ u.pasKnap.textContent='Pas meldt'; u.pasKnap.disabled=true; if(!s.tjekket){ u.fb.hidden=false; u.fb.className='fb tom'; u.fb.textContent=S.saved.een?'Du har meldt pas på denne delopgave.':'Du har meldt pas. Du kan stadig prøve igen, når du er klar.'; } }
      if(s.laast){ u.inputs.forEach(function(x){ x.disabled=true; }); u.pasKnap.disabled=true; u.hintKnap.disabled=true; }
    });
    visSucces();
  }
  function meldPas(i){
    var s=st(i), u=S.ui[i];
    if(s.rigtig||s.pas||s.laast) return;
    s.pas=true; s.foerste=true;
    registrerSprunget(fr(S.akt),1);
    u.pasKnap.textContent='Pas meldt'; u.pasKnap.disabled=true;
    if(S.saved.een){ s.laast=true; u.inputs.forEach(function(x){ x.disabled=true; }); u.hintKnap.disabled=true; }
    if(!s.tjekket){ u.fb.hidden=false; u.fb.className='fb tom'; u.fb.textContent=S.saved.een?'Du har meldt pas på denne delopgave.':'Du har meldt pas. Du kan stadig prøve igen, når du er klar.'; }
    gem(); byggStat(); visSucces();
  }
  function tjekAlle(){
    var opg=S.opg, f=fr(S.akt), o=hentOpg();
    opg.dele.forEach(function(d,i){
      var s=st(i), u=S.ui[i];
      if(s.rigtig||s.laast) return;
      var svar=u.inputs.map(function(x){ return x.value.trim(); });
      if(svar.some(function(x){ return x===''; })){
        if(!s.pas){ u.fb.hidden=false; u.fb.className='fb tom'; u.fb.textContent='Udfyld alle felter i delopgaven for at få den tjekket.'; }
        return;
      }
      var r=d.tjek(svar);
      s.svar=svar; s.tjekket=true;
      if(!s.foerste){ var hintTael=hintKoster()&&s.hint; s.foerste=true; s.hintBrugt=hintTael; var rf=r.ok&&!hintTael; registrerForste(f,rf); s.rf=rf; }
      if(r.ok){ s.rigtig=true; registrerLoest(f); }
      if(S.saved.een) s.laast=true;
      visFb(i,r);
    });
    gem(); byggStat(); visSucces();
  }
  function visSucces(){
    var opg=S.opg, o=hentOpg(), een=!!S.saved.een;
    var s=S.succesEl;
    var alle=opg.dele.every(function(d,i){ return st(i).rigtig; });
    var faerdig=opg.dele.every(function(d,i){ var x=st(i); return x.rigtig||(een&&x.laast); });
    if(!faerdig){ s.hidden=true; return; }
    s.hidden=false; s.innerHTML='';
    var ant=opg.dele.filter(function(d,i){ return st(i).rigtig; }).length;
    s.appendChild(el('div','',alle?'Flot! Alle delopgaver er rigtige.':'Færdig. '+ant+' af '+opg.dele.length+' delopgaver er rigtige.'));
    var tb=el('div','toolbar');
    var nb=el('button','btn primary','Ny opgave'); nb.type='button'; nb.onclick=nyOpgave; tb.appendChild(nb);
    if(alle && o.niveauer!==false && niveauNu()<3){
      var hb=el('button','btn','Prøv niveau '+(niveauNu()+1)); hb.type='button';
      hb.onclick=function(){ skiftNiveau(niveauNu()+1); }; tb.appendChild(hb);
    }
    s.appendChild(tb);
    /* forslag: tæl opgaven med (kun én gang), og foreslå niveau op eller at gå videre */
    var fl=forl();
    if(!S.saved.talt){ S.saved.talt=true; fl.antal++; var rigt=opg.dele.filter(function(d,i){ return st(i).rf; }).length, kraev=Math.min(GOD_OPGAVE_MIN,opg.dele.length); fl.stribe=rigt>=kraev?fl.stribe+1:0; gem(); }
    var niv=niveauNu(), kanOp=o.niveauer!==false&&niv<3&&fl.stribe>=NIVEAU_OP_STRIBE&&!S.saved.afvist;
    var nxt=naesteAkt(), videre=fl.antal>=FORSLAG_FRA;
    if(kanOp||videre){
      var fb=el('div','forslag');
      if(kanOp){
        var r1=el('div','forslagrk');
        r1.appendChild(el('p','','Du har klaret '+fl.stribe+' opgaver i træk med mindst '+Math.min(GOD_OPGAVE_MIN,opg.dele.length)+' af '+opg.dele.length+' delopgaver rigtige første gang. Er du klar til niveau '+(niv+1)+'?'));
        var kb=el('div','toolbar');
        var ja=el('button','btn primary','Ja, prøv niveau '+(niv+1)); ja.type='button'; ja.onclick=function(){ skiftNiveau(niv+1); }; kb.appendChild(ja);
        var nej=el('button','btn','Bliv på niveau '+niv); nej.type='button'; nej.onclick=function(){ S.saved.afvist=true; gem(); r1.hidden=true; if(!videre) fb.hidden=true; }; kb.appendChild(nej);
        r1.appendChild(kb); fb.appendChild(r1);
      }
      if(videre){
        var r2=el('div','forslagrk'), stk=fl.antal>=FORSLAG_STAERKT;
        var mal=nxt?'«'+nxt.titel+'»':'oversigten';
        r2.appendChild(el('p','',stk?'Du har lavet '+fl.antal+' opgaver på niveau '+niv+'. Det er solidt øvet, så det er en god idé at gå videre til '+mal+'.':'Du har lavet '+fl.antal+' opgaver på niveau '+niv+'. Du kan øve flere, eller gå videre til '+mal+'.'));
        var vb=el('button','btn'+(stk?' primary':''),nxt?'Gå videre til '+nxt.titel+' →':'Tilbage til oversigten'); vb.type='button';
        vb.onclick=function(){ if(nxt) gaaTil(nxt); else visForside(); };
        var kb2=el('div','toolbar'); kb2.appendChild(vb); r2.appendChild(kb2); fb.appendChild(r2);
      }
      s.appendChild(fb);
    }
  }

  /* ---------- nulstil med kode ---------- */
  function nulstilDialog(){
    if(!S.akt) return;
    var m=$('modal'); m.hidden=false; m.innerHTML='';
    var b=el('div','boks');
    b.appendChild(el('h2','','Nulstil denne aktivitet'));
    b.appendChild(el('p','muted','Skriv koden for at slette statistik og gemte opgaver for "'+hentAkt(S.akt).titel+'". Andre aktiviteter bliver ikke ændret.')).style.fontSize='14px';
    var inp=document.createElement('input'); inp.type='password'; inp.autocomplete='off'; inp.setAttribute('aria-label','Kode'); b.appendChild(inp);
    var fb=el('div','fejl'); b.appendChild(fb);
    var tb=el('div','toolbar');
    var ok=el('button','btn primary','Nulstil'); ok.type='button';
    var an=el('button','btn','Annuller'); an.type='button';
    var go=function(){
      if(inp.value===NULSTIL_KODE){
        var pre=S.akt+':';
        G.stat[S.akt]=nyStatistik();
        [G.opg,G.niveau,G.een,G.forlob].forEach(function(o){ Object.keys(o).forEach(function(k){ if(k.indexOf(pre)===0) delete o[k]; }); });
        gem(); m.hidden=true; visFane(S.opgId);
      } else { fb.textContent='Forkert kode.'; inp.value=''; inp.focus(); }
    };
    ok.onclick=go; an.onclick=function(){ m.hidden=true; };
    inp.addEventListener('keydown',function(e){ if(e.key==='Enter') go(); if(e.key==='Escape') m.hidden=true; });
    tb.appendChild(ok); tb.appendChild(an); b.appendChild(tb); m.appendChild(b);
    inp.focus();
  }

  $('homebtn').onclick=visForside;
  $('logo').onclick=function(){ location.href='../../index.html'; };
  $('logo').title='Til oversigten over alle forløb';
  $('nulstilKnap').onclick=nulstilDialog;
  visForside();
  window.__app={S:S,get G(){return G;},visForside:visForside,visAkt:visAkt,visFane:visFane,tjekAlle:tjekAlle,nyOpgave:nyOpgave,meldPas:meldPas,fr:fr};
}
