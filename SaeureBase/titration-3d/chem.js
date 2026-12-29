/* Ideale wässrige Lösungen bei 25 °C. Volumina in mL, Konzentrationen in mol/L.
   Additive Volumina, vollständige Dissoziation von NaOH und HCl,
   vernachlässigbarer Indikatoranteil. */
window.SommerChemTitration = (() => {
  'use strict';
  const initialVolume = 25, baseC = 0.1;
  const kw = 1e-14, ka = 10 ** -4.75;

  function eq(acid, c = 0.1) {
    if (acid !== 'hcl' && acid !== 'acetic') throw new RangeError('Unbekannte Säure');
    if (!Number.isFinite(c)) throw new RangeError('Ungültige Probenkonzentration');
    const milli = Math.round(c * 1000);
    if (milli < 60 || milli > 140 || Math.abs(c * 1000 - milli) > 1e-9) {
      throw new RangeError('Probenkonzentration von 0,060 bis 0,140 mol/L in Schritten von 0,001 mol/L wählen');
    }
    // Viertel-mL sind exakt repräsentierbar, auch beim Vergleich mit der Zugabe.
    return initialVolume * milli / (baseC * 1000);
  }

  function ph(acid, v, c = 0.1) {
    if (!Number.isFinite(v) || v < 0 || v > 50) throw new RangeError('Zugabe außerhalb des Messbereichs');
    const equivalence = eq(acid, c);
    const excess = (v - equivalence) * baseC / (initialVolume + v);
    const total = equivalence * baseC / (initialVolume + v);
    // Ladungsbilanz: [H₃O⁺] + [Na⁺] = [OH⁻] + [A⁻].
    // Bei Essigsäure gilt [A⁻] = total - [HA]. Auch im pH-Sprung gültig.
    let low = 0, high = 14;
    for (let i = 0; i < 50; i++) {
      const mid = (low + high) / 2;
      const h = 10 ** -mid;
      const ha = acid === 'acetic' ? total * h / (ka + h) : 0;
      if (h - kw / h + excess + ha > 0) low = mid;
      else high = mid;
    }
    return (low + high) / 2;
  }

  // Schematische Indikatorfarben. Sehr helles Blau steht für farblose Flüssigkeit.
  const clear = '#def4ff';
  const scales = {
    btb: [[6, '#ffbf08'], [7, '#36b956'], [7.6, '#1665e8']],
    phenol: [[8.2, clear], [8.8, '#ffb2da'], [10, '#ef168c']],
    // Beispielskala eines Indikatorgemischs. Farbton und Übergänge sind rezepturabhängig.
    universal: [
      [0,'#ba1731','Rot'],[1,'#e5232c','Rot'],[2,'#f34d1c','Rotorange'],
      [3,'#ff8521','Orange'],[4,'#ffb021','Goldgelb'],[5,'#ffdb18','Gelb'],
      [6,'#a8cd28','Gelbgrün'],[7,'#29ae51','Grün'],[8,'#00a595','Blaugrün'],
      [9,'#128ed3','Blau'],[10,'#2356d6','Blau'],[11,'#4435b5','Indigo'],
      [12,'#6327ad','Violett'],[13,'#7c218e','Violett'],[14,'#781367','Purpur']
    ],
    none: [[0, clear]]
  };
  function scale(indicator, pH) {
    if (typeof indicator !== 'string' || !Object.prototype.hasOwnProperty.call(scales, indicator))
      throw new RangeError('Unbekannter Indikator');
    if (!Number.isFinite(pH) || pH < 0 || pH > 14) throw new RangeError('pH außerhalb des Modellbereichs');
    return scales[indicator];
  }
  function colorName(indicator, pH) {
    const stops = scale(indicator, pH);
    if (indicator === 'universal') return stops[Math.round(pH)][2];
    if (indicator === 'none') return 'Farblos';
    if (indicator === 'phenol') {
      if (pH <= 8.2) return 'Farblos';
      if (pH <= 8.8) return 'Zartrosa';
      return pH < 10 ? 'Rosa' : 'Purpur';
    }
    if (pH <= 6) return 'Gelb';
    if (pH < 6.8) return 'Gelbgrün';
    if (pH <= 7.1) return 'Grün';
    return pH < 7.6 ? 'Blaugrün' : 'Blau';
  }
  function color(indicator, pH) {
    const stops = scale(indicator, pH);
    if (pH <= stops[0][0]) return stops[0][1];
    for (let i = 1; i < stops.length; i++) {
      const [a, left] = stops[i - 1], [b, right] = stops[i];
      if (pH > b) continue;
      const t = (pH - a) / (b - a);
      return '#' + [1, 3, 5].map(j => {
        const x = parseInt(left.slice(j, j + 2), 16);
        const y = parseInt(right.slice(j, j + 2), 16);
        return Math.round(x + t * (y - x)).toString(16).padStart(2, '0');
      }).join('');
    }
    return stops[stops.length - 1][1];
  }
  return Object.freeze({ph, eq, color, colorName});
})();
