/* Dagens tal: logik uden DOM (kan testes i node). */
(function(root){
  'use strict';

  /* ===== NIVEAUER: ret her ===================================================
     antalStore: [min,max] store kort (25, 50, 75, 100). Resten er små kort (1-10).
     maal:       [min,max] for målet.   tolerance: hvor langt fra målet der tæller som løst.
     trin:       [min,max] antal regnestykker i den skjulte løsning (styrer sværhedsgrad). */
  var STORE=[25,50,75,100];
  var NIVEAUER=[
    {id:1, navn:'Niveau 1', antalStore:[0,0], maal:[50,250],  tolerance:10, trin:[3,4], tekst:'Små kort. Kom inden for 10 fra målet.'},
    {id:2, navn:'Niveau 2', antalStore:[1,2], maal:[100,600], tolerance:5,  trin:[3,5], tekst:'1-2 store kort. Kom inden for 5 fra målet.'},
    {id:3, navn:'Niveau 3', antalStore:[3,4], maal:[100,999], tolerance:0,  trin:[3,5], tekst:'3-4 store kort. Ram målet præcist.'}
  ];
  var MAX_MELLEM=100000;   /* mellemregninger over dette tal giver ingen mening */
  var OPS=['+','−','×','÷'];

  /* ===== Tilfældighed (deterministisk) ===== */
  function hash(str){                       /* xmur3 */
    var h=1779033703^str.length;
    for(var i=0;i<str.length;i++){ h=Math.imul(h^str.charCodeAt(i),3432918353); h=(h<<13)|(h>>>19); }
    h=Math.imul(h^(h>>>16),2246822507); h=Math.imul(h^(h>>>13),3266489909);
    return (h^(h>>>16))>>>0;
  }
  function mulberry32(a){
    return function(){
      a|=0; a=a+0x6D2B79F5|0;
      var t=Math.imul(a^a>>>15,1|a);
      t=t+Math.imul(t^t>>>7,61|t)^t;
      return ((t^t>>>14)>>>0)/4294967296;
    };
  }
  function heltal(rng,lo,hi){ return lo+Math.floor(rng()*(hi-lo+1)); }

  /* ===== Datoer (tekst på formen ÅÅÅÅ-MM-DD) ===== */
  function idag(nu){
    var d=nu||new Date();
    try{
      return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Copenhagen',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
    }catch(e){
      var m=d.getMonth()+1, dd=d.getDate();
      return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(dd<10?'0':'')+dd;
    }
  }
  function datoGyldig(s){ return typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s+'T00:00:00Z')) && new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s; }
  function flytDato(s,dage){ var t=new Date(s+'T00:00:00Z'); t.setUTCDate(t.getUTCDate()+dage); return t.toISOString().slice(0,10); }
  function niveauAf(id){ for(var i=0;i<NIVEAUER.length;i++) if(NIVEAUER[i].id===id) return NIVEAUER[i]; return null; }

  /* ===== Regning ===== */
  function udregn(a,op,b){
    var r;
    if(op==='+') r=a+b;
    else if(op==='−') { if(a<=b) return {ok:false,kode:'negativ',tekst:a+' − '+b+' giver ikke et positivt tal. Prøv at bytte om på de to tal.'}; r=a-b; }
    else if(op==='×') r=a*b;
    else if(op==='÷') { if(b===0||a%b!==0) return {ok:false,kode:'rest',tekst:a+' ÷ '+b+' går ikke op. Division skal give et helt tal.'}; r=a/b; }
    else return {ok:false,kode:'op',tekst:'Ukendt regneart.'};
    if(r>MAX_MELLEM) return {ok:false,kode:'stor',tekst:'Tallet bliver for stort. Prøv en anden vej.'};
    return {ok:true,res:r};
  }

  /* ===== Opgavegenerator ===== */
  function lavOpgave(dato,niveauId){
    var n=niveauAf(niveauId); if(!n||!datoGyldig(dato)) throw new Error('Ugyldig dato eller niveau');
    var rng=mulberry32(hash(dato+'|'+niveauId));
    for(var forsoeg=0;forsoeg<2000;forsoeg++){
      var nS=heltal(rng,n.antalStore[0],n.antalStore[1]);
      var pulje=STORE.slice(), store=[];
      for(var i=0;i<nS;i++){ store.push(pulje.splice(heltal(rng,0,pulje.length-1),1)[0]); }
      var kort=store.slice();
      while(kort.length<6) kort.push(heltal(rng,1,10));
      /* bland deterministisk, og sortér så de er lette at læse */
      var pool=kort.map(function(v,i){ return {v:v,k:i}; });
      var maalTrin=heltal(rng,n.trin[0],n.trin[1]), losning=[], ok=true;
      for(var t=0;t<maalTrin&&ok;t++){
        var fundet=false;
        for(var v=0;v<60&&!fundet;v++){
          if(pool.length<2) break;
          var i1=heltal(rng,0,pool.length-1), i2=heltal(rng,0,pool.length-1);
          if(i1===i2) continue;
          var op=OPS[heltal(rng,0,3)], x=pool[i1].v, y=pool[i2].v;
          if((op==='×'||op==='÷')&&(x===1||y===1)) continue;
          var r=udregn(x,op,y); if(!r.ok) continue;
          losning.push({a:x,op:op,b:y,res:r.res});
          var ny=pool.filter(function(_,ix){ return ix!==i1&&ix!==i2; }); ny.push({v:r.res,k:-1});
          pool=ny; fundet=true;
        }
        if(!fundet) ok=false;
      }
      if(!ok) continue;
      var maal=losning[losning.length-1].res;
      if(maal<n.maal[0]||maal>n.maal[1]) continue;
      if(kort.indexOf(maal)>=0) continue;
      kort.sort(function(p,q){ return p-q; });
      return {dato:dato,niveau:niveauId,kort:kort,maal:maal,tolerance:n.tolerance,losning:losning};
    }
    throw new Error('Kunne ikke lave opgave');
  }

  /* ===== Elevens trin ===== */
  /* trin = [{a:id,op,b:id}]. Kort har id 0..5; resultat af trin nr. i får id 6+i. */
  function byg(kort,trin){
    var tilstand=kort.map(function(v,i){ return {id:i,v:v,ny:false}; });
    var udfoert=[];
    for(var i=0;i<trin.length;i++){
      var s=trin[i];
      var ia=idx(tilstand,s.a), ib=idx(tilstand,s.b);
      if(ia<0||ib<0||ia===ib) return {ok:false,fejlTrin:i,kode:'kort',tekst:'Et kort bruges mere end én gang, eller findes ikke.',kort:tilstand,trin:udfoert};
      var r=udregn(tilstand[ia].v,s.op,tilstand[ib].v);
      if(!r.ok) return {ok:false,fejlTrin:i,kode:r.kode,tekst:r.tekst,kort:tilstand,trin:udfoert};
      udfoert.push({a:s.a,op:s.op,b:s.b,x:tilstand[ia].v,y:tilstand[ib].v,res:r.res});
      tilstand=tilstand.filter(function(c){ return c.id!==s.a&&c.id!==s.b; }).map(function(c){ return {id:c.id,v:c.v,ny:false}; });
      tilstand.push({id:6+i,v:r.res,ny:true});
    }
    return {ok:true,kort:tilstand,trin:udfoert};
  }
  function idx(l,id){ for(var i=0;i<l.length;i++) if(l[i].id===id) return i; return -1; }
  function vurder(maal,tolerance,kortListe){
    var bedst=null;
    kortListe.forEach(function(c){ var d=Math.abs(c.v-maal); if(!bedst||d<bedst.afvigelse) bedst={v:c.v,id:c.id,afvigelse:d}; });
    if(!bedst) return {v:null,id:null,afvigelse:null,loest:false};
    bedst.loest=bedst.afvigelse<=tolerance; return bedst;
  }
  function regnestykke(t){ return t.x+' '+t.op+' '+t.y+' = '+t.res; }

  /* ===== Historik ===== */
  function nytForsoeg(opg,trin,tid){
    var b=byg(opg.kort,trin); if(!b.ok) return null;
    var v=vurder(opg.maal,opg.tolerance,b.kort);
    return {id:opg.dato+'|'+opg.niveau+'|'+(tid||Date.now()),dato:opg.dato,niveau:opg.niveau,kort:opg.kort.slice(),maal:opg.maal,tolerance:opg.tolerance,
      trin:trin.map(function(s){ return {a:s.a,op:s.op,b:s.b}; }),resultat:v.v,afvigelse:v.afvigelse,loest:v.loest};
  }
  function forsoegGyldigt(f){
    try{
      if(!f||typeof f.id!=='string'||!datoGyldig(f.dato)||!niveauAf(f.niveau)) return false;
      if(!Array.isArray(f.kort)||f.kort.length!==6||!f.kort.every(function(x){ return Number.isInteger(x)&&x>0&&x<=100; })) return false;
      if(!Number.isInteger(f.maal)||f.maal<=0||!Number.isInteger(f.tolerance)||f.tolerance<0) return false;
      if(!Array.isArray(f.trin)||f.trin.length>5) return false;
      var b=byg(f.kort,f.trin); if(!b.ok) return false;
      var v=vurder(f.maal,f.tolerance,b.kort);
      return v.v===f.resultat&&v.afvigelse===f.afvigelse&&v.loest===f.loest;
    }catch(e){ return false; }
  }
  function saetSammen(gamle,nye){
    var set={}, ud=[];
    gamle.forEach(function(f){ set[f.id]=1; ud.push(f); });
    var tilfoejet=0, afvist=0;
    nye.forEach(function(f){ if(!forsoegGyldigt(f)){ afvist++; return; } if(set[f.id]) return; set[f.id]=1; ud.push(f); tilfoejet++; });
    return {liste:ud,tilfoejet:tilfoejet,afvist:afvist};
  }
  function status(forsoeg,dato,niveau){
    var l=forsoeg.filter(function(f){ return f.dato===dato&&f.niveau===niveau; });
    if(!l.length) return {s:'ingen',antal:0,bedst:null};
    var bedst=Math.min.apply(null,l.map(function(f){ return f.afvigelse; }));
    return {s:l.some(function(f){ return f.loest; })?'loest':'proevet',antal:l.length,bedst:bedst};
  }
  function seneste(forsoeg,dato,niveau){
    var l=forsoeg.filter(function(f){ return f.dato===dato&&f.niveau===niveau; });
    if(!l.length) return null;
    var best=l.filter(function(f){ return f.loest; }); var kilde=best.length?best:l;
    return kilde.reduce(function(a,b){ return (b.afvigelse<a.afvigelse||(b.afvigelse===a.afvigelse&&b.id>a.id))?b:a; });
  }
  function dagStat(forsoeg,iDag){
    var dage={}; forsoeg.forEach(function(f){ if(f.loest) dage[f.dato]=1; });
    var antal=Object.keys(dage).length, d=iDag;
    if(!dage[d]) d=flytDato(d,-1);
    var raekke=0; while(dage[d]){ raekke++; d=flytDato(d,-1); }
    return {loesteDage:antal,raekke:raekke};
  }
  function tilTekst(forsoeg){ return 'SEA-DAGENSTAL-V1\n'+JSON.stringify({v:1,forsoeg:forsoeg}); }
  function fraTekst(t){
    try{
      t=String(t||'').trim(); var i=t.indexOf('{'); if(i<0) return null;
      var o=JSON.parse(t.slice(i)); return (o&&Array.isArray(o.forsoeg))?o.forsoeg:null;
    }catch(e){ return null; }
  }

  var API={NIVEAUER:NIVEAUER,STORE:STORE,OPS:OPS,hash:hash,mulberry32:mulberry32,idag:idag,datoGyldig:datoGyldig,flytDato:flytDato,niveauAf:niveauAf,
    udregn:udregn,lavOpgave:lavOpgave,byg:byg,vurder:vurder,regnestykke:regnestykke,nytForsoeg:nytForsoeg,forsoegGyldigt:forsoegGyldigt,saetSammen:saetSammen,
    status:status,seneste:seneste,dagStat:dagStat,tilTekst:tilTekst,fraTekst:fraTekst};
  if(typeof module!=='undefined'&&module.exports) module.exports=API; else root.DT=API;
})(typeof window!=='undefined'?window:this);
