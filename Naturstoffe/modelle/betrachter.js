(() => {
  'use strict';
  const modes={
    formula:'Strukturformel (2D)',ball:'Kugel-Stab-Modell',space:'Kalottenmodell',
    ribbon:'Bändermodell',trace:'α-C-Spur',surface:'Moleküloberfläche'
  };
  const hints={
    formula:'Fischer-Projektion der ungeladenen Form. Waagerechte Bindungen am α-C-Atom zeigen nach vorn, senkrechte nach hinten.',
    ball:'Stäbe verbinden gebundene Atome. Die Kugelgrößen sind verkleinert.',
    space:'Die Kugeln zeigen die Van-der-Waals-Radien der Atome.',
    ribbon:'Die Bandfläche folgt dem Rückgrat. Pfeilspitzen zeigen entlang der β-Stränge zum C-Ende.',
    trace:'Die Linie verbindet die α-C-Atome aufeinanderfolgender Reste.',
    surface:'Lösungsmittelzugängliche Oberfläche (SAS). Rollt eine Wassersonde mit 1,4 Å Radius über das Protein, beschreibt ihr Mittelpunkt diese Fläche.'
  };
  const steps={links:[-20,0],rechts:[20,0],oben:[0,-20],unten:[0,20]};
  function element(tag,parent,text){
    const e=document.createElement(tag);if(text)e.textContent=text;parent.append(e);return e;
  }
  function select(parent,label,options){
    const field=element('label',parent,label);
    const input=element('select',field);
    options.forEach(([value,text])=>input.add(new Option(text,value)));
    return input;
  }
  function check(parent,label,on){
    const field=element('label',parent);
    const input=element('input',field);input.type='checkbox';input.checked=on;field.append(' '+label);
    return input;
  }
  window.NaturstoffBetrachter=function(host,data){
    const stage=host.buehne,controls=host.steuerung, protein=data.kind==='protein';
    const panel=element('div',host); panel.className='modelloptionen';
    host.insertBefore(panel,host.schalter);
    const mode=select(panel,'Darstellung',data.modes.map(id=>[id,modes[id]]));
    const selectGroup=select(panel,protein?'Aminosäurerest hervorheben':'Gruppe hervorheben',
      [[-1,'Keine Hervorhebung'],...data.groups.map((g,i)=>[i,g.label])]);
    const hydrogen=protein?null:check(panel,'Wasserstoffatome zeigen',true);
    const labels=check(panel,'Beschriftung zeigen',true);
    const legend=element('p',host);legend.className='modelllegende';
    panel.after(legend);
    const state={mode:mode.value,group:-1,hydrogen:true,labels:true,angles:data.view.slice(),zoom:1};
    const canvas=element('canvas',stage);canvas.width=640;canvas.height=420;canvas.tabIndex=0;
    canvas.setAttribute('role','img');canvas.setAttribute('aria-label',host.dataset.modellname+' · drehbares Modell. Pfeiltasten drehen, Plus und Minus zoomen, Pos1 setzt zurück.');
    let renderer,frame=0;
    stage.hidden=false;
    host.standbild.hidden=true;
    function software(){
      renderer?.cleanup?.();
      renderer=window.NaturstoffRaumgrafik(canvas,data);
      stage.dataset.renderer='canvas';
      if(!canvas.hidden)renderer.draw(state);
    }
    function zeichnen(){
      try { renderer.draw(state); }
      catch(error){ if(stage.dataset.renderer!=='webgl')throw error; software(); }
    }
    function cleanup(){cancelAnimationFrame(frame);renderer?.cleanup?.();panel.remove();legend.remove();canvas.remove();}
    try {
      if(window.NaturstoffWebGL && window.$3Dmol){
        try {
          renderer=window.NaturstoffWebGL(canvas,data,software);
          stage.dataset.renderer='webgl';
        } catch { software(); }
      } else software();
    } catch(error){cleanup();throw error;}
    function redraw(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(!canvas.hidden)zeichnen();});}
    function update(){
      state.mode=mode.value;state.group=Number(selectGroup.value);state.hydrogen=hydrogen?.checked??true;state.labels=labels.checked;
      const isFlat=mode.value==='formula', structural=['ribbon','trace'].includes(mode.value);
      stage.hidden=isFlat;canvas.hidden=isFlat;host.standbild.hidden=!isFlat;controls.hidden=isFlat;
      selectGroup.parentElement.hidden=isFlat;labels.parentElement.hidden=isFlat;
      if(hydrogen)hydrogen.parentElement.hidden=isFlat;
      let key='';
      if(!isFlat){
        if(structural){
          key='α-Helix ziegelrot · β-Stränge gold · 3₁₀-Helix violett · übrige Kette graublau.';
          if(state.group>=0)key+=' Der ausgewählte Rest ist türkis mit seinen hinterlegten Atomen dargestellt.';
        }else if(state.group>=0){
          key='Türkis markiert '+data.groups[state.group].label+'. Alle übrigen Atome sind grau.';
        }else{
          key='Elementfarben: '+[['C','Kohlenstoff grau'],['H','Wasserstoff weiß'],['O','Sauerstoff rot'],['N','Stickstoff blau'],['S','Schwefel gelb']]
            .filter(([symbol])=>data.atoms.some(a=>a[1]===symbol)&&(symbol!=='H'||state.hydrogen)).map(([,label])=>label).join(' · ')+'.';
        }
      }
      const proteinSticks=protein&&mode.value==='ball'?' Alle Stäbe geben die Konnektivität wieder.':'';
      const noHydrogen=!protein&&!state.hydrogen&&!isFlat?' Wasserstoffatome sind ausgeblendet.':'';
      legend.textContent=isFlat?'': [hints[mode.value]+proteinSticks,key,noHydrogen].filter(Boolean).join(' ');
      legend.hidden=isFlat;
      host.querySelector('figcaption').hidden=!isFlat;
      if(!isFlat)zeichnen();
    }
    function bewegen(dir){
      if(dir==='start'){state.angles=data.view.slice();state.zoom=1;}
      else if(dir==='mehr'||dir==='weniger')state.zoom=Math.min(2.2,Math.max(.55,state.zoom*(dir==='mehr'?1.2:1/1.2)));
      else if(steps[dir])state.angles=state.angles.map((v,i)=>(v+steps[dir][i])%360);
      if(!canvas.hidden)zeichnen();
    }
    panel.addEventListener('change',update);
    canvas.addEventListener('keydown',e=>{
      const dir={ArrowLeft:'links',ArrowRight:'rechts',ArrowUp:'oben',ArrowDown:'unten',Home:'start','+':'mehr','=':'mehr','-':'weniger'}[e.key];
      if(dir){e.preventDefault();bewegen(dir);}
    });
    let gesture=null;
    canvas.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      gesture={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,drag:false};
      try{canvas.setPointerCapture(e.pointerId);}catch{}
    };
    canvas.onpointermove=e=>{
      if(!gesture||gesture.id!==e.pointerId)return;
      if(!gesture.drag && Math.hypot(e.clientX-gesture.startX,e.clientY-gesture.startY)<4)return;
      state.angles[0]+=(e.clientX-gesture.x)*.65;
      if(e.pointerType!=='touch')state.angles[1]+=(e.clientY-gesture.y)*.65;
      gesture.drag=true;gesture.x=e.clientX;gesture.y=e.clientY;redraw();
    };
    canvas.onpointerup=e=>{
      if(!gesture||gesture.id!==e.pointerId)return;
      if(gesture.drag){cancelAnimationFrame(frame);frame=0;zeichnen();}
      else {
        const r=canvas.getBoundingClientRect();
        const i=renderer.pick((e.clientX-r.left)/r.width*canvas.width,(e.clientY-r.top)/r.height*canvas.height);
        if(i!=null){selectGroup.value=String(i);update();}
      }
      gesture=null;
    };
    canvas.onpointercancel=canvas.onlostpointercapture=()=>{gesture=null;};
    update();
    return {bewegen,cleanup};
  };
})();
