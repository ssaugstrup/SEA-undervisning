function tegnGraf(g){
  var U=30,O=260,n=8,L=20,R=500;
  var s='<svg viewBox="0 0 520 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graf i et koordinatsystem">';
  s+='<defs><clipPath id="klip"><rect x="'+L+'" y="'+L+'" width="480" height="480"/></clipPath></defs>';
  s+='<rect x="'+L+'" y="'+L+'" width="480" height="480" fill="#fff" stroke="#c9d6d0"/>';
  for(var i=-n;i<=n;i++){
    var p=O+i*U;
    s+='<line x1="'+p+'" y1="'+L+'" x2="'+p+'" y2="'+R+'" stroke="#dbe7e1" stroke-width="1"/>';
    s+='<line x1="'+L+'" y1="'+p+'" x2="'+R+'" y2="'+p+'" stroke="#dbe7e1" stroke-width="1"/>';
  }
  s+='<line x1="'+L+'" y1="'+O+'" x2="'+R+'" y2="'+O+'" stroke="#1d272d" stroke-width="2"/>';
  s+='<line x1="'+O+'" y1="'+L+'" x2="'+O+'" y2="'+R+'" stroke="#1d272d" stroke-width="2"/>';
  s+='<polygon points="'+R+','+O+' '+(R-9)+','+(O-5)+' '+(R-9)+','+(O+5)+'" fill="#1d272d"/>';
  s+='<polygon points="'+O+','+L+' '+(O-5)+','+(L+9)+' '+(O+5)+','+(L+9)+'" fill="#1d272d"/>';
  for(var t=-7;t<=7;t++){
    if(t===0) continue;
    var lab=String(t).replace('-','−');
    s+='<text x="'+(O+t*U)+'" y="'+(O+17)+'" font-size="12" text-anchor="middle" fill="#41525a">'+lab+'</text>';
    s+='<text x="'+(O-7)+'" y="'+(O-t*U+4)+'" font-size="12" text-anchor="end" fill="#41525a">'+lab+'</text>';
  }
  s+='<text x="'+(O-7)+'" y="'+(O+17)+'" font-size="12" text-anchor="end" fill="#41525a">0</text>';
  s+='<text x="'+(R-12)+'" y="'+(O-9)+'" font-size="16" font-style="italic" fill="#1d272d">x</text>';
  s+='<text x="'+(O+10)+'" y="'+(L+14)+'" font-size="16" font-style="italic" fill="#1d272d">y</text>';
  var y1=O-(g.a*-8+g.b)*U, y2=O-(g.a*8+g.b)*U;
  s+='<g clip-path="url(#klip)"><line x1="'+L+'" y1="'+y1+'" x2="'+R+'" y2="'+y2+'" stroke="#34ae89" stroke-width="3.5" stroke-linecap="round"/></g>';
  if(g.hjaelp){
    gitterpunkter(g.a,g.b).forEach(function(q){
      if(Math.abs(q.x)>7||Math.abs(q.y)>7) return;
      s+='<circle cx="'+(O+q.x*U)+'" cy="'+(O-q.y*U)+'" r="5" fill="#fff" stroke="#278a6c" stroke-width="2"/>';
    });
  }
  (g.punkter||[]).forEach(function(q){
    var cx=O+q.x*U, cy=O-q.y*U;
    s+='<circle cx="'+cx+'" cy="'+cy+'" r="6" fill="#d9480f" stroke="#fff" stroke-width="2"/>';
    s+='<text x="'+(cx+10)+'" y="'+(cy-9)+'" font-size="18" font-weight="700" fill="#d9480f">'+q.navn+'</text>';
  });
  s+='</svg>';
  return s;
}
startApp();
