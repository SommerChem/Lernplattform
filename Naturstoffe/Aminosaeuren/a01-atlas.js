'use strict';

const aminosaeureAtlas = (() => {
  const klassen = {
    unpolar: 'Überwiegend unpolare Seitenkette',
    polar: 'Polare Seitenkette ohne übliche Ladung',
    sauer: 'Saure Seitenkette',
    basisch: 'Basische Seitenkette'
  };

  // Positionen beziehen sich auf die Zeichenebene. Leere Labels stehen für C-Atome im Ring.
  const kette = (...gruppen) => ({
    knoten: gruppen.map((label, index) => [120, 84 + 24 * index, label]),
    bindungen: gruppen.map((_, index) => [index - 1, index])
  });

  function gabel(knoten, bindungen, arme) {
    return {
      knoten: [...knoten, ...arme.map(([x, y, label]) => [x, y, label])],
      bindungen: [...bindungen, ...arme.map(([, , , von], index) => [von, knoten.length + index, arme[index][4] || 1])]
    };
  }

  function phenyl(mitOH) {
    const knoten = [[120, 82, 'CH₂'], [120, 105], [141, 117], [141, 141], [120, 153], [99, 141], [99, 117]];
    const bindungen = [[-1, 0], [0, 1], [1, 2, 2], [2, 3], [3, 4, 2], [4, 5], [5, 6, 2], [6, 1]];
    return mitOH ? gabel(knoten, bindungen, [[120, 176, 'OH', 4]]) : { knoten, bindungen };
  }

  const stoffe = [
    ['Alanin', 'Ala', 'A', 'unpolar', 'Methylgruppe –CH₃', kette('CH₃')],
    ['Arginin', 'Arg', 'R', 'basisch', 'Guanidinogruppe –NH–C(=NH)–NH₂', {
      knoten: [[120, 81, 'CH₂'], [120, 104, 'CH₂'], [120, 127, 'CH₂'], [120, 150, 'NH'], [120, 173, 'C'], [168, 183, 'NH₂'], [70, 183, 'HN']],
      bindungen: [[-1, 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6, 2]]
    }],
    ['Asparagin', 'Asn', 'N', 'polar', 'Carboxamidgruppe –C(=O)–NH₂', {
      knoten: [[120, 84, 'CH₂'], [120, 109, 'C'], [81, 137, 'O'], [165, 137, 'NH₂']],
      bindungen: [[-1, 0], [0, 1], [1, 2, 2], [1, 3]]
    }],
    ['Asparaginsäure', 'Asp', 'D', 'sauer', 'Zusätzliche Carboxygruppe –COOH', gabel([[120, 84, 'CH₂'], [120, 110, 'C']], [[-1, 0], [0, 1]], [[82, 138, 'O', 1, 2], [158, 138, 'OH', 1]])],
    ['Cystein', 'Cys', 'C', 'polar', 'Thiolgruppe –SH', kette('CH₂', 'SH')],
    ['Glutamin', 'Gln', 'Q', 'polar', 'Carboxamidgruppe –C(=O)–NH₂', {
      knoten: [[120, 82, 'CH₂'], [120, 106, 'CH₂'], [120, 130, 'C'], [81, 156, 'O'], [165, 156, 'NH₂']],
      bindungen: [[-1, 0], [0, 1], [1, 2], [2, 3, 2], [2, 4]]
    }],
    ['Glutaminsäure', 'Glu', 'E', 'sauer', 'Zusätzliche Carboxygruppe –COOH', gabel([[120, 84, 'CH₂'], [120, 108, 'CH₂'], [120, 132, 'C']], [[-1, 0], [0, 1], [1, 2]], [[82, 160, 'O', 2, 2], [158, 160, 'OH', 2]])],
    ['Glycin', 'Gly', 'G', 'unpolar', 'R ist ein H-Atom', kette('H')],
    ['Histidin', 'His', 'H', 'basisch', 'Imidazolring mit protonierbarem N-Atom', {
      knoten: [[120, 82, 'CH₂'], [120, 106], [90, 126], [102, 156, 'NH'], [138, 156], [149, 126, 'N']],
      bindungen: [[-1, 0], [0, 1], [1, 2, 2], [2, 3], [3, 4], [4, 5, 2], [5, 1]]
    }],
    ['Isoleucin', 'Ile', 'I', 'unpolar', 'Verzweigte Alkylgruppe –CH(CH₃)–CH₂–CH₃',
      gabel([[120, 84, 'CH'], [151, 110, 'CH₂'], [151, 137, 'CH₃']], [[-1, 0], [0, 1], [1, 2]], [[82, 110, 'CH₃', 0]])],
    ['Leucin', 'Leu', 'L', 'unpolar', 'Verzweigte Alkylgruppe –CH₂–CH(CH₃)₂',
      gabel([[120, 82, 'CH₂'], [120, 108, 'CH']], [[-1, 0], [0, 1]], [[80, 135, 'CH₃', 1], [160, 135, 'CH₃', 1]])],
    ['Lysin', 'Lys', 'K', 'basisch', 'Endständige Aminogruppe –NH₂', kette('CH₂', 'CH₂', 'CH₂', 'CH₂', 'NH₂')],
    ['Methionin', 'Met', 'M', 'unpolar', 'Thioethergruppe –S– zwischen zwei C-Atomen', kette('CH₂', 'CH₂', 'S', 'CH₃')],
    ['Phenylalanin', 'Phe', 'F', 'unpolar', 'Phenylring ohne zusätzliche polare Gruppe', phenyl(false)],
    ['Prolin', 'Pro', 'P', 'unpolar', 'Drei CH₂-Gruppen schließen den Ring zum N-Atom des Grundgerüsts', {
      knoten: [[137, 86, 'CH₂'], [91, 116, 'CH₂'], [45, 86, 'CH₂']],
      bindungen: [[-1, 0], [0, 1], [1, 2], [2, -2]]
    }],
    ['Serin', 'Ser', 'S', 'polar', 'Hydroxygruppe –OH', kette('CH₂', 'OH')],
    ['Threonin', 'Thr', 'T', 'polar', 'Hydroxygruppe –OH an einem CH der Seitenkette',
      gabel([[120, 84, 'CH']], [[-1, 0]], [[84, 112, 'HO', 0], [159, 112, 'CH₃', 0]])],
    ['Tryptophan', 'Trp', 'W', 'polar', 'Indolring mit N–H-Gruppe und großem aromatischem Anteil', {
      knoten: [[120, 78, 'CH₂'], [92, 102], [83, 130], [109, 151, 'NH'], [135, 131], [126, 103],
        [149, 81], [179, 91], [187, 120], [165, 141]],
      bindungen: [[-1, 0], [0, 1], [1, 2, 2], [2, 3], [3, 4], [4, 5, 2], [5, 1],
        [5, 6], [6, 7, 2], [7, 8], [8, 9, 2], [9, 4]]
    }],
    ['Tyrosin', 'Tyr', 'Y', 'polar', 'Phenylring mit para-ständiger Hydroxygruppe –OH', phenyl(true)],
    ['Valin', 'Val', 'V', 'unpolar', 'Verzweigte Alkylgruppe –CH(CH₃)₂',
      gabel([[120, 84, 'CH']], [[-1, 0]], [[78, 111, 'CH₃', 0], [162, 111, 'CH₃', 0]])]
  ].map(([name, code, kuerzel, klasse, merkmal, struktur]) => ({ name, code, kuerzel, klasse, merkmal, struktur }));

  function strukturSvg(stoff, einfuehrung = false) {
    const prolin = stoff.code === 'Pro';
    const grund = [[120, 43, 'C'], [45, 43, prolin ? 'N' : 'H₂N'], [187, 43, 'C'], [120, 15, 'H']];
    const grundbindungen = [[-1, -2], [-1, -3], [-1, -4]];
    if (prolin) {
      grund.push([23, 22, 'H']);
      grundbindungen.push([-2, -5]);
    }
    const carbonyl = -grund.length - 1;
    grund.push([208, 22, 'O'], [222, 58, 'OH']);
    grundbindungen.push([-3, carbonyl, 2], [-3, carbonyl - 1]);
    const knoten = index => index < 0 ? grund[-index - 1] : stoff.struktur.knoten[index];
    function linie(von, bis, abstand) {
      const [x1, y1, links] = knoten(von);
      const [x2, y2, rechts] = knoten(bis);
      const laenge = Math.hypot(x2 - x1, y2 - y1);
      const dx = (x2 - x1) / laenge;
      const dy = (y2 - y1) / laenge;
      function freiraum(label) {
        return label ? Math.min((label.length * 5 + 2) / Math.abs(dx), 10 / Math.abs(dy)) : 0;
      }
      const start = freiraum(links);
      const ende = freiraum(rechts);
      return `<line x1="${x1 + dx * start - dy * abstand}" y1="${y1 + dy * start + dx * abstand}"
        x2="${x2 - dx * ende - dy * abstand}" y2="${y2 - dy * ende + dx * abstand}"/>`;
    }
    function label([x, y, zeichen]) {
      return zeichen ? `<text x="${x}" y="${y}">${zeichen}</text>` : '';
    }
    return `<svg viewBox="0 0 240 193" width="240" height="193" aria-hidden="true" focusable="false">
      <rect x="8" y="2" width="230" height="67" rx="8" class="formel-rahmen"/>
      <g class="formel-basis">${grundbindungen.map(([von, bis, ordnung]) => ordnung === 2 ? linie(von, bis, -2) + linie(von, bis, 2) : linie(von, bis, 0)).join('')}
        ${grund.map(label).join('')}</g>
      <g class="formel-rest">${stoff.struktur.bindungen.map(([von, bis, ordnung]) => ordnung === 2
        ? linie(von, bis, -2.25) + linie(von, bis, 2.25) : linie(von, bis, 0)).join('')}
        ${stoff.struktur.knoten.map(label).join('')}</g>
      ${einfuehrung ? '<g class="atomhinweis"><path d="M111 51 L87 77 H69"/><text x="52" y="89">α-C-Atom</text></g>' : ''}
    </svg>`;
  }

  function abbildung(stoff, legende, einfuehrung = false) {
    const grund = stoff.code === 'Pro' ? 'HN, COOH und H, Ring zum N geschlossen' : 'H₂N, COOH und H';
    return {
      svg: strukturSvg(stoff, einfuehrung),
      alt: `${stoff.name}, ungeladene Form. Am zentralen Kohlenstoffatom: ${grund}. Seitenkette: ${stoff.merkmal}.`,
      legende
    };
  }

  const modelle = {Ala: 'l-alanin', Gly: 'atlas-gly', Pro: 'atlas-pro', Cys: 'atlas-cys', Asp: 'atlas-asp', Lys: 'atlas-lys'};

  function anzeigen(fachgrafik, modellkarte) {
    aminosaeureAtlas.modellkarte = modellkarte;
    const kategorien = Object.entries(klassen).map(([id, name]) => `<option value="${id}">${name}</option>`).join('');
    return `<aminosaeure-atlas>
      <div class="sheet atlas-filter">
        <h2>Seitenketten vergleichen</h2>
        <p>Die Strukturformeln zeigen die Verknüpfungen in <strong>ungeladener Schreibweise</strong>. Die Linien geben die Bindungspartner an. Die räumliche Konfiguration liest du im 3D-Modell ab. Der Rahmen kennzeichnet das Grundgerüst. Die Seitenkette beginnt an der Bindung unter dem zentralen C. Bei Prolin schließt sie sich zum N-Atom im Rahmen.</p>
        <p>Blende die Markierung aus. Grenze bei Serin das Grundgerüst selbst ab und prüfe dann mit dem Rahmen, welches OH zum Rest gehört.</p>
        <label><input type="checkbox" data-geruest checked> Grundgerüst und Rest hervorheben</label>
        <form aria-label="Aminosäuren filtern">
          <label for="atlas-suche">Name oder Kürzel</label>
          <input id="atlas-suche" type="search" placeholder="z. B. Ser oder S" autocomplete="off">
          <label for="atlas-klasse">Seitenkettentyp</label>
          <select id="atlas-klasse"><option value="">Alle Seitenkettentypen</option>${kategorien}</select>
          <button type="reset" class="btn">Filter zurücksetzen</button>
        </form>
        <p data-atlas-treffer role="status">${stoffe.length} von ${stoffe.length} Aminosäuren</p>
        <details>
          <summary>Wie sind die Seitenketten eingeteilt?</summary>
          <p>Saure und basische Seitenketten enthalten eine im betrachteten Bereich typischerweise deprotonierbare bzw. protonierbare Gruppe. In der Nähe von neutralem pH können sie negativ bzw. positiv geladen sein. Histidin kann in diesem Bereich protoniert oder ungeladen vorliegen. Die übrigen Seitenketten sind in der Nähe von neutralem pH meist ungeladen und hier nach ihren polaren Anteilen unterteilt.</p>
          <p>Tryptophan steht hier wegen seiner N–H-Gruppe bei den polaren Vertretern. Übersichten, die das Verhalten gegenüber Wasser stärker gewichten, ordnen es wegen seines großen aromatischen Anteils oft den überwiegend unpolaren zu. Auch bei Cystein kann die Zuordnung je nach Kriterium variieren.</p>
        </details>
      </div>
      <div class="atlas-karten">
        ${stoffe.map(stoff => `<article class="sheet atlas-karte" data-code="${stoff.code}">
          <div class="atlas-kennung"><h3>${stoff.name}</h3><span>${stoff.code} · ${stoff.kuerzel}</span></div>
          <p class="atlas-klasse">${klassen[stoff.klasse]}</p>
          ${fachgrafik(abbildung(stoff, stoff.merkmal))}
          ${modelle[stoff.code] ? '<details data-raummodell><summary>Räumliches Modell vergleichen</summary><div></div></details>' : ''}
        </article>`).join('')}
      </div>
    </aminosaeure-atlas>`;
  }

  customElements.define('aminosaeure-atlas', class extends HTMLElement {
    connectedCallback() {
      const form = this.querySelector('form');
      const markierung = this.querySelector('[data-geruest]');
      markierung.onchange = () => {
        for (const rahmen of this.querySelectorAll('.formel-rahmen')) rahmen.style.visibility = markierung.checked ? '' : 'hidden';
        for (const rest of this.querySelectorAll('.formel-rest')) rest.style.color = markierung.checked ? '' : 'inherit';
      };
      const suche = this.querySelector('#atlas-suche');
      const klasse = this.querySelector('#atlas-klasse');
      const status = this.querySelector('[data-atlas-treffer]');
      const karten = [...this.querySelectorAll('[data-code]')];
      const normalisieren = wort => wort.toLocaleLowerCase('de').replaceAll('ä', 'ae');
      const aktualisieren = () => {
        const wort = normalisieren(suche.value.trim());
        let treffer = 0;
        karten.forEach((karte, index) => {
          const stoff = stoffe[index];
          const passtZumNamen = !wort || (wort.length === 1 ? stoff.kuerzel.toLowerCase() === wort
            : normalisieren(stoff.name).includes(wort) || stoff.code.toLowerCase().startsWith(wort));
          karte.hidden = !passtZumNamen || Boolean(klasse.value && klasse.value !== stoff.klasse);
          if (!karte.hidden) treffer += 1;
        });
        status.textContent = treffer
          ? `${treffer} von ${stoffe.length} Aminosäuren`
          : 'Keine Treffer. Ändere die Suche oder den Seitenkettentyp.';
      };
      suche.addEventListener('input', aktualisieren);
      klasse.addEventListener('change', aktualisieren);
      form.addEventListener('submit', event => event.preventDefault());
      form.addEventListener('reset', event => {
        event.preventDefault();
        suche.value = '';
        klasse.value = '';
        aktualisieren();
      });
      for (const details of this.querySelectorAll('[data-raummodell]')) {
        details.addEventListener('toggle', () => {
          const slot = details.querySelector('div');
          if (!details.open) {
            slot.replaceChildren();
            return;
          }
          if (slot.firstChild) return;
          const stoff = stoffe.find(s => s.code === details.closest('[data-code]').dataset.code);
          const bild = abbildung(stoff, stoff.merkmal);
          slot.innerHTML = aminosaeureAtlas.modellkarte({
            id: modelle[stoff.code], titel: stoff.name, frage: 'Vergleiche das Grundgerüst und die Seitenkette in der räumlichen Ansicht.',
            bild: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(bild.svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace('</svg>', '<style>svg{background:#f4f8f6}text{font: bold 15px sans-serif;text-anchor:middle;dominant-baseline:central}line{stroke:#20434a;stroke-width:1.6}.formel-rahmen{fill:#e2eeea}.formel-rest{fill:#18504d}</style></svg>')),
            alt: bild.alt, legende: 'Ungeladene Strukturformel', quelle: stoff.code === 'Lys' ? 'wwPDB CCD LYS · endständige Aminogruppe für die ungeladene Schreibweise deprotoniert' : stoff.code === 'Asp' ? 'Idealisiertes Modell aus der L-Asparagin-Geometrie (Amidgruppe zu COOH umgebaut)' : 'Idealkoordinaten · wwPDB Chemical Component Dictionary',
            link: 'https://www.rcsb.org/ligand/' + (stoff.code === 'Asp' ? 'ASN' : stoff.code.toUpperCase())
          });
          slot.querySelector('[data-umschalten]').click();
        });
      }
      aktualisieren();
    }
  });

  return {
    anzeigen,
    serin: abbildung(stoffe.find(stoff => stoff.code === 'Ser'),
      'Serin in ungeladener Schreibweise. Die Beschriftung zeigt auf das Kohlenstoffatom zwischen der Aminogruppe und dem Carboxy-C. Nach unten führt die Bindung zur Seitenkette –CH₂–OH.', true)
  };
})();
