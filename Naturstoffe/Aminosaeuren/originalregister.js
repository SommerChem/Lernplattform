'use strict';

const originalRegister = (() => {
  const eintraege = [
    {
      "id": "2020-nt-2-3-1",
      "jahr": 2020,
      "termin": "NT",
      "aufgabe": "2",
      "teil": "3.1",
      "blatt": 2,
      "pdf": 5,
      "titel": "Aminosäurebausteine und Verknüpfungsstelle",
      "kapitel": [
        "A01",
        "A03",
        "A08",
        "A09"
      ],
      "material": "Abb. 2 auf Blatt 2 (PDF-S. 5).",
      "kompetenz": "Zwischen der Formeldarstellung eines Tripeptids und den Strukturen seiner Einzelbausteine wechseln.",
      "passung": "Direkt · Untersuche auch, über welche Carboxygruppe die Bausteine verbunden sind."
    },
    {
      "id": "2020-nt-2-3-2",
      "jahr": 2020,
      "termin": "NT",
      "aufgabe": "2",
      "teil": "3.2",
      "blatt": 2,
      "pdf": 5,
      "titel": "Reaktion einer Peptidseitenkette",
      "kapitel": [
        "A10"
      ],
      "material": "Abb. 2 und Reaktionskontext in 3.2 auf Blatt 2 (PDF-S. 5).",
      "vorwissen": "Redoxreaktionen und Oxidationszahlen",
      "kompetenz": "Eine Reaktion an einer Peptidseitenkette chemisch einordnen und ihre Bedeutung im gegebenen Kontext erklären.",
      "passung": "Methodischer Bezug · Hier steht die Redoxreaktion im Vordergrund. A10 hilft beim Erkennen der Bindung."
    },
    {
      "id": "2020-nt-2-3-3",
      "jahr": 2020,
      "termin": "NT",
      "aufgabe": "2",
      "teil": "3.3",
      "blatt": 2,
      "pdf": 5,
      "titel": "Ladungszustände und Wanderung im elektrischen Feld",
      "kapitel": [
        "A05",
        "A06"
      ],
      "material": "Methodenangaben zu 3.3 auf Blatt 2 (PDF-S. 5).",
      "kompetenz": "Den Ladungszustand einer Aminosäure mit dem pH-Wert und ihrem Verhalten im elektrischen Feld verknüpfen.",
      "passung": "Direkt · Entscheide über die Wanderung aus der Ladung. Eine pI-Rechnung ist hier entbehrlich."
    },
    {
      "id": "2021-ht-ii-3",
      "jahr": 2021,
      "termin": "HT",
      "aufgabe": "II",
      "teil": "3",
      "blatt": 3,
      "pdf": 6,
      "titel": "Wechselwirkungen auf verschiedenen Strukturebenen",
      "kapitel": [
        "A10"
      ],
      "material": "Liste A–G zu Teil 3 auf Blatt 3 (PDF-S. 6).",
      "kompetenz": "Die Stabilisierung der Sekundärstruktur erklären und passende Seitenkettenpaare für höhere Strukturebenen auswählen.",
      "passung": "Direkt · Unterscheide Kontakte des Rückgrats von Kontakten zwischen Seitenketten."
    },
    {
      "id": "2021-nt-ii-2",
      "jahr": 2021,
      "termin": "NT",
      "aufgabe": "II",
      "teil": "2",
      "blatt": 2,
      "pdf": 5,
      "titel": "Aminosäurefragment und Stereozentrum",
      "kapitel": [
        "A01",
        "A02"
      ],
      "material": "Abb. 1 und 2 auf Blatt 1 (PDF-S. 4), Reaktionsbeschreibung in Teil 2 auf Blatt 2 (PDF-S. 5).",
      "auswahl": "1. und 2. Arbeitsauftrag nur zum Aminosäurefragment, 3. Arbeitsauftrag vollständig.",
      "vorwissen": "Lesen von Esterstrukturen",
      "kompetenz": "Aus einer größeren Molekülstruktur einen Aminosäurebaustein erschließen und stereochemisch beschreiben.",
      "passung": "Teilbezug · Beschränke dich auf das Aminosäurefragment. Zum Lesen der Ausgangsstruktur brauchst du zusätzlich Esterchemie."
    },
    {
      "id": "2022-ht-ii-1-1",
      "jahr": 2022,
      "termin": "HT",
      "aufgabe": "II",
      "teil": "1.1",
      "blatt": 1,
      "pdf": 4,
      "titel": "Chiralität und Lesen einer Peptidsequenz",
      "kapitel": [
        "A02",
        "A08",
        "A09"
      ],
      "material": "Sequenz und Bausteinangaben zu 1.1 auf Blatt 1 (PDF-S. 4).",
      "kompetenz": "Die räumliche Anordnung an einer Aminosäure erklären und eine Sequenz als Strukturformel darstellen.",
      "passung": "Direkt · Prüfe erst das Stereozentrum, dann die Verknüpfung im Kettenausschnitt."
    },
    {
      "id": "2022-ht-ii-1-2",
      "jahr": 2022,
      "termin": "HT",
      "aufgabe": "II",
      "teil": "1.2",
      "blatt": 1,
      "pdf": 4,
      "titel": "Sekundärstruktur aus einer Proteindarstellung",
      "kapitel": [
        "A10"
      ],
      "material": "Abb. 1 auf Blatt 1 (PDF-S. 4).",
      "kompetenz": "Wiederkehrende Strukturelemente in einem Proteinmodell erkennen und ihre Stabilisierung erklären.",
      "passung": "Direkt · Verbinde die Form des Modells mit den Wechselwirkungen im Rückgrat."
    },
    {
      "id": "2022-ht-ii-1-3",
      "jahr": 2022,
      "termin": "HT",
      "aufgabe": "II",
      "teil": "1.3",
      "blatt": 2,
      "pdf": 5,
      "titel": "Proteinstruktur und Wirkung von Erhitzen",
      "kapitel": [
        "A10",
        "A11"
      ],
      "material": "Abb. 2 und Angaben zu 1.3 auf Blatt 2 (PDF-S. 5).",
      "kompetenz": "Die Wirkung von Wärme auf zwei Proteinstrukturen anhand von Strukturinformationen vergleichen.",
      "passung": "Direkt · Vergleiche, welche Kontakte bei Erwärmung erhalten bleiben können."
    },
    {
      "id": "2022-nt-ii-2",
      "jahr": 2022,
      "termin": "NT",
      "aufgabe": "II",
      "teil": "2",
      "blatt": 2,
      "pdf": 5,
      "titel": "Aminosäurestruktur und Ende einer Peptidkette",
      "kapitel": [
        "A01",
        "A02",
        "A08",
        "A09"
      ],
      "material": "Endsequenz und Bausteinangaben zu Teil 2 auf Blatt 2 (PDF-S. 5).",
      "kompetenz": "Eine einzelne Aminosäure und einen Kettenabschluss in geeigneten Strukturformeln darstellen.",
      "passung": "Direkt · Beachte den Unterschied zwischen einem Kettenende und einem inneren Rest."
    },
    {
      "id": "2024-ht-ii-1-1",
      "jahr": 2024,
      "termin": "HT",
      "aufgabe": "II",
      "teil": "1.1",
      "blatt": 1,
      "pdf": 4,
      "titel": "Nachweis und Verhalten eines Proteins im sauren Milieu",
      "kapitel": [
        "A05",
        "A11",
        "A13"
      ],
      "material": "Versuchskontext und Angaben zu 1.1 auf Blatt 1 (PDF-S. 4).",
      "kompetenz": "Einen Proteinnachweis beschreiben und Änderungen der Proteinstruktur bei einer pH-Änderung erklären.",
      "passung": "Direkt · Trenne die Beobachtung beim Nachweis von der Erklärung der Denaturierung. A05 hilft bei der Protonierung."
    },
    {
      "id": "2024-ht-ii-1-2",
      "jahr": 2024,
      "termin": "HT",
      "aufgabe": "II",
      "teil": "1.2",
      "blatt": 1,
      "pdf": 4,
      "titel": "Proteinabbau und Fischer-Projektion",
      "kapitel": [
        "A01",
        "A03",
        "A08",
        "A09"
      ],
      "material": "Abb. 1 auf Blatt 1 (PDF-S. 4).",
      "kompetenz": "Aus einem Proteinausschnitt einen Baustein erschließen und in verschiedenen chemischen Darstellungen wiedergeben.",
      "passung": "Direkt · Unterscheide zwischen gebundenem Rest und freiem Baustein."
    },
    {
      "id": "2024-nt-ii-2-1",
      "jahr": 2024,
      "termin": "NT",
      "aufgabe": "II",
      "teil": "2.1",
      "blatt": 1,
      "pdf": 4,
      "titel": "Aminosäurebausteine experimentell identifizieren",
      "kapitel": [
        "A08",
        "A13"
      ],
      "material": "Verfahrensübersicht zu 2.1 auf Blatt 1 (PDF-S. 4).",
      "vorwissen": "Dünnschichtchromatografie",
      "kompetenz": "Die Funktion der Schritte eines Verfahrens zur Untersuchung eines Proteins erklären.",
      "passung": "Direkt in A08, methodisch in A13 · Unterscheide Spaltung, chromatografische Trennung und Sichtbarmachung."
    },
    {
      "id": "2024-nt-ii-2-2",
      "jahr": 2024,
      "termin": "NT",
      "aufgabe": "II",
      "teil": "2.2",
      "blatt": 2,
      "pdf": 5,
      "titel": "Strukturformel aus einer Proteinsequenz",
      "kapitel": [
        "A08",
        "A09"
      ],
      "material": "Sequenz und Bausteinangaben zu 2.2 auf Blatt 2 (PDF-S. 5).",
      "kompetenz": "Zwischen einer angegebenen Sequenz und der Strukturformel des Peptidausschnitts wechseln.",
      "passung": "Direkt · Prüfe die Leserichtung und kennzeichne die verbindende Gruppe."
    },
    {
      "id": "2024-nt-ii-2-3",
      "jahr": 2024,
      "termin": "NT",
      "aufgabe": "II",
      "teil": "2.3",
      "blatt": 2,
      "pdf": 5,
      "titel": "Räumliche Struktur und Stoffeigenschaften eines Proteins",
      "kapitel": [
        "A10",
        "A11"
      ],
      "material": "Abb. 2 und Strukturangaben zu 2.3 auf Blatt 2 (PDF-S. 5).",
      "kompetenz": "Informationen aus einem Proteinmodell nutzen, um Stoffeigenschaften und Wärmebeständigkeit zu erklären.",
      "passung": "Direkt · Begründe Wasserlöslichkeit und Wärmebeständigkeit jeweils mit passenden Strukturmerkmalen."
    }
  ];
  const termine = { HT: 'Haupttermin', NT: 'Nachtermin' };
  const jahre = [2019, 2020, 2021, 2022, 2023, 2024];
  const luecken = {
    '2019-HT': 'Amtliches Aufgabenheft und Anlagen fehlen als Beleg.',
    '2019-NT': 'Vollständiges Heft geprüft. Kein passender Teilauftrag zu diesem Modul.',
    '2020-HT': 'Teilbeleg zu Aufgabe II aus einer Verlagsfassung. Amtliche Aufgabenblätter und Anlagen fehlen.',
    '2023-HT': 'Vollständiges Heft geprüft. Kein passender Teilauftrag zu diesem Modul.',
    '2023-NT': 'Vollständiges Heft geprüft. Kein passender Teilauftrag zu diesem Modul.'
  };
  const kennung = eintrag => `${eintrag.jahr} ${termine[eintrag.termin]} · Aufgabe ${eintrag.aufgabe} · Teil ${eintrag.teil}`;
  const kapitelListe = () => naturstoffModul.gruppen.flatMap(gruppe => gruppe.kapitel).slice(0, 13);
  const kursweg = 'Öffne in itslearning deinen Chemie-LK-Kurs. Suche beim Kursmaterial zu den Abituraufgaben nach Jahr, Haupt- oder Nachtermin und Aufgabennummer.';
  const belegeLink = '<a href="#A15/beleglage">Beleglage aller Termine</a>';
  const zumRegister = '<a href="#A15">← Zum Register</a>';
  const option = (wert, titel) => `<option value="${wert}">${titel}</option>`;

  function register() {
    return `
      <a15-register class="a15 stack">
        <section class="sheet">
          <h2>Passende Teilaufgaben finden</h2>
          <p>${kursweg}</p>
          <form class="a15-filter" aria-label="Register filtern">
            <label for="a15-jahr">Jahr
              <select id="a15-jahr" name="jahr">
                ${option('', 'Alle Jahre')}${jahre.map(jahr => option(jahr, jahr)).join('')}
              </select>
            </label>
            <label for="a15-termin">Termin
              <select id="a15-termin" name="termin">
                ${option('', 'Alle Termine')}${Object.entries(termine).map(([id, titel]) => option(id, titel)).join('')}
              </select>
            </label>
            <label for="a15-kapitel">Thema
              <select id="a15-kapitel" name="kapitel">
                ${option('', 'Alle Kapitel')}${kapitelListe().map(({ id, titel }) => option(id, id + ' · ' + titel)).join('')}
              </select>
            </label>
            <button type="reset" class="btn">Filter zurücksetzen</button>
          </form>
          <p class="a15-status" role="status" aria-atomic="true"></p>
          <p class="warning" data-a15-ersatz hidden>Dieser Registerlink führt zu keiner belegten Teilaufgabe. Hier ist die Registerübersicht.</p>
        </section>
        <section aria-labelledby="a15-treffer">
          <h2 id="a15-treffer">Teilaufgaben im Register</h2>
          <p class="sheet" data-a15-leer hidden>Für diese Auswahl gibt es keinen Eintrag. ${belegeLink}</p>
          <div class="chapter-list">
            ${eintraege.map(e => `
              <a class="chapter-row" href="#A15/${e.id}" data-a15-id="${e.id}" data-jahr="${e.jahr}" data-termin="${e.termin}" data-kapitel="${e.kapitel.join(' ')}">
                <span><strong>${e.titel}</strong><small>${kennung(e)}</small><small>${e.kapitel.join(' · ')} · ${e.passung.split(' · ')[0]}</small></span>
                <b aria-hidden="true">→</b>
              </a>`).join('')}
          </div>
        </section>
      </a15-register>`;
  }

  function detail(e) {
    const links = kapitelListe().filter(k => e.kapitel.includes(k.id))
      .map(k => `<li><a href="#${k.id}">${k.id} · ${k.titel}</a></li>`).join('');
    return `
      <article class="sheet a15">
        <p class="a15-kennung">${kennung(e)}</p>
        <h2>${e.titel}</h2>
        <p>${e.kompetenz}</p><p><strong>Zum Üben</strong> · ${e.passung}</p>
        <dl class="a15-fundstelle">
          <dt>Fundstelle im Aufgabenheft</dt>
          <dd>Chemie-Abitur Baden-Württemberg · Blatt ${e.blatt}, PDF-Seite ${e.pdf}. Die PDF-Zählung beginnt beim Deckblatt.</dd>
          ${e.auswahl ? `<dt>Kapitelbezug innerhalb der Teilaufgabe</dt><dd>${e.auswahl}</dd>` : ''}
          <dt>Material</dt>
          <dd>${e.material} Für diesen Teil brauchst du keine separate Anlage.</dd>
          ${e.vorwissen ? `<dt>Zusätzliches Vorwissen</dt><dd>${e.vorwissen}</dd>` : ''}
        </dl>
        <h3>Passende Fachkapitel</h3>
        <ul class="a15-kapitel">${links}</ul>
        <h3>Original in itslearning suchen</h3>
        <p>Öffne deinen Chemie-LK-Kurs und suche nach <strong>${e.jahr} ${termine[e.termin]} · Aufgabe ${e.aufgabe}</strong>. Öffne im Aufgabenheft Teil ${e.teil}.</p>
        <p>${zumRegister}</p>
      </article>`;
  }

  function beleglage() {
    const zeilen = jahre.map(jahr => `
      <section class="sheet a15-jahr">
        <h3>${jahr}</h3>
        <dl class="a15-fundstelle">
          ${Object.entries(termine).map(([id, titel]) => {
            const anzahl = eintraege.filter(e => e.jahr === jahr && e.termin === id).length;
            return `<dt>${titel}</dt><dd>${luecken[jahr + '-' + id] ??
              `Vollständiges Heft geprüft. ${anzahl} ${anzahl === 1 ? 'Teilaufgabe' : 'Teilaufgaben'} im Register.`}</dd>`;
          }).join('')}
        </dl>
      </section>`).join('');
    return `
      <div class="a15 stack">
        <section class="sheet">
          <h2>Beleglage 2019–2024</h2>
          <p>Im Register stehen Teilaufgaben mit geprüften amtlichen Aufgabenblättern und den zugehörigen Materialien. Die Kapitelverweise zeigen, welche Inhalte du damit für 2028 üben kannst. Aufbau und Hilfsmittel richten sich bei der Bearbeitung nach dem jeweiligen historischen Heft.</p>
          <p>Für A04 (Polarimetrie), A07 (Titration und Puffer bei Aminosäuren) und A12 (koordinative Bindung) ist im geprüften Bestand kein eigener passender Arbeitsauftrag belegt.</p>
        </section>
        <div class="a15-jahre">${zeilen}</div>
        <p>${zumRegister}</p>
      </div>`;
  }

  const filter = { jahr: '', termin: '', kapitel: '' };
  customElements.define('a15-register', class extends HTMLElement {
    connectedCallback() {
      const form = this.querySelector('form');
      const status = this.querySelector('[role="status"]');
      const leer = this.querySelector('[data-a15-leer]');
      const karten = [...this.querySelectorAll('[data-a15-id]')];
      const felder = [...form.querySelectorAll('select')];
      const fragment = location.hash;
      this.querySelector('[data-a15-ersatz]').hidden = ['#A15', '#A15/register'].includes(fragment);

      function anzeigen() {
        let sichtbar = 0;
        for (const karte of karten) {
          const passt = felder.every(({ name, value }) =>
            !value || karte.dataset[name].split(' ').includes(value)
          );
          karte.hidden = !passt;
          if (passt) sichtbar++;
        }
        leer.hidden = sichtbar > 0;
        status.textContent = sichtbar === 1 ? '1 Teilaufgabe angezeigt' : `${sichtbar} Teilaufgaben angezeigt`;
      }

      for (const feld of felder) feld.value = filter[feld.name];
      form.addEventListener('change', () => {
        for (const feld of felder) filter[feld.name] = feld.value;
        anzeigen();
      });
      form.addEventListener('reset', event => {
        event.preventDefault();
        for (const feld of felder) {
          feld.value = '';
          filter[feld.name] = '';
        }
        anzeigen();
      });
      anzeigen();
    }
  });

  return [
    { id: 'register', titel: 'Aufgabenregister', darstellung: register },
    { id: 'beleglage', titel: 'Beleglage', darstellung: beleglage },
    ...eintraege.map(e => ({ id: e.id, titel: e.titel, imMenue: false, darstellung: () => detail(e) }))
  ];
})();
