// Amer Karim Resistivity and Wires - resistance from length and area, and the wire a resistance needs (no DOM)
(function (root) {
  'use strict';
  var PI = Math.PI;

  // Resistivities in ohm metres at room temperature
  var MATERIALS = {
    silver: { nameAr: 'فضة', rho: 1.6e-8 },
    copper: { nameAr: 'نحاس', rho: 1.7e-8 },
    aluminium: { nameAr: 'ألومنيوم', rho: 2.8e-8 },
    tungsten: { nameAr: 'تنجستن', rho: 5.6e-8 },
    iron: { nameAr: 'حديد', rho: 1.0e-7 },
    constantan: { nameAr: 'كونستانتان', rho: 4.9e-7 },
    nichrome: { nameAr: 'نيكروم', rho: 1.1e-6 }
  };

  function pos(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function material(key) {
    var k = String(key == null ? '' : key).trim().toLowerCase();
    if (!MATERIALS[k]) throw new Error('المادة ' + key + ' مش في الجدول');
    return Object.assign({}, MATERIALS[k], { key: k });
  }
  function list() {
    return Object.keys(MATERIALS).map(function (k) {
      return { key: k, nameAr: MATERIALS[k].nameAr, rho: MATERIALS[k].rho };
    });
  }

  // The area of a round wire from its diameter
  function areaFromDiameter(diameterM) {
    var d = pos(diameterM, 'القطر');
    return PI * d * d / 4;
  }
  function diameterFromArea(area) {
    return Math.sqrt(4 * pos(area, 'المساحة') / PI);
  }

  // R = rho L / A
  function resistance(rho, lengthM, areaM2) {
    return pos(rho, 'المقاومية') * pos(lengthM, 'الطول') / pos(areaM2, 'المساحة');
  }
  function resistanceOf(key, lengthM, areaM2) {
    return resistance(material(key).rho, lengthM, areaM2);
  }
  // The resistivity measured in the lab: rho = R A / L
  function resistivityFromLab(resistanceOhm, areaM2, lengthM) {
    return pos(resistanceOhm, 'المقاومة') * pos(areaM2, 'المساحة') / pos(lengthM, 'الطول');
  }
  function lengthForResistance(rho, wantedOhms, areaM2) {
    return pos(wantedOhms, 'المقاومة') * pos(areaM2, 'المساحة') / pos(rho, 'المقاومية');
  }
  function areaForResistance(rho, wantedOhms, lengthM) {
    return pos(rho, 'المقاومية') * pos(lengthM, 'الطول') / pos(wantedOhms, 'المقاومة');
  }

  // Which of the two materials the measured resistivity is closest to, with the percentage error
  function identify(rhoMeasured) {
    var r = pos(rhoMeasured, 'المقاومية');
    var best = null;
    list().forEach(function (m) {
      var err = Math.abs(r - m.rho) / m.rho * 100;
      if (!best || err < best.errorPercent) best = { key: m.key, nameAr: m.nameAr, rho: m.rho, errorPercent: err };
    });
    return best;
  }

  var api = {
    PI: PI,
    MATERIALS: MATERIALS,
    material: material,
    list: list,
    areaFromDiameter: areaFromDiameter,
    diameterFromArea: diameterFromArea,
    resistance: resistance,
    resistanceOf: resistanceOf,
    resistivityFromLab: resistivityFromLab,
    lengthForResistance: lengthForResistance,
    areaForResistance: areaForResistance,
    identify: identify
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Resistivity = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);