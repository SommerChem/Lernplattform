/* Adapter für die lokal ausgelieferte 3Dmol-Distribution. */
(() => {
  'use strict';
  // 3Dmol registriert beim Erzeugen globale Listener. Freie Zeichenflächen werden wiederverwendet.
  const frei = [];
  const elementfarben = {C:0x545b63, H:0xf5f7f7, N:0x3460c2, O:0xd54144, S:0xe1b52a};
  const strukturfarben = {alpha:0xbe4e38, beta:0xd3a032, '310':0x8760a6, coil:0x668b91};
  const auswahl = 0x109983, hintergrund = 0xb3bbbe;

  function atomdaten(daten) {
    const atome = daten.atoms.map(([atom,elem,x,y,z,resi,resn],index) => {
      const abschnitt = daten.secondary?.find(([,von,bis]) => resi >= von && resi <= bis);
      const typ = abschnitt?.[0] ?? 'coil';
      return {index,atom,elem,x,y,z,resi,resn,chain:resi ? 'A' : '',hetflag:!resi,
        ssbegin:abschnitt?.[1]===resi && !!resi,ssend:abschnitt?.[2]===resi && !!resi,
        ss:typ === 'beta' ? 's' : typ === 'coil' ? 'c' : 'h', properties:{struktur:typ},
        bonds:[],bondOrder:[]};
    });
    for (const [a,b,ordnung=1] of daten.bonds) {
      atome[a].bonds.push(b); atome[b].bonds.push(a);
      atome[a].bondOrder.push(ordnung); atome[b].bondOrder.push(ordnung);
    }
    return atome;
  }

  window.NaturstoffWebGL = function(canvas,daten,beiFehler) {
    const paket = window.$3Dmol;
    if (!paket) throw Error('Bibliothek fehlt');
    const platz = frei.pop() ?? {div:document.createElement('div')};
    platz.div.className = 'modell-webgl';
    canvas.before(platz.div);
    const gruppen = new Map();
    daten.groups.forEach((g,i) => g.atoms.forEach(atom => gruppen.set(atom,i)));
    let viewer, modell, aktiv=true, verloren=false;
    try {
      // Einzelne Zeichenfläche erzwingt den Canvas-WebGL-Pfad, auch auf Safari ohne Offscreen-WebGL2.
      viewer = platz.viewer ??= paket.createViewer(platz.div,{backgroundColor:'#f3f6f1',
        rows:1,cols:1,row:0,col:0,nomouse:true,orthographic:true,defaultcolors:elementfarben});
      viewer.resize();
      viewer.setProjection('orthographic');
      modell = viewer.addModel();
      modell.addAtoms(atomdaten(daten));
      modell.setClickable({},true,()=>{});
      viewer.zoomTo();
    } catch (e) {
      platz.div.remove();
      throw e;
    }
    const start = viewer.getView(), abstand = viewer.getPerceivedDistance();
    const kameraZ = start[3]+abstand;
    let letzterStil='', oberflaeche=null, letzterModus='';
    function draw(s) {
      const neuerStil = [s.mode,s.group,s.hydrogen,s.labels].join('/');
      if (letzterStil !== neuerStil) {
        const nummer = s.group;
        const gewaehlt = atom => nummer >= 0 && gruppen.get(atom.index) === nummer;
        const atomfarbe = atom => nummer < 0 ? elementfarben[atom.elem] : gewaehlt(atom) ? auswahl : hintergrund;
        const bandfarbe = atom => gewaehlt(atom) ? auswahl : strukturfarben[atom.properties.struktur];
        const kugelstab = {stick:{radius:.13,colorfunc:atomfarbe},sphere:{scale:.25,colorfunc:atomfarbe}};
        modell.setStyle({},{});
        viewer.removeAllLabels();
        if (s.mode !== 'surface' && oberflaeche !== null) {
          viewer.removeSurface(oberflaeche); oberflaeche=null;
        }
        if (s.mode === 'surface') {
          if (oberflaeche === null) {
            // Der kleine Referenzdatensatz lässt sich auch im lokalen Dateiaufruf ohne Worker berechnen.
            paket.setSyncSurface(true);
            const auftrag=viewer.addSurface(paket.SurfaceType.SAS,{colorfunc:atomfarbe},{});
            oberflaeche=auftrag.surfid;
            auftrag.then(()=>{if(aktiv && oberflaeche===auftrag.surfid){letzterStil=''; draw(s);}}).catch(()=>{if(aktiv && oberflaeche===auftrag.surfid)beiFehler();});
          } else viewer.setSurfaceMaterialStyle(oberflaeche,{colorfunc:atomfarbe});
        } else if (s.mode==='ribbon' || s.mode==='trace') {
          modell.setStyle({},{cartoon:{style:s.mode==='trace'?'trace':'rectangle',arrows:true,colorfunc:bandfarbe}});
          if (nummer >= 0) viewer.addStyle({index:daten.groups[nummer].atoms},kugelstab);
        } else {
          modell.setStyle({},s.mode==='ball' ? kugelstab : {sphere:{scale:1,colorfunc:atomfarbe}});
          if (!s.hydrogen) modell.setStyle({elem:'H'},{});
        }
        if (s.labels) {
          const label = (index,titel) => viewer.addLabel(titel,{position:modell.selectedAtoms({index})[0],
            screenOffset:{x:10,y:-12},fontSize:14,fontColor:'#203b41',backgroundColor:'#f3f6f1',backgroundOpacity:.9,
            borderColor:'#63777b',borderThickness:1,showBackground:true,inFront:true},undefined,true);
          if (nummer >= 0) label(daten.backbone?.[nummer][0] ?? daten.groups[nummer].atoms[0],daten.groups[nummer].label);
          else if (daten.backbone) {
            label(daten.backbone[0][0],'N · 1');
            label(daten.backbone.at(-1)[0],'C · '+daten.backbone.length);
          } else if (daten.label) label(daten.labelAtom,daten.label);
        }
        viewer.render();
        letzterStil=neuerStil;
      }
      const [y,x]=s.angles.map(a=>a*Math.PI/360);
      // qx · qy liefert dieselbe Reihenfolge wie die lokale orthografische Projektion.
      viewer.setView([...start.slice(0,3),kameraZ-abstand/s.zoom,
        Math.sin(x)*Math.cos(y),Math.cos(x)*Math.sin(y),Math.sin(x)*Math.sin(y),Math.cos(x)*Math.cos(y)]);
      letzterModus=s.mode;
    }
    function pick(x,y) {
      if(letzterModus==='surface') return null;
      const treffer=viewer.targetedObjects(2*x/canvas.width-1,1-2*y/canvas.height,{}).at(0);
      return gruppen.get(treffer?.clickable?.index) ?? -1;
    }
    const verlust = e => {e.preventDefault(); verloren=true; beiFehler();};
    platz.div.addEventListener('webglcontextlost',verlust,true);
    return {draw,pick,cleanup() {
      aktiv=false;
      platz.div.removeEventListener('webglcontextlost',verlust,true);
      try {viewer.clear();} finally {platz.div.remove();}
      if(!verloren)frei.push(platz);
    }};
  };
})();
