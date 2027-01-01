(() => {
    // 6.15b · Sperre auf jedem Einstieg, auch vor der ersten automatischen Speicherung.
    const transferRoot=new URL('../../../',document.currentScript.src);
    const transferKey='chemie-lk-2028:'+transferRoot.pathname+'transfer:v1:';
    const journalKey=transferKey+'journal';
    const lkAktiv = !window.SommerChemBereiche || SommerChemBereiche.aktiv === 'lk';

    let stopped=false;
    try {
        const marker=lkAktiv ? localStorage.getItem(journalKey) : null;
        if(marker!==null&&!marker.startsWith('U')){
            stopped=true;
            if(!window.LKTransfer && ![transferRoot.pathname,transferRoot.pathname+'index.html'].includes(location.pathname))
                location.replace(new URL('index.html?bereich=lk',transferRoot).href);
        }
    } catch { stopped=true; }
    function schreibspeicher() {
        if(stopped)throw Error('Speicher nicht verfügbar oder Übertragung offen');
        return localStorage;
    }
    // Farbpräferenzen sind gemeinsam. Nur der LK bekommt die Schreibzugriffe für Fachdaten.
    if (lkAktiv) window.lkSchreibspeicher = schreibspeicher;
    if (lkAktiv) window.lkRegulaer=ids=>{
        try{
            const storage=window.lkSchreibspeicher(),k=transferKey+'regulaer';
            const known=JSON.parse(storage.getItem(k)||'[]');
            if(Array.isArray(known))storage.setItem(k,JSON.stringify([...new Set([...known,...ids])]));
        }catch{/* Im Zweifel bei der Sicherung getrennt führen. */}
    };
    window.addEventListener('storage',e=>{
        if(!lkAktiv||e.key!==journalKey)return;
        stopped=true;
        const warn=()=>{
            if(document.getElementById('lk-tabwarnung'))return;
            const p=document.createElement('p');
            p.id='lk-tabwarnung';p.role='alert';
            p.textContent='Ein anderer Tab hat den Lernstand übertragen. Sichere offene Eingaben separat und lade diese Seite neu. Änderungen werden hier nicht mehr gespeichert.';
            p.style.cssText='position:sticky;top:0;z-index:9999;background:#fff3cd;color:#452900;padding:1rem;margin:0';
            document.body.prepend(p);
        };
        if(document.body)warn();else window.addEventListener('DOMContentLoaded',warn,{once:true});
    });
    const modeKey = 'chemielk28-farbschema';
    const paletteKey = 'chemielk28-designpalette';
    const styleKey = 'chemielk28-farbmodus';
    const visitKey = 'chemielk28-besuchsfarbe';
    const previousKey = 'chemielk28-letzte-zufallsfarbe';
    const palettes = {
        original: 'Original', petrol: 'Petrol', salbei: 'Salbei', sand: 'Sand', violett: 'Violett', ocean: 'Ocean',
        barbie: 'Barbie-Labor', regenbogen: 'Regenbogen', toxic: 'Toxic Lab',
        cyberpunk: 'Cyberpunk', gta: 'GTA 6',
        pastell: 'Pastell-Labor', nacht: 'Mitternacht im Labor', minecraft: 'Minecraft-Labor',
        abitur: 'Abitur-Endgegner', weihnachten: 'Weihnachten'
    };
    const ids = Object.keys(palettes);
    const groups = [
        ['Klassiker', ids.slice(0, 6)],
        ['Im Labor', ['toxic', 'nacht', 'pastell']],
        ['Popkultur', ['barbie', 'cyberpunk', 'gta', 'minecraft']],
        ['Weitere Designs', ['regenbogen', 'abitur', 'weihnachten']]
    ];
    const modes = {standard: 'Standard', zufall: 'Zufall', chamaeleon: 'Chamäleon'};
    const root = document.documentElement;
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    let storageBlocked = false;
    let mode, fixed, style, visit, modeButton, toggle, options;

    function read(key, session = false) {
        try { return (session ? sessionStorage : localStorage).getItem(key); }
        catch { if (!session) storageBlocked = true; return null; }
    }
    function write(key, value, session = false) {
        try {
            const storage = session ? sessionStorage : schreibspeicher();
            if (value === null) storage.removeItem(key);
            else storage.setItem(key, value);
            return true;
        } catch { if (!session) storageBlocked = true; return false; }
    }
    function pick(...skip) {
        const choices = ids.filter(id => !skip.includes(id));
        return choices[Math.floor(Math.random() * choices.length)];
    }
    function readPreferences() {
        mode = read(modeKey);
        const saved = read(paletteKey);
        fixed = ids.includes(saved) ? saved : 'original';
        const stored = read(styleKey);
        style = Object.hasOwn(modes, stored) ? stored : 'standard';
        visit = read(visitKey, true);
    }
    function randomPalette() {
        if (storageBlocked) {
            style = 'standard';
            return fixed;
        }
        if (ids.includes(visit)) return visit;
        const chosen = pick(read(previousKey), root.dataset.palette || fixed);
        if (!write(visitKey, chosen, true)) {
            style = 'standard';
            return fixed;
        }
        visit = chosen;
        write(previousKey, chosen);
        return visit;
    }

    // Stabile Zuordnung je Fachkapitel, unabhängig von Reiter, Aufgabe und Anker.
    // Saisonmotive ändern die bisherige Chamäleon-Zuordnung nicht.
    const chapterColors = ['original', 'petrol', 'salbei', 'sand', 'violett', 'ocean', 'barbie', 'regenbogen', 'toxic', 'salbei', 'cyberpunk', 'gta', 'gta', 'regenbogen', 'pastell', 'nacht', 'minecraft', 'cyberpunk', 'petrol', 'pastell', 'ocean', 'abitur'];
    const acid = ['protonen','paare','wasser','skala','konstanten','staerke','ph','schwach',
        'salzloesungen','mehrprotonig','puffer','pufferrechnung','indikatoren','chromatografie',
        'neutralisation','massanalyse','titration','leitfaehigkeit','training','originale','lernzettel'];
    const equilibrium = {grundlagen:'petrol', mwg:'nacht', 'le-chatelier':'gta',
        'haber-bosch':'salbei', loeslichkeit:'pastell', training:'abitur', pruefung:'abitur', originale:'sand'};
    function chapterPalette() {
        const path = location.pathname;
        const file = path.split('/').pop().replace(/\.html$/, '');
        const [section, chapter] = location.hash.slice(1).split('/');
        if (/\/Labor\/(index\.html)?$/.test(path)) {
            if (section === 'denaturierung') return 'minecraft';
            if (section === 'protonierung') return 'cyberpunk';
            if (section === 'elektrophorese') return 'gta';
            if (section === 'loeslichkeit') return equilibrium.loeslichkeit;
            return ['titration','puffer'].includes(section) ? chapterColors[(acid.indexOf(section) * 7 + 11) % chapterColors.length] : equilibrium['le-chatelier'];
        }
        if (/\/Grundlagen\/[^/]*$/.test(path)) {
            return /^b(0[1-9]|1\d|2[01])$/.test(file) ? chapterColors[Number(file.slice(1))] : 'petrol';
        }
        if (path.includes('/SaeureBase/')) {
            const i = acid.indexOf(file);
            return i < 0 ? 'petrol' : chapterColors[(i * 7 + 11) % chapterColors.length];
        }
        if (path.includes('/Naturstoffe/Aminosaeuren/')) {
            if (/^A(0[1-9]|1[0-5])$/.test(section)) return chapterColors[Number(section.slice(1)) + 5];
            return section === 'lernzettel' ? 'petrol' : 'violett';
        }
        if (path.includes('/ChemieLK_Abitur2028_Gleichgewicht/')) {
            if (file === 'ester') return 'petrol';
            if (file === 'lernzettel') return 'salbei';
            const key = section === 'kapitel' ? chapter : section;
            return Object.hasOwn(equilibrium, key) ? equilibrium[key] : 'ocean';
        }
        return 'original';
    }
    function apply() {
        const dark = mode === 'dark' || (mode !== 'light' && system.matches);
        const palette = style === 'zufall' ? randomPalette() : style === 'chamaeleon' ? chapterPalette() : fixed;
        root.dataset.theme = dark ? 'dark' : 'light';
        root.dataset.palette = palette;
        root.toggleAttribute('data-farbverlauf', ids.indexOf(palette) >= 6);
        if (!modeButton) return;
        modeButton.textContent = dark ? '☀ Hellmodus' : '☾ Dunkelmodus';
        modeButton.setAttribute('aria-label', dark ? 'Hellmodus einschalten' : 'Dunkelmodus einschalten');
        toggle.title = 'Farbschema wählen · ' + modes[style] + ' · ' + palettes[palette];
        toggle.setAttribute('aria-label', toggle.title);
        const hints = {
            standard: 'Deine Palette bleibt für alle Kapitel gespeichert.',
            zufall: 'Eine Farbe pro Tab. Sie bleibt auch beim Neuladen gleich.',
            chamaeleon: 'Jedes Kapitel hat eine feste Farbe.'
        };
        options.querySelector('.palette-info').textContent = storageBlocked ?
            'Speicher gesperrt. Änderungen gelten nur auf dieser Seite.' : hints[style] +
            (style === 'standard' ? '' : ' Zurück mit Standard (' + palettes[fixed] + ').');
        options.querySelector('.palette-current').textContent = 'Aktiv · ' + palettes[palette];
        for (const b of options.querySelectorAll('[data-palette-option], [data-farbmodus], [data-licht]')) {
            const d = b.dataset;
            b.setAttribute('aria-pressed', String(d.paletteOption === palette || d.farbmodus === style || d.licht === root.dataset.theme));
        }
    }
    // Relative Basis bleibt auch bei historischen Unterpfaden identisch.
    const site = new URL('../../../', document.currentScript.src);
    const pending=new Set();
    let notify;
    window.addEventListener('lk-design',event=>{
        for(const id of event.detail||[]) pending.add(id);
        if(notify) queueMicrotask(notify);
    });
    function designs() {
        const prefix = 'chemie-lk-2028:'+site.pathname+'extras:v1:';
        const worlds = {
            W01: ['Sunset Boulevard','W01','gta','Neonpalmen im Abendlicht'],
            W02: ['Neon Reactor','W02','cyberpunk','Leuchtender Reaktor mit Leiterbahnen'],
            W03: ['Pixel Chemistry','pixel','minecraft','Kristallhöhle mit leuchtenden Laborgefäßen'],
            W04: ['Kawaii Chemistry','kawaii','pastell','Zwei Laborkatzen mit Schutzbrillen'],
            W05: ['Alchemy Academy','W05','petrol','Mondlicht, schwebende Kerzen und ein smaragdgrüner Kolben im Schlosslabor'],
            W09: ['Chaos Mode','W09','regenbogen','Comic-Katze mit Laseraugen'],
            W10: ['Barbie Dream Lab','W10','barbie','Pinkes Labor mit Palmen, Pool und einem Kolben mit Schleife'],
            W12: ['Capybara Chemistry','W12','salbei','Capybara im Pflanzenlabor'],
            W13: ['Abitur-Endgegner','W13','abitur','Schwarzer Drache mit Doktorhut über einem offenen Buch im rot glühenden Labor'],
            W16: ['Neo Tokio','W16','violett','Hochbahn und Kirschblüten im nächtlichen Tokio'],
            W17: ['Vegas After Dark','W17','nacht','Leuchtstern und Lichter von Vegas'],
        };
        const badges = {
            ST01:'Atom-Kompass', ST02:'Mol-Waage', ST03:'Kristall und Molekül',
            ST04:'Funkenkolben', ST05:'Kohlenstoffkette', ST06:'Gleichgewichtsschaukel',
            ST07:'Eiskristall-Kolben', ST08:'Protonenpaar', ST09:'pH-Fächer',
            ST10:'Puffer-Frosch', ST11:'Titrationskolben', ST12:'Spiegelpaar',
            ST13:'Ladungswaage', ST14:'Protein-Capybara', ST15:'Nachweis-Kolben',
            ST16:'Magiereule', ST17:'Schleifenkolben', ST18:'Labor-T-Rex',
            Kat:'Kat · Laborkatze', Capi:'Professor Capi'
        };
        const badgeFile=id=>id==='ST10'?'frosch.png':id+'.png';
        function unlocked(id) {
            return available.includes(id==='Kat'?'W04':id==='Capi'?'W12':id);
        }
        // Nur vorhandene Motive. Namen und Pfade stammen ausschließlich aus der Farbauswahl.
        if (document.getElementById('ml-dialog')) window.lkSammlung=()=>{
            const items=[];
            for(const [id,[name,file]] of Object.entries(worlds)) if(unlocked(id))
                items.push({id,name,kind:'world',src:asset(file+'-mini.jpg'),selected:choice.on&&choice.world===id});
            for(const [id,name] of Object.entries(badges)) if(unlocked(id))
                items.push({id,name,kind:'sticker',src:asset(badgeFile(id)),selected:choice.on&&choice.sticker===id});
            return items;
        };
        const codeForm=document.createElement('form');
        codeForm.className='lk-code';
        codeForm.autocomplete='off';
        codeForm.innerHTML='<label for="lk-code">Geheimcode</label><input id="lk-code" type="text" maxlength="24" autocomplete="off" spellcheck="false" autocorrect="off" enterkeyhint="go"><button type="submit">Prüfen</button><small role="status"></small>';
        const input=codeForm.querySelector('input');
        options.addEventListener('close',()=>{input.value='';codeForm.lastElementChild.textContent='';});
        codeForm.addEventListener('submit',e=>{
            e.preventDefault();
            const code=input.value.trim().toUpperCase();
            input.value='';
            const id=code==='SUNSET'?'W01':code==='CHAOS'?'W09':'';
            const current=saved('erworben');
            const prior=Array.isArray(current)?current:[];
            let message='Dieser Code ist unbekannt.';

            if(id && prior.includes(id)) message='Schon freigeschaltet.';
            else if(id) {
                if(write(prefix+'erworben',JSON.stringify([...prior,id]))) {
                    sync();
                    window.lkRegulaer([id]);
                    announce([id]);
                    message=worlds[id][0]+' ist jetzt verfügbar.';
                } else message='Speichern nicht möglich.';
            }
            if(!panel.querySelector('.lk-prize')) input.focus({preventScroll:true});
            codeForm.lastElementChild.textContent=message;
        });
        const asset = name => new URL('bilder/'+name,site).href;
        const list = options.querySelector('.palette-list');
        const panel = document.createElement('section');
        panel.className='lk-worlds';
        list.prepend(panel);
        const cover=document.querySelector('#themenmodule')?.parentElement.querySelector(':scope > .cover');
        const figure=cover?.querySelector('figure');
        const saved = key => { try { return JSON.parse(read(prefix+key)); } catch { return null; } };
        let available,choice;
        // Großbild und Einzelmotiv bleiben auf der Themenstartseite. Das ursprüngliche Bild
        // bleibt für Druck, ausgeschaltete Extras und Bildfehler erhalten.
        const icons={
            W03:[
                '<path fill="#174556" d="M8 1h10v4h-2v5h2v3h3v3h2v7H2v-7h2v-3h3v-3h2V5H8z"/><path fill="#b9fff4" d="M11 4h3v7h2v3H9v-3h2z"/><path fill="#12d2bf" d="M6 15h13v3h2v3H4v-3h2z"/><path fill="#ffb143" d="M8 16h3v3H8zM18 7h3v3h-3zM4 5h2v2H4z"/>',
                '<path stroke="#225669" stroke-width="3" d="M6 5v9h12V6"/><path fill="#f29730" d="M1 1h9v9H1zm13 1h9v9h-9z"/><path fill="#17cabb" d="M7 12h11v11H7z"/><path fill="#fff3ac" d="M2 2h7v3H2zm13 1h7v3h-7z"/><path fill="#a5fff0" d="M8 13h9v4H8z"/><path fill="#168791" d="M15 16h3v7h-3z"/>'
            ],
            W04:[
                '<path fill="#fff5fb" stroke="#743e66" stroke-width="1.6" d="M8 2h8v3h-1v5l6 9q1 3-3 3H6q-4 0-3-3l6-9V5H8z"/><path fill="#fa92ba" d="M9 13h6l4 7H5z"/><circle cx="12" cy="10" r="1.4" fill="#9b70cd"/><circle cx="20" cy="6" r="2" fill="#55cecb"/>',
                '<g fill="#f7adca" stroke="#793b67" stroke-width="1.35"><ellipse cx="4" cy="10" rx="2.6" ry="3.3"/><ellipse cx="9" cy="5.6" rx="2.6" ry="3.3"/><ellipse cx="15.5" cy="5.6" rx="2.6" ry="3.3"/><ellipse cx="20" cy="10.5" rx="2.6" ry="3.3"/><path d="M5 18Q12 4 19 18Q21 24 12 21Q3 24 5 18Z"/></g>'
            ]
        };
        let generation=0, petals;
        function sakura(active) {
            if (!active) {
                petals?.remove();
                petals=null;
                return;
            }
            if (petals) return;
            petals=document.createElement('div');
            petals.className='lk-sakura';
            petals.setAttribute('aria-hidden','true');
            for(let i=0;i<18;i++) {
                const leaf=document.createElement('i');
                leaf.style.left=(2+i*37%97)+'%';
                leaf.style.animationDuration=(12+i*7%11)+'s';
                leaf.style.animationDelay=-(i*5.7%17)+'s';
                leaf.style.opacity=0.55+(i%4)*0.12;
                petals.append(leaf);
            }
            document.body.append(petals);
        }
        function paint() {
            if(choice.on && choice.world) root.dataset.welt=choice.world;
            else delete root.dataset.welt;
            sakura(root.dataset.welt==='W16');
            if(choice.on && choice.sticker) {
                root.style.setProperty('--lk-motif','url("'+asset(badgeFile(choice.sticker))+'")');
                root.setAttribute('data-motiv','');
            } else {
                root.style.removeProperty('--lk-motif');
                root.removeAttribute('data-motiv');
            }
            if(!figure) return;
            const token=++generation;
            delete cover.dataset.scene;
            document.querySelectorAll('.lk-art').forEach(e=>e.remove());
            if(!choice.on) return;
            const {world,sticker}=choice;
            function decorate(name,cls,w,h,loaded) {
                const img=new Image(w,h);
                img.className='lk-art '+cls;
                img.alt='';
                img.setAttribute('aria-hidden','true');
                img.onload=()=>{
                    if(token!==generation) return;
                    figure.append(img);
                    loaded?.();
                };
                img.src=asset(name);
            }
            if(world) decorate(worlds[world][1]+'.jpg','lk-scene',1080,720,()=>{
                cover.dataset.scene=world;
                if(icons[world]) ['grundlagen','gleichgewichte'].forEach((id,i)=>{
                    document.getElementById(id)?.insertAdjacentHTML('afterbegin',
                        '<svg aria-hidden="true" class="lk-art lk-symbol" width="32" height="32" viewBox="0 0 24 24">'+icons[world][i]+'</svg>');
                });
                if(world==='W03') figure.insertAdjacentHTML('beforeend',
                    '<svg aria-hidden="true" class="lk-art lk-crystals" viewBox="0 0 86 86"><path fill="#164962" d="M0 0h12v28h12v12h14v18h12v10h24v10h12v8H0z"/><path fill="#0bceb9" d="M0 28h10v12h10v27h14v19H0z"/><path fill="#a5fff1" d="M0 28h10v12h10v9H8V39H0zm18 39h16v6H18z"/><path fill="#ffb448" d="M34 59h11v11h10v16H34zm21-12h6v6h-6zM19 18h6v6h-6z"/><path fill="#cf6924" d="M45 71h10v15H45z"/></svg>');
            });
            if(sticker) decorate(badgeFile(sticker),'lk-sticker',195,195);
        }
        // Die erweiterte Lehrkraftansicht darf ihre Vorschauauswahl nicht als Erwerb speichern.
        function saveChoice(value) {
            const earned=saved('erworben');
            const owned=id=>!id || (Array.isArray(earned) && earned.includes(({Kat:'W04',Capi:'W12'})[id]||id));
            return owned(value.world) && owned(value.sticker) && write(prefix+'wahl',JSON.stringify(value));
        }
        function sync() {
            const earned=saved('erworben'), data=saved('wahl');
            // Vorschauwelten bleiben auch bei alten lokalen Testständen gesperrt.
            available=Array.isArray(earned)?earned.filter(id=>id!=='W13' && id!=='W17'):[];
            choice={
                on:data?.on===true,
                world:available.includes(data?.world) && Object.hasOwn(worlds,data.world)?data.world:'',
                sticker:Object.hasOwn(badges,data?.sticker) && unlocked(data.sticker)?data.sticker:''
            };
            paint();
            render();
        }
        // Nur neu hinzugekommene IDs melden. Altbestände bleiben ohne Kennzeichnung.
        function unseen(){
            const ids=saved('neu');
            return new Set(Array.isArray(ids)?ids:[]);
        }
        let observer;
        function markNew(){
            observer?.disconnect();
            const ids=unseen();
            if('IntersectionObserver' in window) observer=new IntersectionObserver(entries=>{
                const rest=unseen();
                let changed=false;
                for(const entry of entries){
                    if(!options.open || !entry.isIntersecting || entry.intersectionRatio<.5) continue;
                    const b=entry.target;
                    if(!b.isConnected || b.closest('details:not([open])')) continue;
                    if(rest.delete(b.dataset.badge||b.dataset.world)) changed=true;
                    observer.unobserve(b);
                }
                if(changed) write(prefix+'neu',JSON.stringify([...rest]));
            },{threshold:.5});
            for(const b of panel.querySelectorAll('[data-world],[data-badge]')){
                if(!ids.has(b.dataset.badge||b.dataset.world)) continue;
                b.insertAdjacentHTML('beforeend','<strong class="lk-new">NEU</strong>');
                observer?.observe(b);
            }
        }
        options.addEventListener('close',()=>{
            panel.querySelector('.lk-prize')?.remove();
            const ids=unseen();
            for(const label of panel.querySelectorAll('.lk-new')){
                const b=label.parentElement;
                if(!ids.has(b.dataset.badge||b.dataset.world)) label.remove();
            }
        });
        function announce(ids){
            const fresh=Object.keys(worlds).filter(id=>ids.includes(id)&&available.includes(id));
            if(fresh.includes('W04')) fresh.push('Kat');
            if(fresh.includes('W12')) fresh.push('Capi');
            fresh.push(...Object.keys(badges).filter(id=>ids.includes(id)&&unlocked(id)));
            if(!fresh.length) return;
            write(prefix+'neu',JSON.stringify([...new Set([...unseen(),...fresh])]));
            render();
            const inline=options.open;
            const box=document.createElement(inline?'section':'dialog');
            box.className='lk-prize';
            box.setAttribute('aria-labelledby','lk-prize-title');
            box.innerHTML='<header><small>NEU FREIGESCHALTET</small><h2 id="lk-prize-title" tabindex="-1">Deine Belohnung</h2></header><div class="lk-gifts"></div><p class="lk-hint"></p><footer><button type="button" class="lk-use">Jetzt aktivieren</button><button type="button" class="lk-later">Später</button></footer>';
            const heading=box.querySelector('h2'), use=box.querySelector('.lk-use');
            if(fresh.length>1) heading.textContent='Deine Belohnungen';
            const selected={};
            const cards=box.querySelector('.lk-gifts');
            function update(){
                for(const b of cards.children) b.setAttribute('aria-pressed',String(selected[b.dataset.kind]===b.dataset.gift));
                use.disabled=!selected.world&&!selected.sticker;
            }
            for(const id of fresh){
                const w=worlds[id], kind=w?'world':'sticker';
                const b=document.createElement('button');
                b.type='button';
                b.dataset.kind=kind;
                b.dataset.gift=id;
                const image=new Image();
                image.alt='';
                image.onerror=()=>image.hidden=true;
                image.src=asset(w?w[1]+'.jpg':badgeFile(id));
                const label=document.createElement('span');
                label.textContent=w?w[0]:badges[id];
                b.append(image,label);
                cards.append(b);
                selected[kind] ||= id;
                b.onclick=()=>{
                    selected[kind]=selected[kind]===id?'':id;
                    update();
                };
            }
            update();
            const hint=box.querySelector('.lk-hint');
            hint.textContent=fresh.length>1?'Wähle pro Kategorie ein Motiv. Tippe erneut, um es abzuwählen.':'Du findest dein neues Design auch in der Farbauswahl.';
            const finish=()=>{
                if(inline){box.remove();input.focus({preventScroll:true});}
                else box.close();
            };
            box.querySelector('.lk-later').onclick=finish;
            use.onclick=()=>{
                const next={...choice,on:true};
                if(selected.world) next.world=selected.world;
                if(selected.sticker) next.sticker=selected.sticker;
                if(!saveChoice(next)){
                    hint.textContent='Deine Auswahl konnte nicht gespeichert werden.';
                    return;
                }
                choice=next;
                if(selected.world) selectPalette(worlds[selected.world][2]);
                pressed();
                paint();
                finish();
                if(inline) closeOptions();
            };
            if(inline) codeForm.after(box);
            else {
                document.body.append(box);
                box.addEventListener('close',()=>{box.remove();notify();},{once:true});
                box.showModal();
            }
            heading.focus({preventScroll:true});
            if(inline) box.scrollIntoView({block:'nearest'});
            if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
                const burst=document.createElement('div');
                burst.className='lk-burst';
                burst.setAttribute('aria-hidden','true');
                for(let i=0;i<30;i++){
                    const bit=document.createElement('i');
                    bit.style.cssText='left:'+((i*37)%100)+'%;animation-delay:'+((i*67)%310)+'ms;background:'+['#ecaa37','#29b692','#eb6996','#8397fa'][i%4];
                    burst.append(bit);
                }
                box.append(burst);
                setTimeout(()=>burst.remove(),1450);
            }
        }
        function render() {
            panel.innerHTML='<h3>Erlebniswelten</h3>';
            const items=Object.keys(worlds).filter(id=>available.includes(id));
            panel.append(codeForm);
            panel.insertAdjacentHTML('beforeend','<p>Mit der Welt wählst du auch ihre Palette. Danach kannst du Farben und Farbmodus frei ändern.</p>');
            const earnedBadges=Object.keys(badges).filter(unlocked);
            if(!items.length && !earnedBadges.length){
                panel.insertAdjacentHTML('beforeend','<p>Schließe einen Lernabschnitt ab, um neue Designs freizuschalten.</p>');
                return;
            }
            const cards=document.createElement('div');
            panel.append(cards);
            for(const id of items) {
                const [name,file,hint,alt]=worlds[id];
                cards.insertAdjacentHTML('beforeend','<button type="button" data-world="'+id+'"><img width="72" height="48" alt="'+alt+'" data-mini="'+file+'-mini.jpg"><span>'+name+'<small>Palette · '+palettes[hint]+'</small></span></button>');
            }
            const bar=document.createElement('div');
            bar.className='lk-choices';
            bar.innerHTML='<button type="button" data-world="">Keine Welt</button>'+
                '<button type="button" data-off>Extras aus</button>';
            panel.append(bar);
            if(earnedBadges.length){
                const tray=document.createElement('details');
                tray.innerHTML='<summary>Sticker und Maskottchen</summary><p>Wähle ein Motiv für Start- und Fachseiten. Erneut antippen entfernt es.</p>';
                const slots=document.createElement('div');
                slots.className='lk-choices';
                for(const id of earnedBadges) {
                    slots.insertAdjacentHTML('beforeend','<button type="button" data-badge="'+id+'" '+(id==='ST10'?'data-frog':'')+'><img data-mini="'+badgeFile(id)+'" alt="" width="36" height="36">'+badges[id]+'</button>');
                }
                tray.append(slots);
                tray.addEventListener('toggle',thumbs);
                panel.append(tray);
            }
            panel.insertAdjacentHTML('beforeend','<p role="status"></p>');
            pressed();
            markNew();
            if(options.open) thumbs();
        }
        function thumbs(){
            for(const img of panel.querySelectorAll('[data-mini]:not([src])')){
                if(img.closest('details:not([open])')) continue;
                img.onerror=()=>img.hidden=true;
                img.src=asset(img.dataset.mini);
            }
        }
        function pressed(){
            for(const b of panel.querySelectorAll('button[type=button]')){
                const selected=b.hasAttribute('data-off')?!choice.on:choice.on &&
                    (b.dataset.badge?choice.sticker===b.dataset.badge:b.dataset.world===choice.world);
                b.setAttribute('aria-pressed',String(selected));
            }
        }
        panel.addEventListener('click',event=>{
            event.stopPropagation();
            const btn=event.target.closest('button');
            if(!btn || btn.type==='submit' || btn.closest('.lk-prize')) return;
            if(btn.hasAttribute('data-off')) choice={on:false,world:'',sticker:''};
            else {
                choice.on=true;
                if(btn.dataset.badge) choice.sticker=choice.sticker===btn.dataset.badge?'':btn.dataset.badge;
                else {
                    choice.world=btn.dataset.world;
                    if(choice.world) selectPalette(worlds[choice.world][2]);
                }
            }
            panel.querySelector('p[role=status]').textContent=saveChoice(choice)?
                'Auswahl gespeichert.':'Auswahl nur auf dieser Seite aktiv.';
            pressed();
            paint();
        });
        toggle.addEventListener('click',thumbs);
        notify=()=>{
            if(!pending.size || document.querySelector('dialog.lk-prize[open]')) return;
            const ids=[...pending];
            pending.clear();
            sync();
            announce(ids);
        };
        queueMicrotask(notify);
        window.addEventListener('storage',e=>{if(e.key===null||e.key===prefix+'wahl'||e.key===prefix+'erworben') sync();});
        window.addEventListener('pageshow',e=>{if(e.persisted) sync();});
        sync();
    }

    function selectPalette(id) {
        fixed = id;
        style = 'standard';
        write(paletteKey, fixed === 'original' ? null : fixed);
        write(styleKey, style);
        apply();
    }
    function light(value) {
        mode = value;
        write(modeKey, mode);
        apply();
    }
    function closeOptions() {
        options.close();
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus({preventScroll: true});
    }

    document.addEventListener('DOMContentLoaded', () => {
        // Gemeinsames Zeichen für beide bisherigen Kopfvarianten (Bild und Inline-SVG).
        const brand = document.querySelector('.kurskopf .brand');
        const mark = brand?.querySelector(':scope > img, :scope > svg');
        if (mark) {
            mark.outerHTML = `<svg class="chemie-logo" width="37" height="37" aria-hidden="true" style="flex:none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="#fffdf7">
              <path d="M82 21.6 54.6 5.8Q52 4.3 49.4 5.8L15 25.7Q12.4 27.2 12.4 30.2V69.8Q12.4 72.8 15 74.3L49.4 94.2Q52 95.7 54.6 94.2L85 76.6" fill="none" stroke="#fffdf7" stroke-width="8" stroke-linecap="round"/>
              <path fill-rule="evenodd" d="M45.4 23.3H63a2.8 2.8 0 0 1 0 5.6q-2.1 0-2.1 2.1v6.2q0 2.1 1.1 4L76.1 65.6A7.2 7.2 0 0 1 69.86 76.4H38.54A7.2 7.2 0 0 1 32.3 65.6L46.4 41.2q1.1-1.9 1.1-4V31q0-2.1-2.1-2.1a2.8 2.8 0 0 1 0-5.6Z M39 59.4C52 52.3 60 66 71.8 62.5L69.5 58.5C59 61.5 52 49.5 41.9 54.4Z"/>
              <g fill="var(--kurs-gold,#efbc70)">
                <circle cx="82" cy="21.6" r="6.8"/>
                <path d="M39 59.4C52 52.3 60 66 71.8 62.5L74 66.3A4.9 4.9 0 0 1 69.76 73.65H38.64A4.9 4.9 0 0 1 34.4 66.3Z"/>
              </g>
            </svg>`;
            const name = brand.querySelector('.brand-line > span:first-child');
            const course = brand.querySelector('small');
            if (name?.textContent.trim() === 'Chemie LK' && course) {
                name.innerHTML = 'Sommer<span class="chem-akzent">Chem</span>';
                const teacher = brand.querySelector('.course-teacher');
                if (teacher?.textContent.trim() === 'Sommer') teacher.remove();
                course.textContent = 'LK · ' + course.textContent.trim();
            }
        }
        const button = document.querySelector('[data-theme-button]');
        if (!button) return;
        const control = document.createElement('div');
        control.className = 'palette-control';
        control.innerHTML = `
            <button type="button" class="palette-toggle" aria-expanded="false" aria-haspopup="dialog" aria-controls="designpaletten">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                     stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M12 3a9 9 0 0 0 0 18h1.1a1.8 1.8 0 0 0 1.3-3.1 1.8 1.8 0 0 1 1.3-3.1H18a3 3 0 0 0 3-3C21 7 17 3 12 3Z"/>
                    <path d="M7.5 12h.1m2-4h.1m4.2-.6h.1m3.3 2.4h.1" stroke-width="2.6"/>
                </svg>
            </button>
            <dialog id="designpaletten" aria-labelledby="farben-titel">
              <div class="palette-head">
                <div><h2 id="farben-titel">Farben</h2><span class="palette-current" aria-live="polite"></span></div>
                <div class="palette-segment" role="group" aria-label="Helligkeit">
                  <button type="button" data-licht="light">☀ Hell</button>
                  <button type="button" data-licht="dark">☾ Dunkel</button>
                </div>
                <button type="button" data-close aria-label="Schließen">×</button>
              </div>
              <div class="palette-segment" role="group" aria-label="Farbmodus" aria-describedby="farben-hilfe">
                ${Object.entries(modes).map(([id,name]) => `<button type="button" data-farbmodus="${id}">${name}</button>`).join('')}
              </div>
              <p class="palette-info" id="farben-hilfe"></p>
              <div class="palette-list">
                ${groups.map(([group, entries]) => `<section><h3>${group}</h3><div>
                  ${entries.map(id => `<button type="button" data-palette-option="${id}">
                    <span class="palette-swatch" aria-hidden="true"></span><span>${palettes[id]}</span>
                    <span class="palette-check" aria-hidden="true">✓</span></button>`).join('')}
                </div></section>`).join('')}
              </div>
              <div class="palette-footer">
                <button type="button" data-dice>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" stroke-width="1.8" fill="none"/>
                    <circle cx="7" cy="7" r="1.6"/><circle cx="17" cy="7" r="1.6"/><circle cx="12" cy="12" r="1.6"/>
                    <circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>
                  </svg>Überrasch mich</button>
                <span>Einmal würfeln und als Standard speichern</span>
              </div>
            </dialog>`;
        button.after(control);
        modeButton = button;
        toggle = control.querySelector('.palette-toggle');
        options = control.querySelector('dialog');
        modeButton.addEventListener('click', () => light(root.dataset.theme === 'dark' ? 'light' : 'dark'));
        toggle.addEventListener('click', () => {
            options.showModal();
            toggle.setAttribute('aria-expanded', 'true');
            options.querySelector('[data-farbmodus][aria-pressed=true]').focus({preventScroll:true});
            options.querySelector('.palette-list').scrollTop = 0;
        });
        // Kein Schließen per focusout: Safari kann den Fokus vor dem Klick verlieren.
        options.addEventListener('cancel', event => { event.preventDefault(); closeOptions(); });
        options.addEventListener('click', event => {
            if (event.target === options) {
                const r = options.getBoundingClientRect();
                if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeOptions();
                return;
            }
            const b = event.target.closest('button');
            if (!b) return;
            const d = b.dataset;
            if ('close' in d) return closeOptions();
            if (d.licht) return light(d.licht);
            if (d.farbmodus) {
                style = d.farbmodus;
                write(styleKey, style);
                apply();
                return;
            }
            selectPalette(d.paletteOption || pick(root.dataset.palette));
            closeOptions();
        });
        options.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                event.preventDefault();
                closeOptions();
                return;
            }
            if (!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
            if (event.target.matches('input,summary')) return;
            const buttons = [...options.querySelectorAll('button')].filter(b=>b.getClientRects().length);
            const index = buttons.indexOf(document.activeElement);
            const back = ['ArrowUp','ArrowLeft'].includes(event.key);
            const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length-1 :
                (index + (back ? -1 : 1) + buttons.length) % buttons.length;
            event.preventDefault();
            buttons[next].focus();
        });
        apply();
        if (lkAktiv) designs();
    });
    readPreferences();
    apply();
    system.addEventListener('change', apply);
    window.addEventListener('hashchange', apply);
    window.addEventListener('pageshow', event => {
        if (event.persisted) readPreferences();
        apply();
    });
    window.addEventListener('storage', event => {
        if ([modeKey, paletteKey, styleKey, null].includes(event.key)) {
            readPreferences();
            apply();
        }
    });
})();
