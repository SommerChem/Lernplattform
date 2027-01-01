#!/usr/bin/ruby
# Nur auf diesem Mac. Die Vorschau verändert weder Kursdateien noch Freischaltungen.
require 'webrick'
Dir.chdir(__dir__)
schueler = ARGV.include?('--schueler')
editor = ARGV.include?('--auftraege')
abort 'Der Auftragseditor benötigt den Lehrkraft-Starter.' if editor && schueler
port = schueler ? 18767 : 18765
host = "127.0.0.1:#{port}"
theme = 'ChemieLK_Abitur2028_Gleichgewicht/assets/js/theme.js'
ersatz = {}
unless schueler
  rules = File.read('freigaben.js', encoding: 'UTF-8')
  rules << "\nObject.values(window.kursFreigaben).forEach(rule => { rule.modus = 'alle'; rule.liste = []; });\nwindow.sommerChemVorschau = true;\n"
  design = File.read(theme, encoding: 'UTF-8')
  unless design.sub!(/^ +available=Array\.isArray\(earned\).*;$/, '            available=[...Object.keys(worlds),...Object.keys(badges)];')
    abort 'Die Designauswahl hat sich geändert. Bitte Vorschau prüfen.'
  end
  ersatz = {'freigaben.js'=>rules, theme=>design}
end
test = ARGV.include?('--test')
ziel = editor ? 'auftraege' : schueler ? '' : '?bereich=auswahl'
adresse = "http://#{host}/#{ziel}"
oeffnen = proc do
  puts "SommerChem · #{adresse}"
  unless ARGV.include?('--ohne-browser') || system('/usr/bin/open', adresse)
    warn "Bitte diese Adresse im Browser öffnen: #{adresse}"
  end
end

# Auch ältere, schon laufende Starter liefern die aktuelle index.html aus dem Projekt.
def eigene_vorschau?(port, schueler)
  require 'net/http'
  http = Net::HTTP.new('127.0.0.1', port, nil)
  http.open_timeout = http.read_timeout = 2
  seite = http.get('/index.html')
  return false unless seite.code == '200' && seite.body.b == File.binread('index.html')
  regeln = http.get('/freigaben.js')
  return false unless regeln.code == '200'
  schueler ? regeln.body.b == File.binread('freigaben.js') : regeln.body.include?('window.sommerChemVorschau = true')
rescue StandardError => e
  warn "Laufende Vorschau konnte nicht geprüft werden: #{e.message}"
  false
end

optionen = {
  BindAddress: '127.0.0.1', Port: port, DoNotListen: test, AccessLog: [],
  StartCallback: oeffnen,
  RequestCallback: proc do |req,res|
    raise WEBrick::HTTPStatus::Forbidden unless req['host'] == host && !req.path.split('/').any? { |part| part.start_with?('.') }
    raise WEBrick::HTTPStatus::Forbidden if req.path =~ /\.command(?:\/|$)/i
    res['Cache-Control'] = 'no-store'
  end
}
begin
  server = WEBrick::HTTPServer.new(optionen)
rescue Errno::EADDRINUSE
  abort "Port #{port} ist belegt. Keine passende SommerChem-Vorschau erkannt. Bitte das bisherige Vorschaufenster prüfen." unless eigene_vorschau?(port, schueler)
  puts 'Die Vorschau läuft bereits. Das ursprüngliche Terminalfenster bitte geöffnet lassen.'
  oeffnen.call
  exit
end
server.mount('/', WEBrick::HTTPServlet::FileHandler, Dir.pwd, FancyIndexing: false, NondisclosureName: ['.*','*.command'])
unless schueler
  # Keine eigenständig aufrufbare HTML-Datei im statischen Angebot.
  seite = DATA.read
  server.mount_proc('/auftraege') do |req,res|
    raise WEBrick::HTTPStatus::NotFound unless req.path == '/auftraege'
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
  pfade = ['index.html','bibliothek.html','Labor/bibliothek.js','Labor/bibliothek.css','periodensystem.html','Elemente/pse.js','Lernauftraege/auftraege.json','Lernauftraege/gruppen.js','Lernauftraege/ansicht.js','lernbereiche.js','kurszugang.js','fachseite.js','startseite.js','startseite.css','freigaben.js',theme,'Naturstoffe/Aminosaeuren/index.html','bilder/W17.jpg','kursdesign.css']
  pfade << 'auftraege' unless schueler
  # Auch neu eingebundene lokale Ressourcen in beiden Vorschau-Modi prüfen.
  %w[index.html bibliothek.html periodensystem.html Labor/index.html].each do |seite|
    pfade << seite
    File.read(seite).scan(/(?:src|href)="([^"?#:]+\.(?:js|css|svg|jpg|png|webp))(?:\?[^"]*)?"/i) do |asset,|
      pfade << File.expand_path(asset, File.dirname(seite)).delete_prefix(Dir.pwd + '/')
    end
  end
  pfade.uniq.each do |path|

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
      abort path if path == 'freigaben.js' && !res.body.include?('window.sommerChemVorschau = true')
    end
    res.body.close if res.body.respond_to?(:close)
    puts "OK #{path}"
  end
  exit
end
trap('INT') { server.shutdown }
puts "SommerChem · #{schueler ? 'Schüleransicht' : 'Lehrkraft-Vorschau'} auf http://#{host}/"
puts 'Zum Beenden in diesem Fenster Ctrl+C drücken.'
puts "Auftragseditor auf http://#{host}/auftraege" unless schueler
server.start
__END__
<!doctype html>
<html lang="de">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Lernaufträge · SommerChem</title>
<link rel="icon" href="/ChemieLK_Abitur2028_Gleichgewicht/assets/zeichen.svg">
<style>
*{box-sizing:border-box}
body{margin:0;background:#f3f6f4;color:#153637;font:16px/1.5 system-ui,sans-serif;overflow-wrap:anywhere}
header{display:flex;flex-wrap:wrap;align-items:center;gap:4px;background:#113938;color:white;padding:12px max(5%,(100% - 1040px)/2)}
header a{color:#c3ede0;order:1;margin-left:auto;display:flex;align-items:center;min-height:44px}
main{width:min(90%,1040px);margin:28px auto 80px}
h1,h2,h3,p{margin:0 0 .65em}
h1,h2{font:500 2rem/1.2 Georgia,serif}
h2{font-size:1.55rem}
h3{font-size:1.08rem}
section,dialog,article{background:white;border:1px solid #ceded8;border-radius:16px;padding:clamp(16px,3vw,26px)}
section,article{margin-bottom:16px}
small{color:#426360}
button,input,textarea,select,.datei{font:inherit;color:inherit;max-width:100%;min-width:0;min-height:44px;background:white;border-radius:9px;padding:8px 12px;border:1px solid #9ebbb4}
button,.datei{cursor:pointer;font-weight:600}
button:hover,.datei:hover{background:#e2f5ef}
button.primaer{background:#08685c;color:white;border-color:#08685c}
button:disabled{opacity:.55;cursor:default}
:focus-visible,.datei:focus-within{outline:3px solid #158278;outline-offset:3px}
.zeile{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-block:10px}
.felder{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:14px}
label{display:block;font-weight:600;margin:6px 0}
label :is(input,textarea,select){display:block;width:100%;margin-top:5px;font-weight:400}
textarea{resize:vertical;min-height:74px}
.datei input{position:absolute;width:1px;height:1px;opacity:0;padding:0;min-height:0}
fieldset{min-width:0;border:1px solid #ceded8;border-radius:12px;padding:14px;margin:12px 0;background:#f6faf8}
legend{font-weight:700;color:#08685c}
input[type=checkbox]{display:inline;width:20px;min-height:20px;margin-right:8px;vertical-align:middle}
dialog{color:inherit;width:min(94%,800px);max-height:92dvh}
dialog::backdrop{background:#0b302f99}
#hinweis:not(:empty){background:#e1f3eb;padding:12px;border-radius:10px;margin-bottom:12px}
[role=alert]:not(:empty){color:#953729;font-weight:650;margin-block:10px}
#speichern{position:sticky;bottom:-26px;background:white;padding:12px 0;border-top:1px solid #ceded8}
a{color:#08685c}
#kopie{width:100%}
</style>
<script src="/Lernauftraege/modell.js"></script>
<script src="/lernbereiche.js" data-editor></script>
<script src="/Lernauftraege/gruppen.js"></script>
<header><a href="/?bereich=auswahl">Zur Bereichsauswahl</a><strong>SommerChem</strong> · Lokal</header>
<main>
<h1>Lernaufträge</h1>
<p>Ein Link pro Lerngruppe zeigt ihre Aufgaben und alle gemeinsamen Aufträge. Fachinhalte bleiben für alle gleich. Die Links sind öffentlich einsehbar. Bitte keine persönlichen Daten eintragen.</p>
<section>
<h2>Arbeitsstand</h2>
<label>Lernbereich<select id="bereich"></select></label>
<p id="stand">Aufträge werden geladen …</p>
<div class="zeile">
<button id="neu" class="primaer" disabled>Neuer Lernauftrag</button>
<label class="datei">Datei laden<input type="file" id="laden" accept=".json,application/json" disabled></label>
<button id="export" disabled>Aufträge exportieren</button>
</div>
<small>Der Export enthält die Aufträge aller hier verwalteten Lernbereiche. Ersetze anschließend <b>Lernauftraege/auftraege.json</b> im Projekt und lade die Schüleransicht neu.</small>
</section>
<section>
<h2>Links für die Lerngruppen</h2>
<label>Adresse der Plattform<input id="basis" type="url" value="http://127.0.0.1:18767/"></label>
<small>Die lokale Adresse funktioniert nur auf diesem Mac. Zum Teilen die vollständige Adresse des veröffentlichten Projektordners einsetzen. Die Links funktionieren dort nach der Übertragung.</small>
<div id="gruppen"></div>
<input id="kopie" aria-label="Link zum Kopieren" readonly hidden>
</section>
<div role="alert" id="fehler"></div>
<div role="status" id="hinweis"></div>
<div id="liste"></div>
<dialog id="entwurf" aria-labelledby="titel">
<form autocomplete="off">
<h2 id="titel"></h2>
<label>Titel des Lernauftrags<input id="name" required></label>
<div class="felder">
<label>Lerngruppe<input id="gruppe" list="bekannt" placeholder="Alle" maxlength="32"></label>
<datalist id="bekannt"></datalist>
<label>Minuten<input id="minuten" type="number" min="1" required></label>
<label>Start (optional)<input id="start" type="date"></label>
<label>Frist (optional)<input id="bis" type="date"></label>
</div>
<small>Gruppe leer lassen für alle im gewählten Lernbereich. Sonst z. B. 8a, 9a oder 10a eingeben. Buchstaben A–Z, Ziffern und Bindestriche sind möglich. Die Frist endet um Mitternacht in Berlin.</small>
<label>Lernziel<textarea id="ziel" required></textarea></label>
<div id="teile"></div>
<button type="button" id="mehr">+ Teilaufgabe</button>
<label>Für das Heft<textarea id="sicherung" required></textarea></label>
<div role="alert" id="problem"></div>
<div class="zeile" id="speichern"><button class="primaer" id="anwenden">Entwurf übernehmen</button><button type="button" id="abbruch">Abbrechen</button></div>
</form>
</dialog>
</main>
<script>
'use strict';
const G = SommerChemAuftraege, M = LKAuftragModell;
const by = id => document.getElementById(id);
const dialog = by('entwurf'), form = dialog.querySelector('form');
const bereichswahl = by('bereich');
for (const id of G.bereiche) bereichswahl.add(new Option(SommerChemBereiche.register[id].titel,id));
if (G.bereiche.includes('klasse-10')) bereichswahl.value = 'klasse-10';
const bereich = () => bereichswahl.value;
const neu = ()=> 'a' + crypto.randomUUID();
function element(tag,text='',klasse='') {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = klasse;
  return el;
}
function aktion(titel,fn) {
  const b = element('button',titel);
  b.type = 'button';
  b.onclick = fn;
  return b;
}
let daten, geaendert = false;
function info(meldung='',fehler='') {
  by('hinweis').textContent = meldung;
  by('fehler').textContent = fehler;
}
function adresse() {
  const url = new URL(by('basis').value.trim());
  if (!['https:','http:'].includes(url.protocol) || url.username || url.password) throw Error();
  if (!url.pathname.endsWith('/') && !url.pathname.endsWith('/index.html')) url.pathname += '/';
  return url;
}
function links(ziel,gruppe,id,bereichId=bereich()) {
  const pfad = start=>G.link(bereichId,gruppe,id,start);
  const lokal = element('a','Lokal öffnen ↗');
  lokal.href = pfad('http://127.0.0.1:18767/');
  lokal.target = '_blank';
  lokal.rel = 'noopener';
  ziel.append(aktion(id?'Auftragslink kopieren':'Gruppenlink kopieren',async()=>{
    let url;
    try { url = pfad(adresse()); }
    catch { info('','Bitte eine vollständige Plattformadresse mit http oder https eintragen.'); by('basis').focus(); return; }
    by('kopie').hidden = false;
    by('kopie').value = url;
    try { await navigator.clipboard.writeText(url); info('Link kopiert.'); }
    catch { by('kopie').select(); info('Bitte den markierten Link kopieren.'); }
  }),lokal);
}
function anzeigen() {
  by('liste').replaceChildren();
  by('gruppen').replaceChildren();
  by('bekannt').replaceChildren();
  by('kopie').hidden = true;
  by('neu').disabled = by('export').disabled = false;
  const auftraege = daten.auftraege.filter(a=>a.bereich===bereich());
  by('stand').textContent = auftraege.length + ' Lernaufträge im gewählten Bereich · ' +
    (geaendert ? 'Änderungen noch exportieren.' : 'Geprüfter Stand. Die Schüleransicht liest die Datei im Projektordner.');
  const gruppen = new Set(auftraege.map(a=>a.gruppe || ''));
  for (const g of [...gruppen].sort()) {
    if (g) by('bekannt').append(new Option(g,g));
    const zeile = element('div','','zeile');
    zeile.append(element('strong',g || 'Alle · gemeinsame Aufgaben'));
    links(zeile,g);
    by('gruppen').append(zeile);
  }
  for (const a of auftraege) {
    const karte = element('article');
    const status = a.start && a.start>M.heute() ? 'Ab ' + a.start + ' · ' : '';
    karte.append(element('small',(a.gruppe || 'Alle')+' · '+status+M.frist(a.bis,M.heute())+' · '+a.minuten+' Min.'),element('h2',a.titel),element('p',a.ziel));
    const liste = element('ol');
    for (const t of a.aufgaben) liste.append(element('li',t.titel+(t.freiwillig?' (freiwillig)':'')));
    const row = element('div','','zeile');
    row.append(aktion('Bearbeiten',()=>bearbeiten(a)),aktion('Duplizieren',()=>bearbeiten(a,true)),aktion('Entfernen',()=>{
      if (!confirm('„'+a.titel+'“ aus dem nächsten Export entfernen? Der Link entfällt. Gespeicherte Antworten bleiben im Browser.')) return;
      daten.auftraege = daten.auftraege.filter(x=>x!==a);
      geaendert = true;
      anzeigen();
      info('Auftrag aus dem Arbeitsstand entfernt.');
    }));
    links(row,a.gruppe,a.id,a.bereich);
    karte.append(liste,row);
    by('liste').append(karte);
  }
}
function feld(ziel,titel,wert='',typ='input',pflicht=true) {
  const label = element('label',titel);
  const input = element(typ);
  input.value = wert;
  input.required = pflicht;
  label.append(input);
  ziel.append(label);
  return input;
}
function nummerieren() {
  [...by('teile').children].forEach((el,i)=>el.querySelector('legend').textContent='Teilaufgabe '+(i+1));
}
function teil(t={}) {
  const box = element('fieldset');
  box.append(element('legend'));
  const id = t.id || neu();
  const titel = feld(box,'Überschrift',t.titel);
  const text = feld(box,'Aufgabenstellung',t.text,'textarea');
  const typ = feld(box,'Antwortformat','','select');
  typ.add(new Option('Freitext','freitext'));
  typ.add(new Option('Zahl mit Selbstkontrolle','zahl'));
  typ.add(new Option('Auswahl mit Selbstkontrolle','auswahl'));
  typ.value = t.typ || 'freitext';
  const extra = element('div');
  box.append(extra);
  let lesen;
  function format() {
    extra.replaceChildren();
    if (typ.value === 'freitext') {
      const hinweis = feld(extra,'Hinweis (optional)',t.hinweis,'input',false);
      lesen = ()=>hinweis.value.trim() ? {hinweis:hinweis.value.trim()} : {};
      return;
    }
    const tipps = [0,1].map(i=>feld(extra,'Hinweis '+(i+1),t.hinweise?.[i]));
    const hinweise = ()=>tipps.map(el=>el.value.trim());
    if (typ.value === 'zahl') {
      const name = feld(extra,'Beschriftung des Zahlenfelds',t.feld);
      const soll = feld(extra,'Richtige Zahl mit gewünschter Genauigkeit',t.soll);
      const feedback = feld(extra,'Rückmeldung',t.feedback);
      lesen = ()=>({hinweise:hinweise(),feld:name.value.trim(),soll:soll.value.trim().replace(',','.'),feedback:feedback.value.trim()});
    } else {
      const optionen = element('div');
      function option(o={}) {
        const zeile = element('div','','felder');
        const oid = o.id || neu();
        const antwort = feld(zeile,'Antwort',o.text);
        const feedback = feld(zeile,'Rückmeldung',o.feedback);
        const label = element('label','Richtig');
        const radio = element('input');
        radio.type = 'radio';
        radio.name = id;
        radio.required = true;
        radio.checked = oid === t.richtig;
        label.prepend(radio);
        zeile.append(label,aktion('Option entfernen',()=>zeile.remove()));
        zeile.lesen = ()=>({id:oid,text:antwort.value.trim(),feedback:feedback.value.trim()});
        optionen.append(zeile);
      }
      (t.optionen || [{},{}]).forEach(option);
      extra.append(optionen,aktion('+ Option',()=>option()));
      lesen = ()=>{
        const rows = [...optionen.children];
        if (rows.length<2) throw Error('Bitte mindestens zwei Antwortoptionen anlegen.');
        return {hinweise:hinweise(),optionen:rows.map(row=>row.lesen()),richtig:rows.find(row=>row.querySelector('input:checked')).lesen().id};
      };
    }
  }
  typ.onchange = format;
  format();
  const label = element('label','Freiwillig');
  const freiwillig = element('input');
  freiwillig.type = 'checkbox';
  freiwillig.checked = !!t.freiwillig;
  label.prepend(freiwillig);
  box.append(label,aktion('Teilaufgabe entfernen',()=>{box.remove();nummerieren();}));
  box.lesen = ()=>({id,titel:titel.value.trim(),text:text.value.trim(),typ:typ.value,freiwillig:freiwillig.checked,...lesen()});
  by('teile').append(box);
  nummerieren();
  return titel;
}
function bearbeiten(vorlage,kopie=false) {
  const alt = kopie ? null : vorlage;
  const zielbereich = vorlage?.bereich || bereich();
  by('titel').textContent = kopie ? 'Auftrag duplizieren' : alt ? 'Auftrag bearbeiten' : 'Neuer Lernauftrag';
  by('name').value = vorlage?.titel || '';
  for (const k of ['gruppe','ziel','sicherung','start','bis','minuten']) by(k).value = vorlage?.[k] || '';
  by('problem').textContent = '';
  by('teile').replaceChildren();
  if (vorlage) vorlage.aufgaben.forEach(t=>teil(t));
  else teil();
  form.onsubmit = e=>{
    e.preventDefault();
    try {
      const g = G.gruppe(by('gruppe').value);
      if (g && !G.erlaubt(g)) throw Error('Ungültige Lerngruppe. Bitte nur Buchstaben A–Z, Ziffern und Bindestriche verwenden.');
      const a = {id:alt?.id || neu(),bereich:zielbereich,titel:by('name').value.trim(),
        ziel:by('ziel').value.trim(),sicherung:by('sicherung').value.trim(),minuten:Number(by('minuten').value),
        aufgaben:[...by('teile').children].map(box=>box.lesen())};
      if (g) a.gruppe = g;
      for (const k of ['start','bis']) if (by(k).value) a[k] = by(k).value;
      const auftraege = [...daten.auftraege];
      if (alt) auftraege[auftraege.indexOf(alt)] = a;
      else auftraege.push(a);
      daten = G.pruefen({version:1,auftraege});
      geaendert = true;
      dialog.close();
      anzeigen();
      info('Auftrag übernommen. Für die Schüleransicht exportieren und die Datei im Projekt ersetzen.');
    } catch (err) { by('problem').textContent = err.message; }
  };
  dialog.showModal();
  dialog.scrollTop = 0;
}
by('mehr').onclick = ()=>teil().focus();
by('abbruch').onclick = ()=>dialog.close();
by('neu').onclick = ()=>bearbeiten();
bereichswahl.onchange = ()=>{ if (daten) anzeigen(); };
by('export').onclick = ()=>{
  const a = element('a');
  a.download = 'auftraege.json';
  a.href = URL.createObjectURL(new Blob([JSON.stringify(daten,null,2)+'\n'],{type:'application/json'}));
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  geaendert = false;
  anzeigen();
  info('Download gestartet. Ersetze Lernauftraege/auftraege.json und lade die Schüleransicht neu.');
};
window.addEventListener('beforeunload',e=>{
  if (geaendert) { e.preventDefault(); e.returnValue = true; }
});
async function laden(datei) {
  by('laden').disabled = true;
  by('neu').disabled = true;
  by('liste').inert = true;
  try {
    const neu = datei ? G.pruefen(JSON.parse(await datei.text())) : await G.laden();
    if (geaendert && !confirm('Nicht exportierte Änderungen durch diese Datei ersetzen?')) return;
    daten = neu;
    geaendert = false;
    anzeigen();
    info();
  } catch (err) {
    info('',err instanceof SyntaxError ? 'Die Datei enthält kein gültiges JSON.' : err.message);
  } finally {
    by('laden').disabled = false;
    by('neu').disabled = !daten;
    by('liste').inert = false;
  }
}
by('laden').onchange = e=>{
  const datei = e.target.files[0];
  e.target.value = '';
  if (datei) laden(datei);
};
laden();
</script>
</html>
