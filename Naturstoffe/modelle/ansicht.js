(() => {
  'use strict';
  const ns = 'http://www.w3.org/2000/svg';
  const papier = '#f3f6f1';
  const tinte = '#203b41';
  const helixFarbe = '#a34226';

  function element(tag, attribute, eltern, inhalt) {
    const knoten = document.createElementNS(ns, tag);
    for (const [name, wert] of Object.entries(attribute)) knoten.setAttribute(name, wert);
    if (inhalt !== undefined) knoten.textContent = inhalt;
    eltern.append(knoten);
    return knoten;
  }

  function linie(eltern, a, b, farbe, breite) {
    return element('line', {x1:a.x, y1:a.y, x2:b.x, y2:b.y, stroke:farbe,
      'stroke-width':breite, 'stroke-linecap':'round'}, eltern);
  }

  function schrift(eltern, p, inhalt, farbe, groesse) {
    return element('text', {x:p.x, y:p.y + groesse * .34, fill:farbe,
      'text-anchor':'middle', 'font-family':'Arial, sans-serif', 'font-weight':700,
      'font-size':groesse}, eltern, inhalt);
  }

  function projizieren(punkte, winkel, skala) {
    const [y, x] = winkel.map(wert => wert * Math.PI / 180);
    const cy = Math.cos(y), sy = Math.sin(y), cx = Math.cos(x), sx = Math.sin(x);
    return punkte.map(([a,b,c]) => {
      const z = -sy*a + cy*c;
      return {x:210 + skala*(cy*a + sy*c), y:141 - skala*(cx*b - sx*z), z:sx*b + cx*z};
    });
  }

  // Die Keilbreite wächst zum Bindungspartner. Der Tiefenanteil bestimmt die Keilart.
  function bindung(svg, mitte, ende) {
    const dx = ende.x-mitte.x, dy = ende.y-mitte.y, laenge = Math.hypot(dx,dy);
    if (laenge < .1) return;
    if (Math.abs(ende.z) < .22 * ende.abstand) {
      linie(svg, mitte, ende, tinte, 3);
      return;
    }
    const nx = -dy/laenge*9, ny = dx/laenge*9;
    if (ende.z > 0) {
      element('polygon', {points:[mitte.x+','+mitte.y, (ende.x+nx)+','+(ende.y+ny),
        (ende.x-nx)+','+(ende.y-ny)].join(' '),fill:tinte}, svg);
      return;
    }
    for (let i=1; i<=12; i++) {
      const t=i/12, x=mitte.x+dx*t, y=mitte.y+dy*t;
      linie(svg, {x:x-nx*t,y:y-ny*t}, {x:x+nx*t,y:y+ny*t}, tinte, 2.4);
    }
  }

  function gruppen(svg, p, daten, abstaende) {
    for (let i=1; i<p.length; i++) {
      bindung(svg,p[0],{...p[i],abstand:abstaende[i]});
    }
    const chips = [
      ['#243f43','#fff',28], ['#d3eaf3','#174b63',33], ['#f5dcd0','#74371f',42],
      ['#dce8df','#294b3c',34], ['#fffefa',tinte,19]
    ];
    const reihenfolge = p.map((punkt,i) => ({...punkt,i})).sort((a,b) => a.z-b.z);
    for (const punkt of reihenfolge) {
      const [fuellung,farbe,halb] = chips[punkt.i];
      element('rect', {x:punkt.x-halb,y:punkt.y-18,width:2*halb,height:36,rx:16,
        fill:fuellung,stroke:tinte,'stroke-width':1.5},svg);
      schrift(svg,punkt,daten.labels[punkt.i],farbe,21);
    }
  }

  function spur(svg, p, daten) {
    const [von,bis] = daten.helix;
    const teile = [];
    // Halbe Segmente und Punkte gemeinsam von hinten nach vorn zeichnen.
    for (let i=0; i<p.length-1; i++) {
      const a=p[i], b=p[i+1], helix=i+1>=von && i+2<=bis;
      const mitte={x:(a.x+b.x)/2,y:(a.y+b.y)/2,z:(a.z+b.z)/2};
      for (const [u,v] of [[a,mitte],[mitte,b]]) {
        teile.push({u,v,z:(u.z+v.z)/2,helix});
      }
    }
    for (let i=von-1; i<bis; i++) teile.push({punkt:p[i],z:p[i].z+.3});
    teile.sort((a,b) => a.z-b.z);
    for (const teil of teile) {
      if (teil.punkt) {
        element('circle',{cx:teil.punkt.x,cy:teil.punkt.y,r:3.1,fill:papier,stroke:helixFarbe,'stroke-width':1.6},svg);
      } else {
        linie(svg,teil.u,teil.v,teil.helix ? helixFarbe : '#486a72',teil.helix ? 6.8 : 2.8);
      }
    }

    // Zwei Randspalten halten Beschriftungen auch beim Drehen auseinander.
    const marker = [
      {p:p[0], text:'N · 1'}, {p:p[von-1],text:daten.helixNamen?.[0] ?? String(von),helix:true},
      {p:p[bis-1],text:daten.helixNamen?.[1] ?? String(bis),helix:true}, {p:p[p.length-1],text:'C · '+p.length}
    ].sort((a,b) => a.p.x-b.p.x);
    for (const [seite,liste] of [marker.slice(0,2),marker.slice(2)].entries()) {
      liste.sort((a,b) => a.p.y-b.p.y);
      let letztesY=0;
      liste.forEach((m,index) => {
        const y=Math.min(index ? 251 : 211,Math.max(31,m.p.y,letztesY+36));
        letztesY=y;
        const x=seite ? 378 : 42;
        const farbe=m.helix ? helixFarbe : tinte;
        linie(svg,m.p,{x:seite ? x-32 : x+32,y},farbe,1);
        element('circle',{cx:m.p.x,cy:m.p.y,r:3.6,fill:papier,stroke:farbe,'stroke-width':1.8},svg);
        element('rect',{x:x-32,y:y-13,width:64,height:26,rx:7,fill:papier,stroke:farbe,'stroke-width':1},svg);
        schrift(svg,{x,y},m.text,farbe,15);
      });
    }
  }

  window.NaturstoffAnsicht = function(buehne, daten, name) {
    if (!daten || !Array.isArray(daten.points) || !daten.points.length ||
        !daten.points.every(p => p.length===3 && p.every(Number.isFinite))) throw Error('Koordinatendaten fehlen.');
    const istGruppe = daten.kind === 'gruppen';
    if (istGruppe ? daten.points.length!==5 || daten.labels?.length!==5 :
        daten.kind!=='spur' || !(daten.helix?.[0]>=1 && daten.helix[1]<=daten.points.length && daten.helix[0]<daten.helix[1])) {
      throw Error('Unvollständige Modellbeschreibung.');
    }
    const mitte = istGruppe ? daten.points[0] : [0,1,2].map(achse => {
      const werte=daten.points.map(p => p[achse]);
      return (Math.min(...werte)+Math.max(...werte))/2;
    });
    const punkte=daten.points.map(p => p.map((wert,i) => wert-mitte[i]));
    const abstaende=punkte.map(p => Math.hypot(...p));
    const skala=(istGruppe ? 110 : 122)/Math.max(...abstaende);
    let winkel=daten.view.slice(), zoom=1;
    const svg=element('svg',{viewBox:'0 0 420 282',width:420,height:282,tabindex:0,role:'group',
      'aria-label':name+' drehen. Pfeiltasten ändern die Blickrichtung. Pos1 zeigt die Ausgangsansicht.'},buehne);
    function zeichnen() {
      svg.replaceChildren();
      const p=projizieren(punkte,winkel,skala*zoom);
      if (istGruppe) gruppen(svg,p,daten,abstaende);
      else spur(svg,p,daten);
    }
    const schritte={links:[-20,0],rechts:[20,0],oben:[0,-20],unten:[0,20]};
    function bewegen(richtung) {
      if (richtung==='start') { winkel=daten.view.slice(); zoom=1; }
      else if (richtung==='mehr' || richtung==='weniger') zoom=Math.max(.55,Math.min(2.2,zoom*(richtung==='mehr'?1.2:1/1.2)));
      else winkel=winkel.map((w,i) => (w+schritte[richtung][i])%360);
      zeichnen();
    }
    svg.addEventListener('keydown', event => {
      const richtung={ArrowLeft:'links',ArrowRight:'rechts',ArrowUp:'oben',ArrowDown:'unten',Home:'start'}[event.key];
      if (!richtung) return;
      event.preventDefault();
      bewegen(richtung);
    });
    let ziehen=null;
    svg.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button!==0) return;
      ziehen={id:event.pointerId,x:event.clientX,y:event.clientY};
      if (svg.hasPointerCapture && !svg.hasPointerCapture(event.pointerId)) {
        try { svg.setPointerCapture(event.pointerId); } catch { /* Der Zeiger kann bereits beendet sein. */ }
      }
    });
    svg.addEventListener('pointermove', event => {
      if (ziehen?.id!==event.pointerId) return;
      const dx=event.clientX-ziehen.x, dy=event.clientY-ziehen.y;
      winkel[0]=(winkel[0]+dx*.65)%360;
      if (event.pointerType!=='touch') winkel[1]=(winkel[1]+dy*.65)%360;
      ziehen.x=event.clientX; ziehen.y=event.clientY;
      zeichnen();
    });
    for (const typ of ['pointerup','pointercancel','lostpointercapture']) {
      svg.addEventListener(typ,event => { if (ziehen?.id===event.pointerId) ziehen=null; });
    }
    zeichnen();
    return {bewegen};
  };
})();
