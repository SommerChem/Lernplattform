/* Lokale orthografische Projektion, alle Modellmaße in Ångström. */
(() => {
  'use strict';
  const rgb = {C:[84,91,99], H:[245,247,247], N:[52,96,194], O:[213,65,68], S:[225,181,42]};
  const radius = {C:1.70, H:1.20, N:1.55, O:1.52, S:1.80};
  const accent = [16,153,131], neutral = [179,187,190];
  const secondaryColors = {alpha:[190,78,56], beta:[211,160,50], '310':[135,96,166], coil:[102,139,145]};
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

  window.NaturstoffRaumgrafik = function(canvas, model) {
    const ctx=canvas.getContext('2d',{alpha:false});
    if(!ctx) throw Error('Canvas nicht verfügbar');
    const W=canvas.width,H=canvas.height, pixels=ctx.createImageData(W,H);
    const depth=new Float32Array(W*H), owners=new Int16Array(W*H);
    const points=model.atoms.map(a=>a.slice(2,5));
    const center=[0,1,2].map(k=>{
      const axis=points.map(p=>p[k]);return (Math.min(...axis)+Math.max(...axis))/2;
    });
    const local=points.map(p=>sub(p,center));
    const extent=Math.max(...local.map(p=>Math.hypot(...p)))+(model.kind==='protein'?3.3:1.55);
    const rings=model.backbone?ribbonMesh(model,local):[];
    const groupOf=new Map();
    model.groups.forEach((g,i)=>g.atoms.forEach(a=>groupOf.set(a,i)));
    function paint(x,y,z,color,light,atom){
      const offset=y*W+x;
      if(z<=depth[offset])return;
      depth[offset]=z; owners[offset]=atom;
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
    function draw(s) {
      const [yaw,pitch]=s.angles.map(a=>a*Math.PI/180);
      const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch);
      const scale=H*.55/extent*s.zoom;
      const project=([x,y,z])=>{
        const d=-sy*x+cy*z;
        return [W/2+(cy*x+sy*z)*scale,H/2-(cx*y-sx*d)*scale,(sx*y+cx*d)*scale];
      };
      const projected=local.map(project);
      depth.fill(-Infinity);owners.fill(-1);
      const buf=pixels.data;
      for(let i=0;i<buf.length;i+=4){buf[i]=243;buf[i+1]=246;buf[i+2]=241;buf[i+3]=255;}
      const selected=i=>s.group>=0 && groupOf.get(i)===s.group;
      const color=i=>s.group<0?rgb[model.atoms[i][1]]:(selected(i)?accent:neutral);
      const visible=i=>s.hydrogen || model.atoms[i][1]!=='H';
      if(s.mode==='ribbon'){
        let prev;
        for(const ring of rings){
          const l=project(ring.left),r=project(ring.right);
          if(prev){
            const fill=selected(ring.atom)?accent:secondaryColors[ring.kind];
            if(ring.kind==='coil') tube(mix(prev.l,prev.r,.5),mix(l,r,.5),scale*.25,fill,ring.atom);
            else {triangle(prev.l,prev.r,l,fill,ring.atom);triangle(prev.r,r,l,fill,ring.atom);}
          }
          prev={l,r};
        }
      }
      if(s.mode==='trace'){
        model.backbone.slice(1).forEach(([atom],i)=>{
          const a=model.backbone[i][0], sec=model.secondary.find(([,start,end])=>i+1>=start && i+2<=end);
          tube(projected[a],projected[atom],scale*.27,selected(atom)?accent:secondaryColors[sec?.[0]??'coil'],atom);
        });
      }
      const overlay=(s.mode==='ribbon'||s.mode==='trace') && s.group>=0;
      if(s.mode==='ball'||overlay){
        model.bonds.forEach(([i,j,order])=>{
          if(!visible(i)||!visible(j)||(overlay&&!(selected(i)&&selected(j))))return;
          const a=projected[i],b=projected[j], v=unit([b[1]-a[1],a[0]-b[0],0]);
          const spacing=scale*.125;
          for(const offset of order===2?[-spacing,spacing]:[0]){
            const u=a.map((n,k)=>n+v[k]*offset), w=b.map((n,k)=>n+v[k]*offset), mid=mix(u,w,.5);
            const rad=Math.max(1.05,scale*(order===2?.07:.105));
            tube(u,mid,rad,color(i),i); tube(mid,w,rad,color(j),j);
          }
        });
      }
      if(['space','surface','ball'].includes(s.mode)||overlay){
        model.atoms.forEach((a,i)=>{
          if(!visible(i)||(overlay&&!selected(i)))return;
          let r=radius[a[1]];
          if(s.mode==='surface')r+=1.4;
          else if(s.mode==='ball'||overlay)r*=.25;
          sphere(projected[i],Math.max(1.4,r*scale),color(i),i);
        });
      }
      ctx.putImageData(pixels,0,0);
      if(s.labels){
        const tags=[];
        if(model.kind==='protein'){
          if(s.group>=0) tags.push([model.backbone[s.group][0],model.groups[s.group].label]);
          else tags.push([model.backbone[0][0],'N · 1'],[model.backbone[model.backbone.length-1][0],'C · '+model.backbone.length]);
        } else if(s.group>=0) tags.push([model.groups[s.group].atoms[0],model.groups[s.group].label]);
        else if(model.label)tags.push([model.labelAtom,model.label]);
        ctx.font='bold 20px Arial, sans-serif';
        tags.forEach(([i,txt],j)=>{
          const p=projected[i],w=ctx.measureText(txt).width+16;
          const x=Math.max(5,Math.min(W-w-5,p[0]+22)), y=Math.max(28,Math.min(H-12,p[1]+(j?38:-32)));
          ctx.strokeStyle='#31484f';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(x+4,y-8);ctx.stroke();
          ctx.fillStyle='#f3f6f1';ctx.fillRect(x,y-23,w,29);
          ctx.fillStyle='#203b41';ctx.fillText(txt,x+8,y-2);
        });
      }
    }
    function pick(x,y){
      const i=owners[Math.floor(y)*W+Math.floor(x)];
      return i>=0 ? groupOf.get(i)??-1 : -1;
    }
    return {draw,pick};
  };
})();
