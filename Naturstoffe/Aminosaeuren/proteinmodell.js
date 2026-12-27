// A10 · Geometrie, Projektion und Tiefenpuffer aus ../modelle/raumgrafik.js (6.1b.1).
// Getrennte Bänder je Kette, keine Interpolation über Kettenenden.
(() => {
  'use strict';
  const rgb={C:[160,176,194],N:[72,147,255],O:[255,89,89],S:[249,211,69]};
  const colors={other:[74,100,122],A:[47,209,183],B:[255,152,71],C:[189,141,255],D:[91,161,255],
    alpha:[255,127,111],beta:[255,205,84],'310':[195,142,255],coil:[142,173,194],
    rest:[247,251,255],pin:[93,245,206],heme:[118,64,78],iron:[255,205,75]};
  const sub = (a,b) => a.map((v,i) => v-b[i]);
  const dot = (a,b) => a.reduce((s,v,i) => s+v*b[i],0);
  const unit = a => a.map(v => v/(Math.hypot(...a)||1));
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const mix = (a,b,t) => a.map((v,i) => v+(b[i]-v)*t);

  // Die Bänder folgen einer geglätteten CA-Kurve. Die Carbonylrichtung legt die Breitenachse fest.
  function ribbonMesh(model, points) {
    const back=model.backbone, sections=model.secondary;
    const at=i=>points[back[Math.max(0,Math.min(back.length-1,i))][0]];
    const axes=[];
    for (let i=0;i<back.length;i++) {
      const tangent=unit(sub(at(i+1),at(i-1)));
      const carbonyl=sub(points[back[i][2]],points[back[i][1]]);
      let axis=unit(carbonyl.map((v,k)=>v-tangent[k]*dot(carbonyl,tangent)));
      if (i && dot(axis,axes[i-1])<0) axis=axis.map(v=>-v);
      axes.push(axis);
    }
    const rings=[];
    for(let n=0;n<=(back.length-1)*5;n++){
      const i=Math.min(Math.floor(n/5),back.length-2),t=n/5-i;
      const p=[at(i-1),at(i),at(i+1),at(i+2)];
      const center=p[1].map((v,k)=>.5*(2*v+(-p[0][k]+p[2][k])*t+
        (2*p[0][k]-5*v+4*p[2][k]-p[3][k])*t*t+(-p[0][k]+3*v-3*p[2][k]+p[3][k])*t*t*t));
      const pos=1+n/5;
      const sec=sections.find(([,a,b])=>pos>=a-.45 && pos<=b+.45);
      const kind=sec?.[0]??'coil';
      let width=kind==='coil'?.25:kind==='310'?.82:1.25;
      if(kind==='beta' && pos>sec[2]-.9) width=.2+1.85*(sec[2]+.45-pos)/1.35;
      const axis=unit(mix(axes[i],axes[i+1],t));
      rings.push({left:center.map((v,k)=>v-axis[k]*width),right:center.map((v,k)=>v+axis[k]*width),
        kind,atom:back[Math.round(n/5)][0]});
    }
    return rings;
  }


  const points=a=>a.slice(2,5);
  const title=a=>a[6][0]+a[6].slice(1).toLowerCase()+' '+a[5];
  const mesh=new WeakMap();
  function draw(canvas,chains,state,pair) {
    const ctx=canvas.getContext('2d',{alpha:false});
    if(!ctx)throw Error('2D');
    const W=canvas.width,H=canvas.height,pixels=ctx.createImageData(W,H);
    const depth=new Float32Array(W*H);
    const chain=chains[state.chain], detail=state.mode==='detail';
    const visible=state.level===4&&state.hb?Object.entries(chains):[[state.chain,chain]];
    const selected=a=>pair&&pair.some(b=>a[5]===b[5]);
    const cloud=detail?chain.atoms.filter(selected).map(points):visible.flatMap(([,c])=>c.backbone.map(([i])=>points(c.atoms[i])));
    const center=[0,1,2].map(k=>{
      const axis=cloud.map(p=>p[k]);return (Math.min(...axis)+Math.max(...axis))/2;
    });
    const extent=Math.max(...cloud.map(p=>Math.hypot(...sub(p,center))))+(detail?.7:1.4);
    function paint(x,y,z,color,light,atom){
      const offset=y*W+x;
      if(z<=depth[offset])return;
      depth[offset]=z;
      const j=offset*4, buf=pixels.data;
      buf[j]=color[0]*light;buf[j+1]=color[1]*light;buf[j+2]=color[2]*light;
    }
    function sphere(p,r,color,atom){
      const [cx,cy,cz]=p;
      for(let y=Math.max(0,Math.ceil(cy-r));y<=Math.min(H-1,cy+r);y++){
        const dy=y-cy, span=Math.sqrt(Math.max(0,r*r-dy*dy));
        for(let x=Math.max(0,Math.ceil(cx-span));x<=Math.min(W-1,cx+span);x++){
          const dx=x-cx, dz=Math.sqrt(Math.max(0,r*r-dx*dx-dy*dy));
          paint(x,y,cz+dz,color,.63+.44*(-.30*dx-.45*dy+.84*dz)/r,atom);
        }
      }
    }
    function tube(a,b,r,color,atom){
      const dx=b[0]-a[0],dy=b[1]-a[1],len2=dx*dx+dy*dy;
      for(let y=Math.max(0,Math.floor(Math.min(a[1],b[1])-r));y<=Math.min(H-1,Math.max(a[1],b[1])+r);y++){
        for(let x=Math.max(0,Math.floor(Math.min(a[0],b[0])-r));x<=Math.min(W-1,Math.max(a[0],b[0])+r);x++){
          const t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(len2||1)));
          const sx=x-a[0]-t*dx,sy=y-a[1]-t*dy,zz=r*r-sx*sx-sy*sy;
          if(zz<0)continue;
          const dz=Math.sqrt(zz);
          paint(x,y,a[2]+t*(b[2]-a[2])+dz,color,.68+.35*(-.3*sx-.45*sy+.84*dz)/r,atom);
        }
      }
    }
    function triangle(a,b,c,color,atom){
      const normal=cross(sub(b,a),sub(c,a)),area=normal[2];
      if(Math.abs(area)<.001)return;
      const light=.62+.46*Math.abs(dot(unit(normal),[-.3,-.45,.84]));
      for(let y=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1])));y<=Math.min(H-1,Math.max(a[1],b[1],c[1]));y++){
        for(let x=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0])));x<=Math.min(W-1,Math.max(a[0],b[0],c[0]));x++){
          const u=((x-a[0])*(c[1]-a[1])-(y-a[1])*(c[0]-a[0]))/area;
          const v=((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]))/area;
          if(u>=0 && v>=0 && u+v<=1)paint(x,y,a[2]+u*(b[2]-a[2])+v*(c[2]-a[2]),color,light,atom);
        }
      }
    }
      const [yaw,pitch]=state.angles.map(a=>a*Math.PI/180);
      const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch);
      const scale=H*.49/extent*state.zoom;
      const project=p=>{
        const [x,y,z]=sub(p,center);
        const d=-sy*x+cy*z;
        return [W/2+(cy*x+sy*z)*scale,H/2-(cx*y-sx*d)*scale,(sx*y+cx*d)*scale];
      };
    depth.fill(-Infinity);
    new Uint32Array(pixels.data.buffer).fill(0xff332510);
    const group=state.level===4&&state.hb;
    const hue=(id,kind,n)=>{
      if(group)return colors[id];
      if(state.level===1)return colors.coil;
      if(state.level===2&&!state.hb&&!state.ranges.some(([a,b])=>n>=a&&n<=b))return [74,100,122];
      return colors[kind];
    };
    for(const [id,c] of visible){
      const ps=c.atoms.map(a=>project(points(a)));
      if(detail){
        c.bonds.forEach(([i,j])=>{
          if(!selected(c.atoms[i])||!selected(c.atoms[j]))return;
          const mid=mix(ps[i],ps[j],.5);
          for(const k of [i,j])tube(ps[k],mid,.11*scale,rgb[c.atoms[k][1]]);
        });
        c.atoms.forEach((a,i)=>{if(selected(a))sphere(ps[i],scale*(pair.includes(a)?.48:.32),rgb[a[1]])});
        const [a,b]=pair.map(x=>project(points(x)));
        for(let i=2;i<9;i+=2)tube(mix(a,b,i/10),mix(a,b,(i+1)/10),.063*scale,colors.rest);
        continue;
      }
      if(state.mode==='trace'){
        c.backbone.forEach(([i],j)=>{
          const sec=c.secondary.find(([,a,b])=>j+1>=a&&j+1<=b);
          if(j)tube(ps[c.backbone[j-1][0]],ps[i],scale*.34,hue(id,sec?.[0]||'coil',j+1));
        });
      }else{
        if(!mesh.has(c))mesh.set(c,ribbonMesh(c,c.atoms.map(points)));
        let prev;
        for(const ring of mesh.get(c)){
          const l=project(ring.left),r=project(ring.right);
          if(prev){
            const fill=hue(id,ring.kind,c.atoms[ring.atom][5]);
            if(ring.kind==='coil') tube(mix(prev.l,prev.r,.5),mix(l,r,.5),scale*.29,fill);
            else {triangle(prev.l,prev.r,l,fill);triangle(prev.r,r,l,fill);}
          }
          prev={l,r};
        }
      }
      if(state.heme&&c.heme){
        for(const [i,j] of c.heme)tube(ps[i],ps[j],scale*.29,colors.heme);
        sphere(ps[c.atoms.findIndex(a=>a[0]==='FE')],scale*.92,colors.iron);
      }
      if(state.level===1){
        sphere(ps[c.backbone[0][0]],scale*.92,colors.pin);
        sphere(ps[c.backbone.at(-1)[0]],scale*.92,colors.beta);
      }
      if(id===state.chain&&state.mark&&state.level!==1){
        const i=c.backbone[state.rest-1][0];
        sphere(ps[i],scale*1.12,colors.rest);
      }
    }
    ctx.putImageData(pixels,0,0);
    // Ein Ring zeigt auch die projizierte Position eines verdeckten Rests.
    if(!detail&&!state.hb&&state.level===2&&state.ranges.length===2){
      // Enden der beiden Stränge mit ihren echten Restnummern kennzeichnen.
      const tags=[];
      ctx.font='bold 39px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
      for(const [a,b] of state.ranges){
        for(const [n,j] of [[a,b],[b,a]]){
          const end=project(points(chain.atoms[chain.backbone[n-1][0]]));
          const other=project(points(chain.atoms[chain.backbone[j-1][0]]));
          const arrow=unit([end[0]-other[0],end[1]-other[1]]);
          if(end[0]<0||end[0]>W||end[1]<0||end[1]>H)continue;
          let x,y;
          const angle=Math.atan2(arrow[1],arrow[0]);
          for(const d of [0,.5,-.5,1,-1,1.5,-1.5,2,-2,2.5,-2.5,3]){
            x=Math.max(36,Math.min(W-36,end[0]+95*Math.cos(angle+d)));
            y=Math.max(36,Math.min(H-36,end[1]+95*Math.sin(angle+d)));
            if(tags.every(([u,v])=>Math.hypot(u-x,v-y)>72)&&Math.hypot(x-end[0],y-end[1])>48)break;
          }
          tags.push([x,y]);
          ctx.strokeStyle='#ffdc70';ctx.lineWidth=3;
          ctx.beginPath();ctx.moveTo(end[0],end[1]);ctx.lineTo(x,y);ctx.stroke();
          ctx.fillStyle='#ffdc70';ctx.beginPath();ctx.arc(x,y,33,0,Math.PI*2);ctx.fill();
          ctx.fillStyle='#102533';ctx.fillText(String(n),x,y);
        }
      }
    }
    if(!detail&&state.mark){
      const [x,y]=project(points(chain.atoms[chain.backbone[state.rest-1][0]]));
      for(const [color,width] of [['#102533',8],['white',4]]){
        ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.arc(x,y,Math.max(14,scale*1.45),0,2*Math.PI);ctx.stroke();
      }
    }
  }

  const lessons=[
    ['Welcher Befund beschreibt die Primärstruktur?',['Die Windung einer Helix','Die Reihenfolge der Reste','Die Lage zweier Ketten'],1,'Lies die Sequenz vom N-Ende zum C-Ende.'],
    ['Welches N von Lys 27 kann mit dem Carbonyl-O von Ile 23 eine Wasserstoffbrücke in der Helix bilden?',['Amid-N von Lys 27','Seitenketten-N von Lys 27','Amid-N von Ile 23'],0,'Das Carbonyl-O von 23 trifft auf die Rückgratgruppe von 27.'],
    ['Wie laufen die Stränge 1–7 und 10–17?',['Parallel','Antiparallel','Als zwei Ketten'],1,'Mit steigender Restnummer geht es auf dem Nachbarstrang in die Gegenrichtung.'],
    ['Was verbindet die Abschnitte 1–7 und 64–72 im Blatt?',['Eine neue Peptidbindung','Eine S–S-Brücke','Wechselwirkungen am Rückgrat'],2,'Parallel verlaufende Stränge können über Wasserstoffbrücken zusammenhalten.'],
    ['Welche Deutung passt zu Asp 52 und Lys 27 bei –COO⁻ und –NH₃⁺?',['Kovalente Brücke','Ionische Wechselwirkung','Zwei Untereinheiten'],1,'Gegensätzliche Ladungen können sich innerhalb einer Kette anziehen.'],
    ['Welche Quartärstruktur hat die gezeigte Einheit von Ubiquitin?',['Keine','Zwei Untereinheiten','Fünf Untereinheiten'],0,'Alle fünf β-Stränge liegen in Kette A.'],
    ['Was bedeutet β bei Kette B?',['Nur β-Faltblätter','Eine eigene Hämart','Typ der Globinkette'],2,'Auch die β-Kette enthält α-Helices.'],
    ['Welche Ebene zeigt die Gesamtfaltung der gewählten Einzelkette?',['Primärstruktur','Quartärstruktur','Tertiärstruktur'],2,'Betrachte die räumliche Anordnung aller Abschnitte dieser einen Kette.'],
    ['Wie viele Proteinuntereinheiten erkennst du im Hämoglobinmodell?',['Zwei','Vier','Acht'],1,'A und C sind α-Ketten, B und D β-Ketten. Die vier Hämgruppen werden separat gezählt.']
  ];
  const pairs=[[[23,'O'],[27,'N']],[[3,'O'],[15,'N']],[[4,'O'],[67,'N']],[[52,'OD2'],[27,'NZ']]];
  const ranges=[[[23,34]],[[1,7],[10,17]],[[1,7],[64,72]]];
  const cache=new Map();
  function load(path){
    if(!cache.has(path))cache.set(path,new Promise((ok,fail)=>{
      const s=document.createElement('script');s.onload=ok;s.onerror=fail;s.src=path;document.head.append(s);
    }).catch(e=>{cache.delete(path);throw e}));
    return cache.get(path);
  }
  customElements.define('protein-blick',class extends HTMLElement{
    async connectedCallback(){
      const fallback=this.nextElementSibling;
      const fail=()=>{this.innerHTML='<p>Die drehbare Ansicht ist nicht verfügbar. Nutze die Standbilder, Restnummern und Abstände darunter.</p>';fallback.open=true};
      try{
        if(!window.NaturstoffDaten?.ubiquitin)await load('../modelle/ubiquitin.js');
        if(!window.Hb2DN2)await load('haemoglobin.js');
        if(!this.isConnected)return;
        this.setup(fail);fallback.open=false;
      }catch{fail()}
    }
    setup(fail){
      this.innerHTML=`
      <div class="pep-row">
      <label>Protein<select id="pr-m"><option value="u">Ubiquitin</option><option value="h">Hämoglobin</option></select></label>
      <label>Strukturebene<select id="pr-l"><option value="1">1 · Primärstruktur</option><option value="2">2 · Sekundärstruktur</option><option value="3">3 · Tertiärstruktur</option><option value="4">4 · Quartärstruktur</option></select></label>
      <label id="pr-pattern">Ausschnitt<select id="pr-p"><option value="0">α-Helix</option><option value="1">β · antiparallel</option><option value="2">β · parallel</option></select></label>
      <label>Darstellung<select id="pr-mode"><option value="band">Band</option><option value="trace">Spur</option><option value="detail">Atompaar</option></select></label></div>
      <div class="pep-grid"><div>
      <div class="pr-view"><div class="pr-cap"></div><canvas width="864" height="648" tabindex="0" role="img" aria-describedby="pr-how"></canvas><div class="pr-bar"></div></div>
      <div class="pep-row pr-tools">${[['links','←'],['rechts','→'],['oben','↑'],['unten','↓'],['größer','+'],['kleiner','−'],['Ausgangsansicht','Reset']].map(([name,label],i)=>'<button type="button" aria-label="'+name+'" data-pr="'+i+'">'+label+'</button>').join('')}</div>
      <div id="pr-how" class="pr-line">Zum Drehen ziehen oder Pfeiltasten nutzen. + / − zoomt, Pos1 setzt die Kamera zurück.</div>
      <details><summary>Hilfe zum Modell</summary><p>Wechsle die Ebene. Bei Ubiquitin kannst du in der Sekundärstruktur zwischen Helix und Blatt wählen. „Atompaar“ isoliert zwei vollständige Reste und misst zwischen den größeren Kugeln. Die übrige Kette ist dort ausgeblendet. In Band und Spur kannst du jede Position markieren. Der weiße Ring zeigt auch verdeckte Stellen. Drehe bei Überlagerung oder zoome heraus.</p><p>Die Spur verbindet je einen Punkt pro Rest. Das Band betont Helices und Stränge. Die Farben gelten jeweils für die Legende unter dem Bild. In der Quartäransicht von Hämoglobin wechselt die Markierung mit der Kettenwahl. Reset stellt auch Protein und Auswahl zurück.</p></details>
      </div><div>
      <div class="pep-row" id="pr-choose"><label>Kette<select id="pr-c"></select></label><label>Rest ab N-Ende<select id="pr-r"></select></label></div>
      <div class="pep-row"><button type="button" id="pr-mark">Rest markieren</button><button type="button" id="pr-heme">Häm zeigen</button></div>
      <div class="pr-focus" aria-live="polite"></div><p class="pr-line" id="pr-read"></p>
      <details id="pr-list"><summary>Sequenz in N→C-Richtung</summary><div></div></details>
      <div class="pep-test"><label for="pr-a"></label><select id="pr-a"></select><button type="button" class="btn" id="pr-check">Entscheidung prüfen</button><div role="status"></div></div>
      </div></div>`;
      const $=s=>this.querySelector(s), canvas=$('canvas'), m=$('#pr-m'),l=$('#pr-l'),p=$('#pr-p'),c=$('#pr-c'),r=$('#pr-r'),v=$('#pr-mode'),ans=$('#pr-a'),fb=$('[role=status]');
      const u={A:window.NaturstoffDaten.ubiquitin},h=window.Hb2DN2;
      let s,chains,pair,active;
      const option=(value,text)=>new Option(text,value);
      const sec=(chain,n)=>chain.secondary.find(([,a,b])=>n>=a&&n<=b)?.[0]||'coil';
      const names={other:'Umgebung',alpha:'α-Helix',beta:'β-Strang','310':'3₁₀-Helix',coil:'übrige Abschnitte',rest:'Markierung',pin:'N-Ende',heme:'Häm',iron:'Eisen',A:'A · α',B:'B · β',C:'C · α',D:'D · β'};
      const paint=()=>{try{draw(canvas,chains,s,pair)}catch{fail()}};
      function update(change){
        const hb=m.value==='h', level=+l.value, pat=+p.value, group=level===4&&hb;
        chains=hb?h:u;
        if(change==='m'){
          c.replaceChildren(...Object.keys(chains).map(id=>option(id,hb?names[id]:id)));
          c.disabled=!hb;
        }
        const chain=chains[c.value],back=chain.backbone;
        const hasPair=!hb&&(level===2||level===3), idx=level===3?3:pat;
        pair=hasPair?pairs[idx].map(([n,k])=>chain.atoms.find(a=>a[5]===n&&a[0]===k)):null;
        $('#pr-pattern').hidden=hb||level!==2;
        v.options[2].disabled=!hasPair;
        if(!hasPair&&v.value==='detail')v.value='band';
        if(change==='m'||change==='c'){
          r.replaceChildren(...back.map(([i],j)=>option(j+1,title(chain.atoms[i]))));
          $('#pr-list div').innerHTML=back.map(([i],j)=>(j%10===0?'<br><b>'+(j+1)+'</b> · ':'')+title(chain.atoms[i]).split(' ')[0]).join(' ').slice(4);
        }
        if(['m','c','l','p'].includes(change)){
          r.value=String(hasPair?pair[0][5]:hb&&level===2?chain.secondary[0][1]:1);
          s.mark=level===1;
          $('#pr-list').open=level===1;
        }
        const detail=v.value==='detail';
        if(change==='r'||change==='c')s.mark=true;
        Object.assign(s,{hb,level,chain:c.value,rest:+r.value,mode:v.value,ranges:ranges[pat]});
        $('#pr-choose').hidden=$('#pr-mark').hidden=detail;
        $('#pr-mark').textContent=s.mark?'Markierung aus':'Rest markieren';
        $('#pr-heme').textContent=s.heme?'Häm ausblenden':'Häm zeigen';
        $('#pr-mark').setAttribute('aria-pressed',String(s.mark));
        $('#pr-heme').hidden=!hb;
        $('#pr-heme').setAttribute('aria-pressed',String(s.heme));
        const atom=chain.atoms[back[s.rest-1][0]],kind=sec(chain,s.rest);
        const focus=title(atom)+' · '+(kind==='coil'?'außerhalb der markierten Helices und Stränge':names[kind]);
        let label=group?'Vier Ketten · α₂β₂':'Kette '+c.value+' · '+back.length+' Reste';
        let description=level===1?'Verfolge die Folge der Reste. Die Lage im Raum dient hier nur der Orientierung.':
          level===2?(hb?'Die erste α-Helix reicht von '+chain.secondary[0][1]+' bis '+chain.secondary[0][2]+'. Die Bezeichnung der Kette gibt keinen Helix- oder Blatttyp vor.':
          ['Ile 23 bis Glu 34 · Prüfe, wie sich die Kette um die Helixachse windet.','Die Stränge 1–7 und 10–17 laufen gegenläufig.','Die Stränge 1–7 und 64–72 laufen gleichgerichtet.'][pat]):
          level===3?(hb?'Du siehst die Faltung einer einzelnen Globinkette. Vergleiche mit der Quartärstruktur.':'Welche Wechselwirkung erwartest du zwischen den Seitenketten von Asp 52 und Lys 27?'):
          group?'Zwei α- und zwei β-Ketten bilden die biologische Einheit. Die vier Hämgruppen sind Cofaktoren.':'Eine Kette bildet die biologische Einheit. Wechsle oben zu Hämoglobin und vergleiche.';
        if(pair){
          const [a,b]=pair,dist=Math.hypot(...sub(points(a),points(b))).toFixed(2).replace('.',',');
          label=detail?title(a)+' · O ⋯ N · '+title(b)+' · '+dist+' Å':
            ['α-Helix · eine Kette','β-Faltblatt · gegenläufig','β-Faltblatt · gleichgerichtet','Faltung einer Kette'][idx];
          description=detail
            ? 'Die gestrichelte Linie zeigt den O···N-Abstand (1 Å = 100 pm). Sie ist eine Messhilfe. Stäbe zeigen Bindungen ohne Bindungsordnung. '+(idx===3
              ? 'Was spricht bei –COO⁻ und –NH₃⁺ für eine Anziehung? Was bleibt über ihre Stärke offen?'
              : 'Was spricht für eine mögliche Wasserstoffbrücke? Welche geometrische Angabe fehlt dir für ein sicheres Urteil?')
            : description+' Triff zuerst deine Wahl. Blende dann mit „Atompaar“ die Messstrecke ein.';
        }
        const tags=detail?['C','N','O']:group?['A','B','C','D']:level===1?['pin','beta']:level===2&&!hb?[pat?'beta':'alpha']:['alpha',...(!hb?['beta']:[]),'310','coil'];
        if(level===2&&!hb&&!detail)tags.push('other');
        if(hb&&s.heme)tags.push('heme','iron');
        if(s.mark&&!detail)tags.push('rest');
        $('.pr-bar').innerHTML=tags.map(k=>'<span><i style="background:rgb('+(detail?rgb[k]:colors[k]).join(',')+')"></i>'+(detail?k:level===1&&k==='beta'?'C-Ende':names[k])+'</span>').join('');
        $('.pr-cap').textContent=label;
        $('.pr-focus').textContent=detail?'Zwei Reste aus Kette A · '+label:'Kette '+c.value+' · '+focus;
        $('#pr-read').textContent=description;
        canvas.setAttribute('aria-label',(hb?'Hämoglobin':'Ubiquitin')+' · '+label+'. '+description);
        const id=level===1?0:hb?level+4:level===2?pat+1:level+1;
        if(change==='mode')fb.textContent='';
        if(id!==active||change==='m'||change==='l'){
          active=id;const [question,choices]=lessons[id];
          $('.pep-test label').textContent=question;
          ans.replaceChildren(option('','Bitte wählen …'),...choices.map((x,i)=>option(i,x)));
          fb.textContent='';
        }
        paint();
      }
      function camera(){s.angles=s.hb?[-160,-70]:+l.value===2&&+p.value!==0?[90,60]:[-120,18];s.zoom=1}
      function reset(){
        s={hb:false,heme:true};m.value='u';l.value='2';p.value='0';v.value='band';camera();update('m');
      }
      function move(i){
        if(i===6)return reset();
        if(i===7)camera();
        else if(i<4)s.angles[i>>1]+=i%2?15:-15;
        else s.zoom=Math.max(.6,Math.min(3,s.zoom*(i===4?1.18:1/1.18)));
        paint();
      }
      for(const e of [m,l,p,c,r,v])e.onchange=()=>{
        if(e===m||e===p||e===l){s.hb=m.value==='h';camera()}
        update(e.id.slice(3));
      };
      $('#pr-mark').onclick=()=>{s.mark=!s.mark;update()};
      $('#pr-heme').onclick=()=>{s.heme=!s.heme;update()};
      ans.onchange=()=>fb.textContent='';
      $('#pr-check').onclick=()=>{
        const [,,right,why]=lessons[active];
        fb.textContent=ans.value===''?'Wähle zuerst eine Antwort.':
          pair && v.value!=='detail'?'Vergleiche deine Vermutung zuerst mit der Ansicht „Atompaar“.':
          +ans.value===right?'Richtig. '+why:'Prüfe deine Wahl.';
      };
      this.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>move(+b.dataset.pr));
      canvas.onkeydown=e=>{
        const i=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','Escape','Home'].indexOf(e.key);
        if(i>=0){e.preventDefault();move(i)}
      };
      let drag;
      canvas.onpointerdown=e=>{
        if(e.button!==0||drag)return;
        drag=[e.pointerId,e.clientX,e.clientY,...s.angles];
        if(e.isTrusted)canvas.setPointerCapture(e.pointerId);
      };
      canvas.onpointermove=e=>{
        if(drag?.[0]!==e.pointerId)return;
        s.angles=[drag[3]+(e.clientX-drag[1])*.7,drag[4]+(e.clientY-drag[2])*.7];paint();
      };
      canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null;
      reset();
      if(!canvas.isConnected)throw Error('Canvas');
    }
  });
})();
