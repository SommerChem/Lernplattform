'use strict';

// Regelmäßiges Bindungstetraeder. x nach rechts, y nach oben, z zur betrachtenden Person.
// Die vier Plätze entsprechen N, Carboxy-C, Seitenkette und α-H in der L-Referenz.
const stereoGeometrie = (() => {
  const r = Math.SQRT2;
  const plaetze = [[-r, 0, 1], [0, r, -1], [0, -r, -1], [r, 0, 1]];
  const alanin = ['NH₂', 'COOH', 'CH₃', 'H'];
  function drehen([x,y,z], gier = 0, nick = 0, rolle = 0) {
    const [a,b,c] = [gier,nick,rolle].map(w => w*Math.PI/180);
    const u = x*Math.cos(a) + z*Math.sin(a), t = z*Math.cos(a) - x*Math.sin(a);
    const v = y*Math.cos(b) - t*Math.sin(b);
    return [u*Math.cos(c)-v*Math.sin(c), u*Math.sin(c)+v*Math.cos(c), y*Math.sin(b)+t*Math.cos(b)];
  }
  function struktur(punkte, namen, titel, kreuz = false, projektion = 0) {
    const mitte = [134,100];
    const gruppen = punkte.map(([x,y,z],i) => ({
      x:mitte[0]+x*50, y:mitte[1]-y*50, z, name:namen[i]
    })).sort((a,b) => a.z-b.z);
    const linien = gruppen.map(({x,y,z}) => {
      const dx=x-mitte[0], dy=y-mitte[1], laenge=Math.hypot(dx,dy)||1;
      const ex=mitte[0]+dx*.79, ey=mitte[1]+dy*.79;
      const breite=5*(1-projektion), nx=-dy/laenge*breite, ny=dx/laenge*breite;
      const achse=projektion > 0 ? '<path d="M134 100 L'+ex+' '+ey+'" class="strich" opacity="'+projektion+'"/>' : '';
      if (kreuz || projektion === 1 || Math.abs(z)<.08) return '<path d="M134 100 L'+ex+' '+ey+'" class="strich"/>';
      if (z>0) return achse+'<polygon points="134,100 '+(ex+nx)+','+(ey+ny)+' '+(ex-nx)+','+(ey-ny)+'"/>';
      return achse+Array.from({length:8},(_,i) => {
        const t=(i+1)/8, u=134+(ex-134)*t, v=100+(ey-100)*t;
        return '<path d="M'+(u-nx*t)+' '+(v-ny*t)+' l'+(2*nx*t)+' '+(2*ny*t)+'" class="strich"/>';
      }).join('');
    }).join('');
    const texte = gruppen.map(({x,y,name}) => {
      const label = name==='NH₂' && x<130 ? 'H₂N' : name==='COOH' && x<90 ? 'HOOC' : name;
      // Mehr Abstand zwischen waagerechtem Keil und längerer Gruppenangabe.
      if (Math.abs(y-100)<5 && Math.abs(x-134)>58 && label.length>2)
        x += Math.sign(x-134) * (label.includes('/') ? 19 : 10);
      return '<text x="'+x+'" y="'+(y+5)+'">'+label+'</text>';
    }).join('');
    return '<svg class="stereo-zeichnung" viewBox="0 0 268 200" role="img" aria-label="'+titel+'"><title>'+titel+'</title>'+linien+texte+'</svg>';
  }
  // Orthonormale, rechtshändige Basen aus den ersten beiden Bindungsrichtungen.
  // Dadurch wird auf alle Gruppen dieselbe starre Drehung angewandt.
  function ausrichten(punkte) {
    const dot = (a,b) => a.reduce((s,x,i)=>s+x*b[i],0);
    const norm = a => a.map(x=>x/Math.hypot(...a));
    function rahmen([n,c]) {
      const u=norm(n), anteil=dot(c,u), v=norm(c.map((x,i)=>x-anteil*u[i]));
      return [u,v,[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]];
    }
    const von=rahmen(punkte), nach=rahmen(plaetze);
    return punkte.map(p=>{
      const koordinaten=von.map(achse=>dot(p,achse));
      return [0,1,2].map(i=>koordinaten.reduce((summe,k,j)=>summe+k*nach[j][i],0));
    });
  }
  return {plaetze,alanin,drehen,struktur,ausrichten};
})();

