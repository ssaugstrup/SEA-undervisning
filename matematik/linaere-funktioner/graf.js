function tegnGraf(g){
  /* Vinduet er 16 x 16 enheder med centrum (cx, cy). (cx, cy) = (0, 0) giver nulpunktet i midten. */
  var U=30,C=260,L=20,R=500, cx0=g.cx||0, cy0=g.cy||0;
  function px(x){ return C+(x-cx0)*U; }
  function py(y){ return C-(y-cy0)*U; }
  var OX=px(0), OY=py(0);   /* y-aksens og x-aksens placering i billedet */
  var s='<svg viewBox="0 0 520 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graf i et koordinatsystem">';
  s+='<defs><clipPath id="klip"><rect x="'+L+'" y="'+L+'" width="480" height="480"/></clipPath></defs>';
  s+='<rect x="'+L+'" y="'+L+'" width="480" height="480" fill="#fff" stroke="#c9d6d0"/>';
  for(var x=Math.ceil(cx0-8);x<=cx0+8;x++) s+='<line x1="'+px(x)+'" y1="'+L+'" x2="'+px(x)+'" y2="'+R+'" stroke="#dbe7e1" stroke-width="1"/>';
  for(var y=Math.ceil(cy0-8);y<=cy0+8;y++) s+='<line x1="'+L+'" y1="'+py(y)+'" x2="'+R+'" y2="'+py(y)+'" stroke="#dbe7e1" stroke-width="1"/>';
  s+='<line x1="'+L+'" y1="'+OY+'" x2="'+R+'" y2="'+OY+'" stroke="#1d272d" stroke-width="2"/>';
  s+='<line x1="'+OX+'" y1="'+L+'" x2="'+OX+'" y2="'+R+'" stroke="#1d272d" stroke-width="2"/>';
  s+='<polygon points="'+R+','+OY+' '+(R-9)+','+(OY-5)+' '+(R-9)+','+(OY+5)+'" fill="#1d272d"/>';
  s+='<polygon points="'+OX+','+L+' '+(OX-5)+','+(L+9)+' '+(OX+5)+','+(L+9)+'" fill="#1d272d"/>';
  for(var t=Math.ceil(cx0-7);t<=cx0+7;t++){
    if(t===0) continue;
    s+='<text x="'+px(t)+'" y="'+(OY+17)+'" font-size="13" text-anchor="middle" fill="#41525a">'+String(t).replace('-','−')+'</text>';
  }
  for(var u=Math.ceil(cy0-7);u<=cy0+7;u++){
    if(u===0) continue;
    s+='<text x="'+(OX-7)+'" y="'+(py(u)+4)+'" font-size="13" text-anchor="end" fill="#41525a">'+String(u).replace('-','−')+'</text>';
  }
  s+='<text x="'+(OX-7)+'" y="'+(OY+17)+'" font-size="13" text-anchor="end" fill="#41525a">0</text>';
  s+='<text x="'+(R-12)+'" y="'+(OY-9)+'" font-size="16" font-style="italic" fill="#1d272d">x</text>';
  s+='<text x="'+(OX+10)+'" y="'+(L+14)+'" font-size="16" font-style="italic" fill="#1d272d">y</text>';
  var y1=py(g.a*(cx0-8)+g.b), y2=py(g.a*(cx0+8)+g.b);
  s+='<g clip-path="url(#klip)"><line x1="'+L+'" y1="'+y1+'" x2="'+R+'" y2="'+y2+'" stroke="#34ae89" stroke-width="3.5" stroke-linecap="round"/></g>';
  if(g.stoette){
    var sx=(g.b+g.a>7)?-1:0, sy=g.a*sx+g.b, X0=px(sx), Y0=py(sy), X1=px(sx+1), Y2=py(sy+g.a);
    s+='<g fill="none" stroke="#d9480f" stroke-width="3" stroke-dasharray="7 5" stroke-linecap="round"><line x1="'+X0+'" y1="'+Y0+'" x2="'+X1+'" y2="'+Y0+'"/><line x1="'+X1+'" y1="'+Y0+'" x2="'+X1+'" y2="'+Y2+'"/></g>';
    s+='<text x="'+((X0+X1)/2)+'" y="'+(Y0+18)+'" font-size="14" font-weight="700" text-anchor="middle" fill="#d9480f">1</text>';
  }
  if(g.hjaelp){
    gitterpunkter(g.a,g.b,cx0,cy0).forEach(function(q){
      s+='<circle cx="'+px(q.x)+'" cy="'+py(q.y)+'" r="5" fill="#fff" stroke="#278a6c" stroke-width="2"/>';
    });
  }
  (g.punkter||[]).forEach(function(q){
    var cx=px(q.x), cy=py(q.y);
    s+='<circle cx="'+cx+'" cy="'+cy+'" r="6" fill="#d9480f" stroke="#fff" stroke-width="2"/>';
    /* Bogstavet placeres, hvor det hverken rører linjen, akserne eller aksetallene. Første ledige af fire pladser vælges. */
    var w=18, h=24, bedst=null;
    var tal=[]; for(var tx=Math.ceil(cx0-7);tx<=cx0+7;tx++){ if(tx!==0) tal.push([px(tx)-13,OY+4,26,19]); }
    for(var ty=Math.ceil(cy0-7);ty<=cy0+7;ty++){ if(ty!==0) tal.push([OX-34,py(ty)-9,28,18]); }
    tal.push([OX-34,OY+4,28,19]);
    function frit(bx,by){
      if(bx<L+2||bx+w>R-2||by<L+2||by+h>R-2) return false;
      var f=function(x,y){ return (y2-y1)/(R-L)*(x-L)+y1-y; };
      var v=[f(bx,by),f(bx+w,by),f(bx,by+h),f(bx+w,by+h)];
      if(Math.min.apply(null,v)<6&&Math.max.apply(null,v)>-6) return false;   /* for tæt på linjen */
      if(by<OY+3&&by+h>OY-3) return false;
      if(bx<OX+3&&bx+w>OX-3) return false;
      for(var i2=0;i2<tal.length;i2++){ var t=tal[i2]; if(bx<t[0]+t[2]&&bx+w>t[0]&&by<t[1]+t[3]&&by+h>t[1]) return false; }
      return true;
    }
    var retn=g.a<0?-1:1;
    for(var r2=9;r2<=40&&!bedst;r2+=4){
      var kand=[[1,retn],[-1,-retn],[1,-retn],[-1,retn]];
      for(var k=0;k<kand.length&&!bedst;k++){
        var sd=kand[k][0], lo=kand[k][1];
        var bx=sd>0?cx+r2-1:cx-r2+1-w, by=lo>0?cy+r2-1:cy-r2+1-h;
        if(frit(bx,by)) bedst=[bx,by];
      }
    }
    if(!bedst) bedst=[cx+8,cy+8];
    s+='<text x="'+(bedst[0]+1)+'" y="'+(bedst[1]+18)+'" font-size="18" font-weight="700" fill="#d9480f">'+q.navn+'</text>';
  });
  s+='</svg>';
  return s;
}
startApp();
