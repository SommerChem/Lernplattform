#!/usr/bin/ruby
# Nur auf diesem Mac. Die Vorschau verändert weder Kursdateien noch Freischaltungen.
require 'webrick'
Dir.chdir(__dir__)
schueler = ARGV.include?('--schueler')
verwaltung = ARGV.include?('--klassen')
abort 'Die Klassenverwaltung benötigt den Lehrkraft-Starter.' if verwaltung && schueler
port = schueler ? 18767 : 18765
host = "127.0.0.1:#{port}"
theme = 'ChemieLK_Abitur2028_Gleichgewicht/assets/js/theme.js'
ersatz = {}
unless schueler
  rules = File.read('freigaben.js', encoding: 'UTF-8')
  rules << "\nObject.values(window.kursFreigaben).forEach(rule => { rule.modus = 'alle'; rule.liste = []; });\n"
  design = File.read(theme, encoding: 'UTF-8')
  unless design.sub!(/^ +available=Array\.isArray\(earned\).*;$/, '            available=[...Object.keys(worlds),...Object.keys(badges)];')
    abort 'Die Designauswahl hat sich geändert. Bitte Vorschau prüfen.'
  end
  ersatz = {'freigaben.js'=>rules, theme=>design}
end
test = ARGV.include?('--test')
server = WEBrick::HTTPServer.new(
  BindAddress: '127.0.0.1', Port: port, DoNotListen: test, AccessLog: [],
  RequestCallback: proc do |req,res|
    raise WEBrick::HTTPStatus::Forbidden unless req['host'] == host && !req.path.split('/').any? { |part| part.start_with?('.') }
    raise WEBrick::HTTPStatus::Forbidden if req.path =~ /\.command(?:\/|$)|SommerChem-Arbeit/i
    res['Cache-Control'] = 'no-store'
  end
)
server.mount('/', WEBrick::HTTPServlet::FileHandler, Dir.pwd, FancyIndexing: false, NondisclosureName: ['.*','*.command'])
unless schueler
  # Keine eigenständig aufrufbare HTML-Datei im statischen Angebot.
  seite = DATA.read
  server.mount_proc('/klassen') do |req,res|
    raise WEBrick::HTTPStatus::NotFound unless req.path == '/klassen'
    res['Content-Type'] = 'text/html; charset=utf-8'
    res['Content-Security-Policy'] = "default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; frame-ancestors 'none'; form-action 'none'"
    res.body = seite
  end
end
ersatz.each do |path,source|
  server.mount_proc('/'+path) do |req,res|
    res['Content-Type'] = 'application/javascript; charset=utf-8'
    res.body = source
  end
end
if test
  require 'stringio'
  pfade = ['index.html','klassen.js','klassenansicht.js','klassen.json','lernbereiche.js','startseite.js','startseite.css','freigaben.js',theme,'Naturstoffe/Aminosaeuren/index.html','bilder/W17.jpg','kursdesign.css']
  pfade << 'klassen' unless schueler
  pfade.each do |path|
    req = WEBrick::HTTPRequest.new(server.config)
    req.parse(StringIO.new("GET /#{path}?test=1 HTTP/1.1\r\nHost: #{host}\r\n\r\n"))
    res = WEBrick::HTTPResponse.new(server.config)
    server.config[:RequestCallback].call(req,res)
    server.service(req,res)
    abort path unless res.status == 200
    if schueler && [theme,'freigaben.js'].include?(path)
      abort path unless res.body.read.b == File.binread(path)
    elsif !schueler
      abort path if path == theme && !res.body.include?('available=[...Object.keys(worlds)')
      abort path if path == 'freigaben.js' && !res.body.include?("rule.modus = 'alle'")
    end
    res.body.close if res.body.respond_to?(:close)
    puts "OK #{path}"
  end
  exit
end
trap('INT') { server.shutdown }
puts "SommerChem · #{schueler ? 'Schüleransicht' : 'Lehrkraft-Vorschau'} auf http://#{host}/"
puts 'Zum Beenden in diesem Fenster Ctrl+C drücken.'
puts "Klassenverwaltung auf http://#{host}/klassen" unless schueler
system('/usr/bin/open', "http://#{host}/#{verwaltung ? 'klassen' : ''}") unless ARGV.include?('--ohne-browser')
server.start
__END__
<!doctype html>
<html lang="de">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Klassen · SommerChem</title>
<link rel="icon" href="/ChemieLK_Abitur2028_Gleichgewicht/assets/zeichen.svg">
<style>
*{box-sizing:border-box}
body{margin:0;background:#f3f6f4;color:#153637;font:16px/1.5 system-ui,sans-serif;overflow-wrap:anywhere}
header{background:#113938;color:white;padding:22px max(5%,(100% - 1040px)/2)}
header a{color:#c3ede0;float:right}
main{width:min(90%,1040px);margin:28px auto 80px}
h1,h2,h3,p{margin:0 0 .65em}
h1,h2{font:500 2rem/1.2 Georgia,serif}
h2{font-size:1.55rem}
h3{font-size:1.08rem}
section,dialog,article{background:white;border:1px solid #ceded8;border-radius:16px;padding:clamp(16px,3vw,26px)}
section{margin-bottom:18px}
article{padding:16px;margin-top:12px;background:#f8faf9}
small,summary{color:#426360}
button,input,select,.datei{font:inherit;color:inherit;max-width:100%;min-width:0;min-height:44px;background:white;border-radius:9px;padding:8px 12px;border:1px solid #9ebbb4}
button,summary,.datei{cursor:pointer;font-weight:600}
button:hover,.datei:hover{background:#e2f5ef}
button.primaer{background:#08685c;color:white;border-color:#08685c}
button:disabled{opacity:.55;cursor:default}
:focus-visible,.datei:focus-within{outline:3px solid #158278;outline-offset:3px}
.zeile,.klassenlinks{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-block:10px}
.felder{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(205px,100%),1fr));gap:14px}
.felder :is(input,select){display:block;width:100%;margin-top:5px}
label{font-weight:600}
.datei input{position:absolute;width:1px;height:1px;opacity:0;padding:0;min-height:0}
fieldset{min-width:0;border:1px solid #ceded8;border-radius:9px;margin:12px 0}
fieldset label{display:flex;align-items:center;gap:6px}
input[type=checkbox]{width:20px;flex-shrink:0}
dialog{color:inherit;width:min(94%,760px);max-height:90dvh}
dialog::backdrop{background:#0b302f99}
output,#hinweis:not(:empty){display:block;background:#e1f3eb;padding:12px;border-radius:10px;margin-bottom:12px}
[role=alert]:not(:empty){color:#953729;font-weight:650;margin-block:10px}
#entwurf{border-color:#86b9ae}
#vorschau{border-left:4px solid #168375;padding-left:14px}
code{font-size:1rem}
</style>
<script src="/lernbereiche.js" data-register></script>
<script src="/kurszugang.js" data-nur-regeln></script>
<script src="/klassen.js"></script>
<script src="/klassenansicht.js"></script>
<header><a href="/?bereich=lk">Zur LK-Vorschau</a><strong>SommerChem</strong> · Lokal</header>
<main>
<h1>Klassen und Freigaben</h1>
<p>Der LK bleibt ohne Code. Klassencodes steuern die Anzeige im Unterricht. Verwende keine persönlichen Daten oder Passwörter.</p>
<section>
<h2>Arbeitsstand</h2>
<p id="stand">Schülerexport wird geprüft …</p>
<div class="zeile">
<label class="datei">Arbeitsdatei laden<input type="file" id="laden" accept=".json,application/json"></label>
<button id="sichern" disabled>Arbeitsdatei sichern</button>
<button id="export" disabled class="primaer">Schülerexport</button>
</div>
<small>Beim nächsten Start zuerst die letzte Arbeitsdatei laden. Sie enthält Codes und Archiv und bleibt privat außerhalb des Projekts. Nur <b>klassen.json</b> im Hauptordner neben index.html ersetzen. Danach die Schüleransicht neu laden.</small>
</section>
<div role="alert" id="fehler"></div>
<div role="status" id="hinweis"></div>
<div id="liste"></div>
<dialog id="entwurf" aria-labelledby="titel">
<form autocomplete="off">
<h2 id="titel"></h2>
<div class="felder">
<label>Klassenbezeichnung<input id="name" maxlength="60" required></label>
<label>Schuljahr<input id="jahr" placeholder="2026/27" required></label>
<label>Klassencode<input id="code" spellcheck="false" autocomplete="off" required></label>
<label>Zustand<select id="status"><option value="aktiv">Aktiv</option><option value="inaktiv">Deaktiviert</option><option value="archiviert">Archiviert</option></select></label>
</div>
<p><small id="format"></small></p>
<div id="module"></div>
<h3>Wirksam nach Übernahme</h3>
<output id="wirksam"></output>
<div role="alert" id="problem"></div>
<div class="zeile"><button class="primaer" id="anwenden">Entwurf übernehmen</button><button type="button" id="abbruch">Abbrechen</button></div>
</form>
</dialog>
<dialog id="pruefen" aria-labelledby="sicht">
<h2 id="sicht">Schülervorschau</h2>
<p>Geprüfter Arbeitsstand · reguläre Freigaben</p>
<div id="vorschau"></div>
<button id="fertig">Schließen</button>
</dialog>
</main>
<script>
'use strict';
const K = SommerChemKlassen, {register} = SommerChemBereiche;
const by = id => document.getElementById(id);
const dialog = by('entwurf'), form = dialog.querySelector('form');
const text = (tag,wert) => {
  const e = document.createElement(tag);
  e.textContent = wert;
  return e;
};
function aktion(titel,fn) {
  const b = text('button',titel);
  b.onclick = fn;
  return b;
}
let arbeit = {version:1,klassen:[],ausgemustert:[]}, schueler, aktuell, ungesichert = false;
function info(meldung,fehler = '') {
  by('hinweis').textContent = meldung;
  by('fehler').textContent = fehler;
}
function wirksam(k) {
  if (k.status !== 'aktiv') return 'Keine Freigabe · ' + (k.status === 'archiviert' ? 'archiviert' : 'deaktiviert');
  const zeilen = [];
  for (const [nr,m] of Object.entries(register[k.bereich].module)) {
    const ids = K.sichtbar(k.bereich,k,nr);
    if (ids.length) zeilen.push(m.titel + ' · ' + ids.map(id=>m.kapitel[id].titel).join(', '));
  }
  return zeilen.join(' / ') || 'Keine Kapitel freigegeben';
}
async function pruefen(daten) {
  K.validieren(daten,true);
  const klassen = [];
  for (const k of daten.klassen) {
    const kennung = await K.kennung(k.code);
    if (daten.ausgemustert.includes(kennung)) throw Error(k.name + ' · Dieser Code wurde bereits ersetzt.');
    const {id,stand,bereich,name,regeln} = k;
    if (k.status === 'aktiv') klassen.push({id,stand,bereich,name,regeln,kennung});
  }
  return K.validieren({version:1,klassen});
}
function vorschau(k) {
  const root = by('vorschau');
  function seite(modul,kapitel) {
    root.replaceChildren(text('h3',k.name));
    if (k.status === 'aktiv') SommerChemKlassenansicht.inhalt(root,k.bereich,k,{modul,kapitel},seite,true);
    else root.append(text('p','Keine gültige Zuordnung möglich. ' + wirksam(k)));
  }
  seite();
  by('pruefen').showModal();
}
by('fertig').onclick = ()=>by('pruefen').close();

function liste() {
  by('liste').replaceChildren();
  by('sichern').disabled = by('export').disabled = !aktuell;
  by('stand').textContent = !aktuell ? 'Bitte die zugehörige private Arbeitsdatei laden.' :
    (ungesichert ? 'Übernommene Änderungen · Arbeitsdatei noch sichern. ' : 'Geprüfter Stand. ') +
    (JSON.stringify(aktuell) === JSON.stringify(schueler) ? 'Entspricht dem lokalen Schülerexport.' : 'Der lokale Schülerexport weicht ab.');
  for (const bereich of K.bereiche) {
    const gruppe = document.createElement('section');
    gruppe.append(text('h2',register[bereich].titel));
    const daten = aktuell ? arbeit : schueler;
    const klassen = daten?.klassen.filter(k=>k.bereich === bereich) || [];
    if (!Object.keys(register[bereich].module).length)
      gruppe.append(text('p','Die Fachmodule werden vorbereitet. Kapitel lassen sich auswählen, sobald sie bereitstehen.'));
    if (aktuell) gruppe.append(aktion('Klasse anlegen',()=>bearbeiten(bereich)));
    for (const k of klassen) {
      const karte = document.createElement('article');
      karte.append(text('h3',k.name + (aktuell ? ' · ' + k.jahr : ' · Schülerexport')));
      karte.append(text('p',(k.status === 'aktiv' || !aktuell ? 'Aktiv · ' : '') + wirksam({...k,status:k.status || 'aktiv'})));
      const row = document.createElement('div');
      row.className = 'zeile';
      if (aktuell) row.append(text('code',k.code),aktion('Code kopieren',async()=>{
        try { await navigator.clipboard.writeText(k.code); info('Code kopiert.'); }
        catch { info('Bitte den angezeigten Code markieren und kopieren.'); }
      }),aktion('Bearbeiten',()=>bearbeiten(bereich,k)),aktion('Duplizieren',()=>bearbeiten(bereich,k,true)));
      row.append(aktion('Schülervorschau',()=>vorschau({...k,status:k.status || 'aktiv'})));
      karte.append(row);
      gruppe.append(karte);
    }
    by('liste').append(gruppe);
  }
}
function bearbeiten(bereich,vorlage,kopie = false) {
  const alt = kopie ? null : vorlage;
  const felder = [];
  by('titel').textContent = 'Entwurf · ' + (kopie ? 'Parallelklasse' : alt ? 'Klasse bearbeiten' : 'Neue Klasse');
  by('name').value = alt?.name || '';
  by('jahr').value = vorlage?.jahr || '';
  by('code').value = alt?.code || '';
  by('status').value = alt?.status || 'aktiv';
  by('format').textContent = K.format + (kopie ? ' Eigener Code erforderlich. Bitte die übernommenen Freigaben prüfen.' : '');
  by('problem').textContent = '';
  by('module').replaceChildren();
  for (const [nr,m] of Object.entries(register[bereich].module)) {
    if (!m?.kapitel) continue;
    const r = vorlage?.regeln[nr];
    const box = document.createElement('fieldset');
    box.append(text('legend',m.titel));
    if (vorlage && !r) box.append(text('p','Keine Regel hinterlegt. Dieses Modul bleibt vorerst gesperrt.'));
    const select = document.createElement('select');
    select.setAttribute('aria-label','Freigabe ' + m.titel);
    for (const [wert,titel] of Object.entries({gesperrt:'Gesperrt',einzeln:'Einzeln',alle:'Alle verfügbaren Kapitel'}))
      select.add(new Option(titel,wert));
    select.value = r?.modus || 'gesperrt';
    const checks = document.createElement('div');
    const allgemein = kurszugang.auswerten(m.regel,Object.keys(m.kapitel));
    const problem = kurszugang.fehler(m.regel,Object.keys(m.kapitel));
    if (problem) box.append(text('p','Übergeordnete Regel · ' + problem));
    for (const [id,seite] of Object.entries(m.kapitel)) {
      const label = document.createElement('label'), input = document.createElement('input');
      input.type = 'checkbox';
      input.value = id;
      input.checked = !!r?.liste.includes(id);
      input.disabled = !allgemein.erlaubt(id) || !seite?.titel || typeof seite.inhalt !== 'string' || !seite.inhalt.trim();
      label.append(input,(seite?.titel || id) + (input.disabled ? ' · allgemein gesperrt' : ''));
      checks.append(label);
    }
    select.oninput = ()=>{ checks.hidden = select.value !== 'einzeln'; };
    select.oninput();
    box.append(select,checks);
    by('module').append(box);
    felder.push(()=>[nr,{modus:select.value,liste:select.value === 'einzeln' ?
      Array.from(checks.querySelectorAll('input:checked'),el=>el.value) : []}]);
  }
  const entwurf = ()=>({bereich,status:by('status').value,regeln:Object.fromEntries(felder.map(f=>f()))});
  form.oninput = ()=>{ by('wirksam').textContent = wirksam(entwurf()); by('problem').textContent = ''; };
  form.oninput();
  form.onsubmit = async function speichern(e) {
    e.preventDefault();
    by('anwenden').disabled = true;
    try {
      const k = {...entwurf(),name:by('name').value.trim(),jahr:by('jahr').value.trim(),code:K.code(by('code').value),id:alt?.id || K.neu()};
      const ersatz = alt && alt.code !== k.code;
      k.stand = !alt || ersatz || alt.status !== k.status ? K.neu() : alt.stand;
      const daten = structuredClone(arbeit);
      if (ersatz) daten.ausgemustert.push(await K.kennung(alt.code));
      if (alt) daten.klassen[arbeit.klassen.indexOf(alt)] = k;
      else daten.klassen.push(k);
      const exportdaten = await pruefen(daten);
      if (!dialog.open || e.target.onsubmit !== speichern) return;
      if (ersatz && !confirm('Code ersetzen? Der bisherige Code und bestehende Zuordnungen verfallen nach der Übernahme.')) return;
      arbeit = daten;
      aktuell = exportdaten;
      ungesichert = true;
      dialog.close();
      liste();
      info(k.name + ' übernommen. Arbeitsdatei sichern und für die Schüleransicht exportieren.');
    } catch (err) { by('problem').textContent = err.message; }
    finally { by('anwenden').disabled = false; }
  };
  dialog.showModal();
}
by('abbruch').onclick = ()=>dialog.close();
dialog.onclose = ()=>form.reset();
function download(datei,daten) {
  const a = document.createElement('a');
  a.download = datei;
  a.href = URL.createObjectURL(new Blob([JSON.stringify(daten,null,2)+'\n'],{type:'application/json'}));
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
by('sichern').onclick = ()=>{
  download('SommerChem-Arbeit.json',arbeit);
  ungesichert = false;
  liste();
  info('Download gestartet. Arbeitsdatei mit Codes privat aufbewahren.');
};
by('export').onclick = ()=>{
  download('klassen.json',aktuell);
  info('Schülerexport gestartet. Ersetze klassen.json im Projektordner und lade die Schüleransicht neu.');
};
window.addEventListener('beforeunload',e=>{
  if (ungesichert) { e.preventDefault(); e.returnValue = true; }
});
by('laden').onchange = async e=>{
  const datei = e.target.files[0];
  e.target.value = '';
  if (!datei) return;
  by('laden').disabled = true;
  by('liste').inert = true;
  try {
    if (datei.size > 2000000) throw Error('Die Arbeitsdatei ist zu groß.');
    const daten = K.lesen(await datei.text());
    const exportdaten = await pruefen(daten);
    // Alte Arbeitsstände dürfen gesperrte Zuordnungen nicht wiederbeleben.
    for (const alt of arbeit.klassen) {
      const neu = daten.klassen.find(n=>n.id === alt.id);
      if (!neu || neu.bereich !== alt.bereich ||
          (alt.status !== neu.status && alt.stand === neu.stand) ||
          (alt.code !== neu.code && (neu.stand === alt.stand || !daten.ausgemustert.includes(await K.kennung(alt.code)))))
        throw Error(alt.name + ' · Arbeitsdatei passt nicht zum bisherigen Klassenstand.');
    }
    for (const k of schueler?.klassen || []) {
      const neu = daten.klassen.find(n=>n.id === k.id);
      if (!neu || neu.bereich !== k.bereich || (await K.kennung(neu.code) !== k.kennung &&
          (neu.stand === k.stand || !daten.ausgemustert.includes(k.kennung))))
        throw Error(k.name + ' · Bitte die zugehörige aktuelle Arbeitsdatei verwenden.');
    }
    if (arbeit.ausgemustert.some(h=>!daten.ausgemustert.includes(h))) throw Error('Diese Datei enthält einen veralteten Codestand.');
    if (ungesichert && !confirm('Ungesicherte Änderungen durch die geprüfte Arbeitsdatei ersetzen?')) return;
    arbeit = daten;
    aktuell = exportdaten;
    ungesichert = false;
    liste();
    info('Arbeitsdatei geladen und geprüft.');
  } catch (err) { info('',err.message); }
  finally {
    by('laden').disabled = false;
    by('liste').inert = false;
  }
};
(async()=>{
  by('laden').disabled = true;
  try {
    schueler = await K.laden();
    if (!schueler.klassen.length) aktuell = await pruefen(arbeit);
  } catch (err) { info('Der Schülerexport konnte nicht geladen werden. Bitte eine gültige Arbeitsdatei laden.',err.message); }
  by('laden').disabled = false;
  liste();
})();
</script>
</html>
