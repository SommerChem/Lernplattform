'use strict';

const [zwitterionen,elektrophorese] = (()=>{
  const quelle='<p><small>Freie Aminosäuren in Wasser bei 25 °C · pKₛ nach Qing et al., <i>Chemical Reviews</i> (2022), Tab. 1, DOI 10.1021/acs.chemrev.1c00757. Für die Rechnung nehmen wir eine ideal verdünnte Lösung und feste Stufenwerte an. Die Tabelle gibt keine einheitliche Ionenstärke an. Andere Bedingungen können die Werte verschieben.</small></p>';
  const daten=`<div class="ion-data"><div><b>Glycin · Gly</b>R = H<br>2,34 · COOH<br>9,60 · NH₃⁺</div>
    <div><b>Glutaminsäure · Glu</b>R = (CH₂)₂–COOH<br>2,19 · COOH am Grundgerüst<br>4,25 · COOH im Rest<br>9,67 · NH₃⁺</div>
    <div><b>Lysin · Lys</b>R = (CH₂)₄–NH₃⁺<br>2,18 · COOH<br>8,95 · NH₃⁺ am Grundgerüst<br>10,53 · NH₃⁺ im Rest</div></div>`;
  const gly='Glycin · pKₛ₁ = 2,34 für Kation/Zwitterion und pKₛ₂ = 9,60 für Zwitterion/Anion.';
  const regel='Für zwei benachbarte Formen gilt im Modell c(Base)/c(Säure) = 10<sup>pH − pKₛ</sup>. Die Base ist jeweils die um ein Proton ärmere Form.';
  const m5=`<article class="sheet revision"><h2>Warum sieht Glycin wie ein Salz aus?</h2>
    <p>Glycin bildet farblose Kristalle. Beim starken Erhitzen zersetzt es sich. Es löst sich gut in Wasser, doch die reine wässrige Lösung leitet bei vergleichbarer Stoffmengenkonzentration viel schwächer als eine Kochsalzlösung. Wie können starke Anziehung im Kristall und wenige frei wandernde Ladungsträger zusammenpassen?</p>
    <div class="ion-data"><div><b>Strukturvergleich in A01–A03</b><p class="ion-equation">H₂N–CH₂–COOH</p>Ungeladene Schreibweise für die Bindungsfolge und den Vergleich der Gruppen.</div>
    <div><b>Kristall</b><p class="ion-equation">H₃N⁺–CH₂–COO⁻</p>Ein Zwitterion trägt beide Ladungszeichen. Die Ladungszahl z ist +1 − 1 = 0.</div>
    <div><b>In Wasser</b><p class="ion-equation">Kation ⇌ Zwitterion ⇌ Anion</p>Ein Gemisch im Gleichgewicht. Die Anteile ändern sich mit dem pH-Wert.</div></div>
    <p>Bei der Umzeichnung wandert formal ein Proton von der Carboxygruppe zur Aminogruppe. Das ist eine Bilanz. In Wasser können Lösungsmittelmoleküle die Übertragung vermitteln. Im Kristall gehören beide geladenen Stellen zum selben Teilchen, während in Kochsalz Na⁺ und Cl⁻ getrennte Ionen sind.</p></article>
    <article class="sheet revision"><h2>Wiederholung · Ladungen an den Gruppen bestimmen</h2>
    <p>Teile für die Formalladung die Bindungselektronen gleichmäßig auf beide Bindungspartner auf. In –NH₃⁺ besitzt das N-Atom vier Einfachbindungen. Ihm werden vier statt der fünf Valenzelektronen des freien Atoms zugeordnet, also +1. In –COO⁻ trägt in einer Grenzformel das einfach gebundene O die Formalladung −1. Die negative Ladung ist über beide O-Atome delokalisiert.</p>
    <p>Die <strong>Ladungszahl z</strong> ist die Summe aller Formalladungszahlen einschließlich der Seitenkette. Die Nettoladung beträgt z · e mit der Elementarladung e. Auch bei z = 0 können geladene Bereiche die Wechselwirkungen bestimmen.</p></article>
    <article class="sheet revision"><h2>Wie reagiert das Zwitterion?</h2>
    <p>Eine Brønsted-Säure gibt ein Proton ab, eine Base nimmt es auf. Ein konjugiertes Paar unterscheidet sich um genau ein H⁺. Verfolge in den beiden Gleichungen jeweils das H-Atom, das seinen Bindungspartner wechselt.</p>
    <h3>In saurer Lösung</h3><p class="ion-equation">H₃N⁺–CH₂–COO⁻ + H₃O⁺ ⇌ H₃N⁺–CH₂–COOH + H₂O</p>
    <p>Das Carboxylat nimmt ein Proton auf. Das Zwitterion ist hier die Base. Die Paare in der Reihenfolge Säure/Base sind Glycin-Kation/Zwitterion und H₃O⁺/H₂O.</p>
    <h3>In alkalischer Lösung</h3><p class="ion-equation">H₃N⁺–CH₂–COO⁻ + OH⁻ ⇌ H₂N–CH₂–COO⁻ + H₂O</p>
    <p>Die Ammoniumgruppe gibt ein Proton ab. Hier ist das Zwitterion die Säure. Die Paare sind Zwitterion/Glycin-Anion und H₂O/OH⁻. Das Zwitterion kann beide Rollen übernehmen und ist deshalb ein <strong>Ampholyt</strong>.</p>
    <p>Ein niedrigerer pH begünstigt protonenreichere Formen. Wie weit sich die Anteile verschieben, hängt vom jeweiligen pKₛ ab. <a href="#A05/modell">Vergleiche bei pH 2,34 und 5,97 die häufigsten Formen →</a></p></article>
    <article class="sheet revision"><h2>Vom Teilchen zur Stoffeigenschaft</h2><ul>
    <li><b>Feststoff.</b> Gegensätzlich geladene Gruppen benachbarter Zwitterionen ziehen einander an. Zusammen mit Wasserstoffbrücken-Wechselwirkungen stabilisiert das den Kristall. Eine Zersetzung beim Erhitzen darfst du nicht als normalen Schmelz- oder Siedevorgang deuten.</li>
    <li><b>Löslichkeit.</b> Wassermoleküle richten ihre O-Seite zur Ammoniumgruppe und ihre H-Seite zum Carboxylat aus. Diese Hydratation begünstigt das Lösen. Ihr stehen die Umordnung des Wassers und die Trennung der Gitterbausteine gegenüber. Ein großer unpolarer Rest verändert diese Bilanz.</li>
    <li><b>Leitfähigkeit.</b> Die geladenen Stellen eines Zwitterions lassen sich nicht wie freie Gegenionen trennen. Nahe der neutralen Reaktion überwiegen bei Glycin Zwitterionen. Kleine Mengen an Kationen und Anionen sowie weitere gelöste Ionen tragen dennoch zum Strom bei.</li></ul></article>`;
  const e5=`<article class="sample"><div class="over">Durchgearbeitetes Beispiel</div><h2>Wie viel Kation bleibt bei pH 2,94?</h2>
    <p>${gly} ${regel}</p>
    <ol><li>Wir nennen Kation, Zwitterion und Anion kurz K⁺, Z und A⁻. K⁺ bezeichnet hier das Glycin-Kation. Für Z ⇌ A⁻ ist c(A⁻)/c(Z) = 10<sup>2,94 − 9,60</sup> ≈ 2,2 · 10⁻⁷. Für eine Angabe in Zehntelprozent genügt der Vergleich K⁺/Z.</li>
    <li>Für das erste Paar ist c(Z)/c(K⁺) = 10<sup>2,94 − 2,34</sup> ≈ 3,98. Auf einen Teil K⁺ kommen knapp vier Teile Z.</li>
    <li>Der Kationenanteil ist 1/(1 + 10<sup>0,60</sup>) ≈ 0,201, also 20,1 %. Z erreicht rund 79,9 %. Die häufigste Form hat z = 0, doch im Mittel ergibt sich etwa +0,201.</li></ol>${quelle}</article>
    <article class="sample"><div class="over">Angeleitetes Beispiel</div><h2>Was kehrt sich bei pH 10,60 um?</h2><p>Bestimme das jetzt wichtige Paar. Berechne das Verhältnis und begründe das Vorzeichen des Mittelwerts. Prüfe mit dem <a href="#A05/modell">Teilchenmodell</a>.</p>
    <details><summary>Hinweis</summary><p>Vergleiche 10,60 mit beiden pKₛ-Werten. Bei welchem beträgt der Abstand genau eins?</p></details>
    <details class="loesungsweg"><summary>Musterlösung</summary><p>c(K⁺)/c(Z) = 10<sup>2,34 − 10,60</sup> ≈ 5,5 · 10⁻⁹. Das Kation fällt kaum ins Gewicht. c(A⁻)/c(Z) = 10<sup>10,60 − 9,60</sup> = 10. Von elf Teilen sind zehn Anionen, also etwa 90,9 %. Damit gilt z̄ ≈ −10/11 ≈ −0,909.</p></details></article>`;
  const m6=`<article class="sheet revision"><div class="over">Materialgestützte Vertiefung</div><h2>Was bedeutet ein Fleck auf der Startlinie?</h2>
    <p>Auf einem gepufferten Streifen wandern zwei Aminosäureproben in entgegengesetzte Richtungen. Eine dritte bleibt in der Mitte. Um das zu erklären, brauchst du die Verteilung der Ladungsformen aus <a href="#A05">A05</a>.</p>
    <p>Der <b>isoelektrische Punkt pI</b> ist der pH-Wert, bei dem die mittlere Nettoladung der betrachteten Aminosäure null ist. Ein Einzelteilchen besitzt zu jedem Zeitpunkt eine ganzzahlige Ladungszahl. Der Mittelwert z̄ ergibt sich, wenn du jede Ladungszahl mit dem Anteil dieser Form multiplizierst und die Beiträge addierst.</p>
    <p>Beispiel für 100 Teilchen mit den Ladungszahlen +1, 0 und −1, davon 8 positiv und 8 negativ.</p><p class="eq">(8 · 1 + 84 · 0 − 8 · 1) / 100 = 0</p>
    <p>Auch am pI werden Protonen übertragen. Die gesamte Lösung einschließlich Gegenionen bleibt bei jedem pH makroskopisch elektrisch neutral.</p></article>
    <article class="sheet revision"><h2>Material · pKₛ der einzelnen Stufen</h2><p>Die Reste sind hier im protonenreichen Zustand angegeben. Die Gruppennamen bezeichnen den typischen Ort der jeweiligen Abgabe. Die Zahlen beschreiben aufeinanderfolgende Gleichgewichte der ganzen Aminosäure.</p>${daten}${quelle}</article>
    <article class="sheet revision"><h2>Wiederholung · vom Gleichgewicht zum pI</h2>
    <p>Für Glycin stehen K⁺, Z und A⁻ für Kation, Zwitterion und Anion. In Wasser gilt</p>
    <p class="ion-equation">K⁺ + H₂O ⇌ Z + H₃O⁺<br>Z + H₂O ⇌ A⁻ + H₃O⁺</p>
    <p>${regel} Multipliziere die beiden Gleichgewichtsverhältnisse. Die Konzentration von Z kürzt sich heraus.</p>
    <p class="eq">c(A⁻)/c(K⁺) = 10<sup>2 pH − pKₛ₁ − pKₛ₂</sup></p>
    <p>Am pI gleichen sich die einfach geladenen Beiträge aus. Der Quotient ist 1, der Exponent also 0. Daraus folgt für diese drei Ladungsformen</p>
    <p class="eq">pI = (pKₛ₁ + pKₛ₂) / 2</p>
    <p><b>Mit ionisierbarer Seitenkette</b> lässt du pro abgegebenem Proton die Ladungszahl um eins sinken. Suche in der Folge die Null und verwende die pKₛ-Werte der beiden direkt angrenzenden Übergänge. Das ist eine Näherung, wenn weiter entfernte Ladungsstufen am pI nur sehr wenig beitragen. Entscheidend ist die Ladungsbilanz. Eine zweifach geladene Form zählt doppelt.</p></article>
    <article class="sheet revision"><h2>Wohin wandert die Probe?</h2>
    <p>Bei der Elektrophorese hält ein Puffer den pH auf dem Träger annähernd konstant. Die Gleichspannungsquelle verbindet hier die <b>Kathode</b> mit dem Minuspol und die <b>Anode</b> mit dem Pluspol. An der Kathode findet Reduktion statt, an der Anode Oxidation. Die Feldrichtung verläuft von + nach −. Auf positive Ionen wirkt die Kraft in Feldrichtung, auf negative entgegengesetzt.</p>
    <div class="ion-data"><div><b>pH &lt; pI</b>Protonenreichere Formen gewinnen an Gewicht. z̄ &gt; 0, Drift zur Kathode (−).</div><div><b>pH = pI</b>z̄ = 0. Die Mitte der Spur bleibt idealisiert am Start. Diffusion kann den Fleck verbreitern.</div><div><b>pH &gt; pI</b>Protonenärmere Formen gewinnen an Gewicht. z̄ &lt; 0, Drift zur Anode (+).</div></div>
    <p>Schon ein kleiner Überschuss einer geladenen Form kann die Richtung bestimmen, obwohl das Zwitterion noch überwiegt. Für die Strecke spielen zusätzlich Feldstärke, Zeit und die Beweglichkeit im Träger eine Rolle. <a href="#A06/modell">Vergleiche die Spuren bei vertauschten Polen →</a></p></article>`;
  const e6=`<article class="sample"><div class="over">Durchgearbeitetes Beispiel</div><h2>Wie trennst du Glycin von Glutaminsäure?</h2>${daten}
    <ol><li><b>Glycin.</b> R = H bleibt unverändert. Von H₃N⁺–CH₂–COOH aus ergibt sich +1 → 0 → −1. Die Abgaben bei 2,34 und 9,60 schließen die Null ein. pI = (2,34 + 9,60)/2 = 5,97.</li>
    <li><b>Glutaminsäure.</b> Beide COOH-Gruppen sind anfangs ungeladen. NH₃⁺ liefert +1. Zunächst entsteht ein Carboxylat, dann das zweite. Erst zuletzt gibt NH₃⁺ ein Proton ab. In der Folge +1 → 0 → −1 → −2 gehören 2,19 und 4,25 zur Null. pI ≈ (2,19 + 4,25)/2 = 3,22. Die letzte Stufe ist weit entfernt, denn 10<sup>3,22 − 9,67</sup> ≈ 3,5 · 10⁻⁷ ist das Verhältnis der zweifach zur einfach negativen Form.</li>
    <li><b>Entscheidung.</b> Wähle beispielsweise pH 4,00. Glycin ist im Mittel positiv und läuft zur Kathode, Glutaminsäure ist im Mittel negativ und läuft zur Anode. Die tatsächliche Auflösung prüfst du mit Referenzen.</li></ol>${quelle}</article>
    <article class="sample"><div class="over">Angeleitetes Beispiel</div><h2>Welche beiden Werte braucht Lysin?</h2><p>Beginne mit zwei Ammoniumgruppen und COOH. Notiere für jede Abgabe die neue Ladungszahl. Berechne den pI und sage die Richtung bei pH 8,00 voraus.</p>
    <details><summary>Hinweis</summary><p>Prüfe, wie viele positive Gruppen nach der ersten Abgabe einem Carboxylat gegenüberstehen.</p></details>
    <details class="loesungsweg"><summary>Musterlösung</summary><p>Beide NH₃⁺ liefern zusammen +2. Nach der Abgabe bei 2,18 verbleibt +1. Der Übergang bei 8,95 liefert 0, der bei 10,53 führt zu −1. Also pI ≈ (8,95 + 10,53)/2 = 9,74. Die zweifach positive Form hat dort relativ zur einfach positiven nur den Anteil 10<sup>2,18 − 9,74</sup> ≈ 2,75 · 10⁻⁸. Bei 8,00 &lt; 9,74 wandert Lysin zur Kathode (−).</p></details></article>`;
  function kapitel(nr,text,beispiele,split){
    const feld=nr===6, name=feld?'Elektrophorese':'Teilchenmodell';
    const material=feld?daten+'<p>'+regel+'</p>':'<p>'+gly+' '+regel+'</p>';
    const grenzen=feld?'Die Spuren zeigen den Schwerpunkt bei schnellem Protonenaustausch, gleichem Puffer-pH und ohne Strömung. Die Markierung springt für jedes Vorzeichen auf dieselbe Seite, auch wenn die Drift kaum messbar wäre. Diffusion, Adsorption und Unterschiede der Beweglichkeit sind ausgeblendet. Bei einem pH gleich dem auf zwei Stellen gerundeten Modell-pI gilt die Spur als ruhend.':'Die drei Symbolarten stehen für ganze Glycin-Teilchen. Plus und Minus im Zwitterion gehören zusammen. Die 100 Plätze werden nach den größten Rundungsresten verteilt. Wassermoleküle, Puffer und Gegenionen sind ausgeblendet. Die Anordnung zeigt weder Abstände noch Bindungen zwischen Teilchen.';
    return [{id:'information',titel:'Information & Wiederholung',text},{id:'beispiele',titel:'Beispiele',text:beispiele},
    {id:'modell',titel:name,text:`<article class="sheet"><h2>${feld?'Welche Probe wechselt die Richtung?':'Welche Glycinform überwiegt?'}</h2><p>${feld?'Wähle eine Probe und stelle ihren pI ein. Ändere den pH dann um einen Schritt nach oben und nach unten.':'Vergleiche die beiden geladenen Formen bei pH 5,97 und 7,00. Bleibt die häufigste Form gleich?'}</p><ladungs-labor ${feld?'feld':''}></ladungs-labor></article>
      <article class="sheet"><h2>Maßstab und Modellgrenzen</h2><p>${grenzen}</p><p>${regel} Die Rechnung beginnt bei einem relativen Anteil von 1 für die protonenreichste Form. Sie multipliziert von Stufe zu Stufe mit dem jeweiligen Verhältnis und teilt anschließend jeden Wert durch die Summe aller Werte. Aus diesen Anteilen folgt die mittlere Ladungszahl z̄. Sie ist dimensionslos wie pH, pKₛ und pI.</p>${material}${quelle}</article>`},
    ...[['ueben','Üben',ladungsAufgaben[nr].slice(0,split)],['vertiefung','Vertiefung',ladungsAufgaben[nr].slice(split)]].map(([id,titel,aufgaben])=>({id,titel,aufgaben,text:`<article class="sheet"><h2>Material · ${feld?'pKₛ nach Abgabestelle':'Glycin in Wasser'}</h2>${material}${quelle}<a href="#A0${nr}/modell">Zum Modell →</a></article>`}))];
  }
  return [kapitel(5,m5,e5,6),kapitel(6,m6,e6,6)];
})();
