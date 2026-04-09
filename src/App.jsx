import { useState, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════════
   RACE FUEL PLANNER — 21K Nespresso de Montréal Edition
   Beta v1.0 · April 18-19, 2026 · Parc Jean-Drapeau
   Näak + Maurten · Section-by-section nutrition plan
   ═══════════════════════════════════════════════════════════════ */

// ─── FONTS ───
const FONTS = {
  display: "'Anybody', sans-serif",
  body: "'DM Sans', sans-serif",
  mono: "'DM Mono', monospace",
};

// ─── COLORS ───
const C = {
  bg: "#0b110f",
  card: "#131b17",
  cardHover: "#1a2620",
  border: "rgba(100,180,140,0.12)",
  borderActive: "rgba(100,220,160,0.4)",
  text: "#e8f0ec",
  textSec: "#8fa898",
  textDim: "#5a7066",
  accent: "#3ddfa0",
  accentDim: "rgba(61,223,160,0.15)",
  danger: "#e8734a",
  warn: "#d4a843",
  naak: "#00c9a7",
  maurten: "#c8a951",
  xact: "#e8734a",
};

// ─── RACE DATA: 21K Nespresso de Montréal ───
const RACES = [
  {
    id: "10k",
    name: "10 KM",
    fullName: "10 km — Parc Jean-Drapeau",
    date: "Samedi 18 avril · 11h30",
    km: 10,
    elev: 15,
    timeLimit: "1h30",
    defaultMin: 35,
    minMin: 28,
    maxMin: 85,
    sections: [
      { n: "Départ → Pont de la Concorde", km: 2.5, elev: 5, type: "flat" },
      { n: "Boucle Île Ste-Hélène", km: 3.5, elev: 8, type: "rolling" },
      { n: "Retour → Circuit Gilles-Villeneuve", km: 2.5, elev: 2, type: "flat" },
      { n: "Sprint final → Arrivée", km: 1.5, elev: 0, type: "flat" },
    ],
  },
  {
    id: "21k",
    name: "DEMI-MARATHON",
    fullName: "21.1 km — Parc Jean-Drapeau",
    date: "Dimanche 19 avril · 8h00",
    km: 21.1,
    elev: 34,
    timeLimit: "3h00",
    defaultMin: 100,
    minMin: 62,
    maxMin: 175,
    sections: [
      { n: "Départ → Poussière de pierre (1er passage)", km: 1.8, elev: 4, type: "trail" },
      { n: "Île Ste-Hélène boucle nord", km: 3.2, elev: 8, type: "rolling" },
      { n: "Pont Jacques-Cartier aller", km: 2.5, elev: 10, type: "climb" },
      { n: "Boucle Île Notre-Dame", km: 4.5, elev: 4, type: "flat" },
      { n: "Circuit Gilles-Villeneuve", km: 3.5, elev: 2, type: "flat" },
      { n: "Retour poussière de pierre (2e passage)", km: 1.1, elev: 3, type: "trail" },
      { n: "Dernière boucle → Arrivée", km: 4.5, elev: 3, type: "flat" },
    ],
  },
];

// ─── BRAND + PRODUCT DATABASE ───
const BRANDS = {
  naak: {
    name: "Näak",
    accent: C.naak,
    tagline: "Montréal · Protéines d'insectes · Partenaire UTMB",
    products: [
      { id: "n1", name: "Ultra Energy Gel", carbs: 24, na: 120, caf: 0, type: "gel", cal: 100 },
      { id: "n2", name: "Ultra Energy Gel Caf", carbs: 24, na: 120, caf: 50, type: "gel", cal: 100 },
      { id: "n3", name: "Ultra Energy Drink Mix", carbs: 40, na: 300, caf: 0, type: "drink", cal: 160, ml: 500 },
      { id: "n4", name: "Ultra Energy Bar", carbs: 31, na: 150, caf: 0, type: "bar", cal: 200 },
      { id: "n5", name: "Ultra Energy Waffle", carbs: 28, na: 80, caf: 0, type: "bar", cal: 170 },
      { id: "n6", name: "Ultra Energy Chews", carbs: 30, na: 100, caf: 0, type: "chew", cal: 120 },
    ],
  },
  maurten: {
    name: "Maurten",
    accent: C.maurten,
    tagline: "Hydrogel technology · Utilisé par Kipchoge",
    products: [
      { id: "m1", name: "Gel 100", carbs: 25, na: 0, caf: 0, type: "gel", cal: 100 },
      { id: "m2", name: "Gel 100 Caf 100", carbs: 25, na: 0, caf: 100, type: "gel", cal: 100 },
      { id: "m3", name: "Gel 160", carbs: 40, na: 0, caf: 0, type: "gel", cal: 160 },
      { id: "m4", name: "Solid 160", carbs: 40, na: 0, caf: 0, type: "bar", cal: 160 },
      { id: "m5", name: "Solid 225", carbs: 56, na: 0, caf: 0, type: "bar", cal: 225 },
      { id: "m6", name: "Drink Mix 160", carbs: 40, na: 180, caf: 0, type: "drink", cal: 160, ml: 500 },
      { id: "m7", name: "Drink Mix 320", carbs: 80, na: 360, caf: 0, type: "drink", cal: 320, ml: 500 },
    ],
  },
  xact: {
    name: "XACT Nutrition",
    accent: C.xact,
    tagline: "Montréal depuis 2012 · Fournisseur officiel du ravito 21K MTL",
    official: true,
    products: [
      { id: "x1", name: "Barre Fruits Orange", carbs: 25, na: 10, caf: 0, type: "bar", cal: 100, onCourse: true },
      { id: "x2", name: "Barre Fruits Fraise", carbs: 25, na: 10, caf: 0, type: "bar", cal: 100, onCourse: true },
      { id: "x3", name: "Électrolytes Soupçon Citron", carbs: 2, na: 500, caf: 0, type: "electrolyte", cal: 8, ml: 500, onCourse: true },
      { id: "x4", name: "Barre Fruits Abricot", carbs: 25, na: 10, caf: 0, type: "bar", cal: 100 },
      { id: "x5", name: "Barre Fruits Cassis (Caf)", carbs: 25, na: 30, caf: 50, type: "bar", cal: 100 },
      { id: "x6", name: "Barre Fruits Citron (Caf)", carbs: 25, na: 30, caf: 50, type: "bar", cal: 100 },
      { id: "x7", name: "Barre Fruits Pomme Verte", carbs: 25, na: 10, caf: 0, type: "bar", cal: 100 },
      { id: "x8", name: "Barre Fruits Érable", carbs: 25, na: 10, caf: 0, type: "bar", cal: 100 },
      { id: "x9", name: "Électrolytes Citrus Bang (Caf)", carbs: 2, na: 500, caf: 50, type: "electrolyte", cal: 8, ml: 500 },
    ],
  },
};

const TYPE_LABELS = { gel: "Gels", drink: "Boissons", bar: "Solides", chew: "Chews", electrolyte: "Électrolytes" };
const TYPE_ICONS = { gel: "💧", drink: "🥤", bar: "🍫", chew: "🟠", electrolyte: "⚡" };

// ─── NUTRITION ENGINE ───
function generatePlan(race, targetMin, athlete, brandKey, selectedIds) {
  var brand = BRANDS[brandKey];
  var prods = brand.products.filter(function (p) { return selectedIds.includes(p.id); });
  if (prods.length === 0) prods = brand.products.filter(function (p) { return p.type === "bar" || p.type === "gel"; });

  var totalH = targetMin / 60;
  var sections = race.sections;

  // Weight-based cost distribution
  var weights = sections.map(function (s) {
    var base = s.km;
    if (s.type === "climb") base *= 1.3;
    if (s.type === "trail") base *= 1.1;
    return base;
  });
  var totalW = weights.reduce(function (a, b) { return a + b; }, 0);
  var sectionTimes = weights.map(function (w) { return (w / totalW) * totalH; });

  // Athlete params
  var carbsPerH = { advanced: 80, intermediate: 60, beginner: 45 }[athlete.level] || 60;
  var giMult = athlete.gi === "sensitive" ? 0.8 : athlete.gi === "strong" ? 1.1 : 1.0;
  var recoCarbsPerH = Math.round(carbsPerH * giMult);
  var adjCarbsPerH = athlete.customCarbsH || recoCarbsPerH;

  // Sweat / sodium / hydration
  var baseSR = athlete.sweat === "heavy" ? 1.1 : athlete.sweat === "light" ? 0.6 : 0.85;
  var naPerH = Math.round(baseSR * 700);
  var waterMlPerH = Math.round(baseSR * 1000); // sweat rate in ml/h

  // Find product types available
  var drinkProd = prods.find(function (p) { return p.type === "drink"; });
  var electroProd = prods.find(function (p) { return p.type === "electrolyte" && p.caf === 0; });
  var gelProd = prods.find(function (p) { return p.type === "gel" && p.caf === 0; });
  var barProd = prods.find(function (p) { return p.type === "bar" && p.caf === 0; });
  var mainCarbProd = gelProd || barProd; // fallback to bars if no gels (XACT)

  // Pre-race
  var preRace = [];
  if (drinkProd) {
    preRace.push({ product: drinkProd.name, qty: 1, timing: "2h avant le départ", note: "Avec 500ml d'eau — chargement glycogène" });
  } else if (electroProd) {
    preRace.push({ product: electroProd.name, qty: 1, timing: "1h avant le départ", note: "1 tab dans 500ml d'eau — pré-hydratation sodium" });
  }
  if (mainCarbProd) {
    preRace.push({ product: mainCarbProd.name, qty: 1, timing: "15 min avant le départ", note: "Dernier boost glucides" });
  }

  // On-course ravito note for XACT
  var onCourseProds = prods.filter(function (p) { return p.onCourse; });
  if (onCourseProds.length > 0) {
    preRace.push({ product: "📍 Ravitaillement parcours", qty: 0, timing: "Sur le parcours", note: "XACT " + onCourseProds.map(function (p) { return p.name; }).join(" + ") + " disponibles aux postes de ravito" });
  }

  // Section plans
  var plan = [];
  var cumTime = 0;
  var cumCarbs = 0;
  var cumNa = 0;
  var cumCal = 0;
  var totalCaf = 0;
  var cumWaterMl = 0;
  var productCount = {};

  for (var i = 0; i < sections.length; i++) {
    var sec = sections[i];
    var secTime = sectionTimes[i];
    var targetCarbs = Math.round(adjCarbsPerH * secTime);
    var targetNa = Math.round(naPerH * secTime);
    var secWaterMl = Math.round(waterMlPerH * secTime);

    var secProducts = [];
    var secCarbs = 0;
    var secNa = 0;
    var secCal = 0;
    var secCaf = 0;

    // For short races (10k < 50min), minimal nutrition needed
    if (race.id === "10k" && targetMin < 50) {
      if (i === 0 && mainCarbProd) {
        if (targetMin > 38) {
          secProducts.push({ product: mainCarbProd.name, qty: 1, timing: "km 2-3" });
          secCarbs += mainCarbProd.carbs;
          secNa += mainCarbProd.na;
          secCal += mainCarbProd.cal;
          productCount[mainCarbProd.name] = (productCount[mainCarbProd.name] || 0) + 1;
        }
      }
    } else {
      // Distribute products across sections
      var remaining = targetCarbs - secCarbs;

      // Prefer caffeinated product in last section
      var isLast = i === sections.length - 1;
      var cafProd = prods.find(function (p) { return p.caf > 0 && (p.type === "gel" || p.type === "bar"); });

      if (isLast && cafProd && totalCaf < 200 && remaining > 10) {
        secProducts.push({ product: cafProd.name, qty: 1, timing: "début de section" });
        secCarbs += cafProd.carbs;
        secNa += cafProd.na;
        secCal += cafProd.cal;
        secCaf += cafProd.caf;
        remaining = targetCarbs - secCarbs;
        productCount[cafProd.name] = (productCount[cafProd.name] || 0) + 1;
      }

      // Fill with gels or bars (XACT uses bars as primary carb source)
      var mainGel = prods.find(function (p) { return p.type === "gel" && p.caf === 0; }) || prods.find(function (p) { return p.type === "gel"; });
      var chew = prods.find(function (p) { return p.type === "chew"; });
      var solidProd = prods.find(function (p) { return p.type === "bar" && p.caf === 0; });

      // If no gels available (XACT), use bars as primary
      var primaryCarb = mainGel || solidProd;

      if (remaining > 15 && primaryCarb) {
        var nUnits = Math.min(Math.ceil(remaining / primaryCarb.carbs), 2);
        if (nUnits > 0) {
          secProducts.push({
            product: primaryCarb.name,
            qty: nUnits,
            timing: nUnits === 1 ? "milieu de section" : "début + milieu",
          });
          secCarbs += primaryCarb.carbs * nUnits;
          secNa += primaryCarb.na * nUnits;
          secCal += primaryCarb.cal * nUnits;
          productCount[primaryCarb.name] = (productCount[primaryCarb.name] || 0) + nUnits;
          remaining = targetCarbs - secCarbs;
        }
      }

      // Add chews or secondary solid if still short
      if (remaining > 12 && chew) {
        secProducts.push({ product: chew.name, qty: 1, timing: "fin de section" });
        secCarbs += chew.carbs;
        secNa += chew.na;
        secCal += chew.cal;
        productCount[chew.name] = (productCount[chew.name] || 0) + 1;
      } else if (remaining > 12 && solidProd && solidProd !== primaryCarb && sec.type === "flat") {
        secProducts.push({ product: solidProd.name, qty: 1, timing: "début (terrain plat)" });
        secCarbs += solidProd.carbs;
        secNa += solidProd.na;
        secCal += solidProd.cal;
        productCount[solidProd.name] = (productCount[solidProd.name] || 0) + 1;
      }

      // Drink or electrolyte for sodium
      if (drinkProd && secNa < targetNa * 0.5 && secTime > 0.25) {
        secProducts.push({ product: drinkProd.name, qty: 1, timing: "gorgées régulières" });
        secCarbs += drinkProd.carbs * 0.5;
        secNa += (drinkProd.na || 180) * 0.5;
        secCal += drinkProd.cal * 0.5;
        productCount[drinkProd.name] = (productCount[drinkProd.name] || 0) + 1;
      } else if (electroProd && secNa < targetNa * 0.5 && secTime > 0.2) {
        // Electrolyte tab (XACT) — one tab per ~30-45 min
        secProducts.push({ product: electroProd.name, qty: 1, timing: "dans ta flask / au ravito" });
        secNa += electroProd.na;
        secCal += electroProd.cal;
        productCount[electroProd.name] = (productCount[electroProd.name] || 0) + 1;
      }
    }

    cumCarbs += secCarbs;
    cumNa += secNa;
    cumCal += secCal;
    totalCaf += secCaf;
    cumWaterMl += secWaterMl;

    plan.push({
      section: sec,
      time: secTime,
      cumTime: cumTime + secTime,
      products: secProducts,
      carbs: Math.round(secCarbs),
      sodium: Math.round(secNa),
      cal: Math.round(secCal),
      caf: secCaf,
      waterMl: secWaterMl,
      waterCups: Math.round(secWaterMl / 200 * 10) / 10,
      targetCarbs: targetCarbs,
      alerts: [],
    });

    // Alerts
    if (secCarbs < targetCarbs * 0.5 && secTime > 0.2) {
      plan[plan.length - 1].alerts.push("Apport glucides sous-optimal (" + Math.round(secCarbs) + "g vs " + targetCarbs + "g cible)");
    }
    if (secCaf > 0 && totalCaf > 200) {
      plan[plan.length - 1].alerts.push("Caféine cumulée: " + totalCaf + "mg — attention si sensible");
    }

    cumTime += secTime;
  }

  return {
    plan: plan,
    preRace: preRace,
    totals: {
      carbs: Math.round(cumCarbs),
      sodium: Math.round(cumNa),
      cal: Math.round(cumCal),
      caf: totalCaf,
      carbsPerH: Math.round(cumCarbs / totalH),
      naPerH: Math.round(cumNa / totalH),
      waterMl: cumWaterMl,
      waterMlPerH: waterMlPerH,
      waterCups: Math.round(cumWaterMl / 200 * 10) / 10,
    },
    targets: { carbsPerH: adjCarbsPerH, naPerH: naPerH, waterMlPerH: waterMlPerH },
    productCount: productCount,
  };
}

// ─── HELPERS ───
function fmtTime(h) {
  var hrs = Math.floor(h);
  var mins = Math.round((h - hrs) * 60);
  if (hrs === 0) return mins + " min";
  return hrs + "h" + (mins < 10 ? "0" : "") + mins;
}

function pctBar(val, target, color) {
  var pct = Math.min((val / target) * 100, 120);
  return (
    <div style={{ position: "relative", height: 6, borderRadius: 3, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: 0, left: 0, height: "100%", borderRadius: 3,
        width: Math.min(pct, 100) + "%",
        background: pct > 100 ? C.warn : color || C.accent,
        transition: "width 0.6s ease",
      }} />
    </div>
  );
}

// ─── MAIN COMPONENT ───
export default function RaceFuelMTL() {
  var [step, setStep] = useState(0);
  var [race, setRace] = useState(null);
  var [targetMin, setTargetMin] = useState(100);
  var [athlete, setAthlete] = useState({ level: "intermediate", gi: "normal", sweat: "moderate", weight: 70, customCarbsH: null });
  var [brandKey, setBrandKey] = useState(null);
  var [selectedIds, setSelectedIds] = useState([]);
  var [result, setResult] = useState(null);

  // Auto-select all products when brand changes
  useEffect(function () {
    if (brandKey) {
      setSelectedIds(BRANDS[brandKey].products.map(function (p) { return p.id; }));
    }
  }, [brandKey]);

  function reset() {
    setStep(0); setRace(null); setTargetMin(100); setBrandKey(null);
    setSelectedIds([]); setResult(null);
    setAthlete({ level: "intermediate", gi: "normal", sweat: "moderate", weight: 70, customCarbsH: null });
  }

  function doGenerate() {
    var res = generatePlan(race, targetMin, athlete, brandKey, selectedIds);
    setResult(res);
    setStep(6);
  }

  function toggleProduct(id) {
    setSelectedIds(function (prev) {
      return prev.includes(id) ? prev.filter(function (x) { return x !== id; }) : prev.concat([id]);
    });
  }

  // ─── STYLES ───
  var containerStyle = {
    maxWidth: 480, margin: "0 auto", minHeight: "100vh",
    background: C.bg, color: C.text, fontFamily: FONTS.body,
    position: "relative", overflow: "hidden",
  };

  var headerStyle = {
    padding: "28px 20px 20px", textAlign: "center",
    borderBottom: "1px solid " + C.border,
    background: "linear-gradient(180deg, rgba(61,223,160,0.04) 0%, transparent 100%)",
  };

  var stepLabel = {
    fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 2.5,
    textTransform: "uppercase", color: C.textDim, marginBottom: 16,
  };

  var cardBase = {
    padding: "14px 16px", borderRadius: 10, marginBottom: 10, cursor: "pointer",
    border: "1px solid " + C.border, background: C.card,
    transition: "all 0.2s ease",
  };

  var btnPrimary = {
    width: "100%", padding: "14px", marginTop: 16, border: "none", borderRadius: 10,
    background: "linear-gradient(135deg, " + C.accent + ", #2bc88a)", color: "#0b110f",
    fontFamily: FONTS.body, fontSize: 15, fontWeight: 700, cursor: "pointer",
    boxShadow: "0 4px 20px rgba(61,223,160,0.2)",
  };

  var btnBack = {
    padding: "10px 18px", border: "1px solid " + C.border, borderRadius: 8,
    background: "transparent", color: C.textSec, fontFamily: FONTS.body,
    fontSize: 13, cursor: "pointer",
  };

  var sliderStyle = {
    width: "100%", height: 6, borderRadius: 3, appearance: "none", WebkitAppearance: "none",
    background: "rgba(255,255,255,0.08)", outline: "none", cursor: "pointer",
    accentColor: C.accent,
  };

  var pillActive = function (active, color) {
    return {
      padding: "8px 14px", borderRadius: 20, fontSize: 13, cursor: "pointer",
      border: active ? "1px solid " + (color || C.accent) : "1px solid " + C.border,
      background: active ? (color || C.accent) + "18" : "transparent",
      color: active ? (color || C.accent) : C.textSec,
      fontWeight: active ? 600 : 400,
      transition: "all 0.2s",
    };
  };

  // ─── PROGRESS BAR ───
  var totalSteps = 5;
  var progressPct = Math.min(((step) / totalSteps) * 100, 100);

  return (
    <div style={containerStyle}>
      <link href="https://fonts.googleapis.com/css2?family=Anybody:wght@400;600;800&family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />

      {/* ═══ HEADER ═══ */}
      <div style={headerStyle}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 9, letterSpacing: 3, color: C.textDim, marginBottom: 6 }}>
          BETA · 21K NESPRESSO DE MONTRÉAL
        </div>
        <div style={{ fontFamily: FONTS.display, fontSize: 26, fontWeight: 800, letterSpacing: -0.5, color: C.text }}>
          Race Fuel Planner
        </div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: C.textSec, marginTop: 4 }}>
          18-19 avril 2026 · Parc Jean-Drapeau
        </div>

        {step > 0 && step < 6 && (
          <div style={{ marginTop: 14, height: 3, borderRadius: 2, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
            <div style={{ height: "100%", borderRadius: 2, width: progressPct + "%", background: C.accent, transition: "width 0.4s ease" }} />
          </div>
        )}
      </div>

      {/* ═══ CONTENT ═══ */}
      <div style={{ padding: "20px 20px 80px" }}>

        {/* ── STEP 0: CHOOSE RACE ── */}
        {step === 0 && (
          <div>
            <div style={stepLabel}>Choisis ta course</div>
            {RACES.map(function (r) {
              var active = race && race.id === r.id;
              return (
                <div key={r.id} onClick={function () { setRace(r); setTargetMin(r.defaultMin); }} style={{
                  ...cardBase,
                  border: active ? "1px solid " + C.accent : "1px solid " + C.border,
                  background: active ? C.cardHover : C.card,
                  padding: "18px",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontFamily: FONTS.display, fontSize: 20, fontWeight: 800, color: active ? C.accent : C.text }}>{r.name}</div>
                      <div style={{ fontSize: 12, color: C.textSec, marginTop: 4 }}>{r.date}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 13, color: C.textSec }}>{r.km} km</div>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: C.textDim }}>+{r.elev}m D+</div>
                    </div>
                  </div>
                  <div style={{ marginTop: 8, fontSize: 11, color: C.textDim }}>
                    {r.sections.length} sections · Limite {r.timeLimit}
                  </div>
                </div>
              );
            })}
            {race && <button style={btnPrimary} onClick={function () { setStep(1); }}>C'est parti →</button>}
          </div>
        )}

        {/* ── STEP 1: TARGET TIME ── */}
        {step === 1 && race && (
          <div>
            <div style={stepLabel}>Temps cible</div>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontFamily: FONTS.display, fontSize: 48, fontWeight: 800, color: C.accent }}>
                {fmtTime(targetMin / 60)}
              </div>
              <div style={{ fontSize: 12, color: C.textSec, marginTop: 4 }}>
                Allure: {(targetMin / race.km).toFixed(1)} min/km
              </div>
            </div>

            <input type="range" min={race.minMin} max={race.maxMin} value={targetMin}
              onChange={function (e) { setTargetMin(parseInt(e.target.value)); }}
              style={sliderStyle} />

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontFamily: FONTS.mono, fontSize: 10, color: C.textDim }}>
              <span>{fmtTime(race.minMin / 60)}</span>
              <span>{fmtTime(race.maxMin / 60)}</span>
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
              <button style={btnBack} onClick={function () { setStep(0); }}>← Retour</button>
              <button style={{ ...btnPrimary, flex: 1, marginTop: 0 }} onClick={function () { setStep(2); }}>Suivant →</button>
            </div>
          </div>
        )}

        {/* ── STEP 2: ATHLETE PROFILE ── */}
        {step === 2 && (
          <div>
            <div style={stepLabel}>Ton profil</div>

            {/* Weight */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: C.textSec, marginBottom: 8 }}>Poids (kg)</div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <input type="range" min={45} max={110} value={athlete.weight}
                  onChange={function (e) { setAthlete(Object.assign({}, athlete, { weight: parseInt(e.target.value) })); }}
                  style={{ ...sliderStyle, flex: 1 }} />
                <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 600, color: C.accent, minWidth: 45 }}>
                  {athlete.weight} kg
                </span>
              </div>
            </div>

            {/* Level */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: C.textSec, marginBottom: 8 }}>Expérience nutrition en course</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[
                  { v: "beginner", l: "Débutant", d: "Jamais testé de plan" },
                  { v: "intermediate", l: "Intermédiaire", d: "Quelques courses" },
                  { v: "advanced", l: "Avancé", d: "Plan rodé" },
                ].map(function (opt) {
                  return (
                    <div key={opt.v} onClick={function () { setAthlete(Object.assign({}, athlete, { level: opt.v })); }}
                      style={pillActive(athlete.level === opt.v)}>
                      {opt.l}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* GI tolerance */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: C.textSec, marginBottom: 8 }}>Tolérance gastrique</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[
                  { v: "sensitive", l: "Sensible" },
                  { v: "normal", l: "Normal" },
                  { v: "strong", l: "Estomac en béton" },
                ].map(function (opt) {
                  return (
                    <div key={opt.v} onClick={function () { setAthlete(Object.assign({}, athlete, { gi: opt.v })); }}
                      style={pillActive(athlete.gi === opt.v)}>
                      {opt.l}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Carbs/h target */}
            {(function () {
              var baseCph = { advanced: 80, intermediate: 60, beginner: 45 }[athlete.level] || 60;
              var giM = athlete.gi === "sensitive" ? 0.8 : athlete.gi === "strong" ? 1.1 : 1.0;
              var reco = Math.round(baseCph * giM);
              var current = athlete.customCarbsH || reco;
              var isCustom = athlete.customCarbsH !== null && athlete.customCarbsH !== reco;
              return (
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 13, color: C.textSec, marginBottom: 4 }}>Apport glucides cible (g/h)</div>
                  <div style={{
                    fontSize: 11, color: C.textDim, marginBottom: 12, lineHeight: 1.5,
                    padding: "8px 12px", borderRadius: 8,
                    background: "rgba(61,223,160,0.04)", border: "1px solid " + C.border,
                  }}>
                    Basé sur ton profil ({athlete.level === "advanced" ? "avancé" : athlete.level === "beginner" ? "débutant" : "intermédiaire"}, gastro {athlete.gi === "sensitive" ? "sensible" : athlete.gi === "strong" ? "solide" : "normal"}), la recommandation est de <strong style={{ color: C.accent }}>{reco}g/h</strong>. Ajuste si tu sais que tu tolères plus ou moins en course.
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <input type="range" min={30} max={120} value={current}
                      onChange={function (e) {
                        var val = parseInt(e.target.value);
                        setAthlete(Object.assign({}, athlete, { customCarbsH: val === reco ? null : val }));
                      }}
                      style={{ ...sliderStyle, flex: 1 }} />
                    <span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 700, color: C.accent, minWidth: 60, textAlign: "right" }}>
                      {current}g/h
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontFamily: FONTS.mono, fontSize: 9, color: C.textDim }}>
                    <span>30g/h</span>
                    <span style={{ color: isCustom ? C.warn : C.accent, fontWeight: 600 }}>
                      {isCustom ? "Personnalisé" : "Recommandé ✓"}
                    </span>
                    <span>120g/h</span>
                  </div>
                </div>
              );
            })()}

            {/* Sweat */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 13, color: C.textSec, marginBottom: 8 }}>Niveau de transpiration</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[
                  { v: "light", l: "Léger" },
                  { v: "moderate", l: "Modéré" },
                  { v: "heavy", l: "Gros sueur" },
                ].map(function (opt) {
                  return (
                    <div key={opt.v} onClick={function () { setAthlete(Object.assign({}, athlete, { sweat: opt.v })); }}
                      style={pillActive(athlete.sweat === opt.v)}>
                      {opt.l}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button style={btnBack} onClick={function () { setStep(1); }}>← Retour</button>
              <button style={{ ...btnPrimary, flex: 1, marginTop: 0 }} onClick={function () { setStep(3); }}>Suivant →</button>
            </div>
          </div>
        )}

        {/* ── STEP 3: BRAND ── */}
        {step === 3 && (
          <div>
            <div style={stepLabel}>Ta marque</div>
            {Object.keys(BRANDS).map(function (key) {
              var b = BRANDS[key];
              var active = brandKey === key;
              return (
                <div key={key} onClick={function () { setBrandKey(key); }} style={{
                  ...cardBase,
                  border: active ? "1px solid " + b.accent : "1px solid " + C.border,
                  background: active ? b.accent + "12" : C.card,
                  padding: "16px 18px",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ fontFamily: FONTS.display, fontSize: 18, fontWeight: 700, color: active ? b.accent : C.text }}>
                      {b.name}
                    </div>
                    {b.official && (
                      <span style={{
                        fontSize: 9, fontFamily: FONTS.mono, letterSpacing: 1, padding: "3px 8px",
                        borderRadius: 4, background: b.accent + "20", color: b.accent, fontWeight: 600,
                      }}>RAVITO OFFICIEL</span>
                    )}
                  </div>
                  <div style={{ fontSize: 11, color: C.textDim, marginTop: 4 }}>{b.tagline}</div>
                </div>
              );
            })}
            <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
              <button style={btnBack} onClick={function () { setStep(2); }}>← Retour</button>
              {brandKey && <button style={{ ...btnPrimary, flex: 1, marginTop: 0 }} onClick={function () { setStep(4); }}>Suivant →</button>}
            </div>
          </div>
        )}

        {/* ── STEP 4: PRODUCT SELECTION ── */}
        {step === 4 && brandKey && (
          <div>
            <div style={stepLabel}>Tes produits</div>
            <div style={{ fontSize: 12, color: C.textSec, marginBottom: 16 }}>
              Coche uniquement ce que tu emporteras en course
            </div>

            {["gel", "drink", "electrolyte", "bar", "chew"].map(function (type) {
              var typeProds = BRANDS[brandKey].products.filter(function (p) { return p.type === type; });
              if (typeProds.length === 0) return null;
              return (
                <div key={type} style={{ marginBottom: 16 }}>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, color: C.textDim, marginBottom: 8, textTransform: "uppercase" }}>
                    {TYPE_ICONS[type]} {TYPE_LABELS[type]}
                  </div>
                  {typeProds.map(function (p) {
                    var sel = selectedIds.includes(p.id);
                    return (
                      <div key={p.id} onClick={function () { toggleProduct(p.id); }} style={{
                        ...cardBase,
                        marginBottom: 6,
                        padding: "12px 14px",
                        border: sel ? "1px solid " + BRANDS[brandKey].accent + "80" : "1px solid " + C.border,
                        background: sel ? BRANDS[brandKey].accent + "10" : C.card,
                        display: "flex", alignItems: "center", gap: 12,
                      }}>
                        <div style={{
                          width: 20, height: 20, borderRadius: 5, flexShrink: 0,
                          border: sel ? "2px solid " + BRANDS[brandKey].accent : "2px solid " + C.textDim,
                          background: sel ? BRANDS[brandKey].accent : "transparent",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          transition: "all 0.2s",
                        }}>
                          {sel && <span style={{ color: "#0b110f", fontSize: 13, fontWeight: 700 }}>✓</span>}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ fontSize: 13, fontWeight: 600, color: sel ? C.text : C.textSec }}>{p.name}</span>
                            {p.onCourse && (
                              <span style={{
                                fontSize: 8, fontFamily: FONTS.mono, letterSpacing: 0.5, padding: "2px 6px",
                                borderRadius: 3, background: "rgba(61,223,160,0.12)", color: C.accent, fontWeight: 600,
                              }}>SUR PARCOURS</span>
                            )}
                          </div>
                          <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>
                            {p.carbs}g carbs · {p.cal} cal{p.na > 0 ? " · " + p.na + "mg Na" : ""}{p.caf > 0 ? " · " + p.caf + "mg caf" : ""}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}

            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button style={btnBack} onClick={function () { setStep(3); }}>← Retour</button>
              <button style={{ ...btnPrimary, flex: 1, marginTop: 0 }} onClick={function () { setStep(5); }}>
                {selectedIds.length} produit{selectedIds.length > 1 ? "s" : ""} → Résumé
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 5: SUMMARY + GENERATE ── */}
        {step === 5 && race && brandKey && (
          <div>
            <div style={stepLabel}>Résumé</div>
            <div style={{ ...cardBase, cursor: "default", padding: "16px 18px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <div style={{ fontSize: 10, color: C.textDim, fontFamily: FONTS.mono, letterSpacing: 1 }}>COURSE</div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 3 }}>{race.name}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: C.textDim, fontFamily: FONTS.mono, letterSpacing: 1 }}>TEMPS CIBLE</div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 3, color: C.accent }}>{fmtTime(targetMin / 60)}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: C.textDim, fontFamily: FONTS.mono, letterSpacing: 1 }}>MARQUE</div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 3, color: BRANDS[brandKey].accent }}>{BRANDS[brandKey].name}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: C.textDim, fontFamily: FONTS.mono, letterSpacing: 1 }}>PRODUITS</div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 3 }}>{selectedIds.length} sélectionnés</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: C.textDim, fontFamily: FONTS.mono, letterSpacing: 1 }}>PROFIL</div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 3 }}>{athlete.weight}kg · {athlete.level}</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: C.textDim, fontFamily: FONTS.mono, letterSpacing: 1 }}>ALLURE</div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 3 }}>{(targetMin / race.km).toFixed(1)} min/km</div>
                </div>
                <div>
                  <div style={{ fontSize: 10, color: C.textDim, fontFamily: FONTS.mono, letterSpacing: 1 }}>GLUCIDES CIBLE</div>
                  <div style={{ fontSize: 14, fontWeight: 600, marginTop: 3, color: C.accent }}>
                    {(function () {
                      var baseCph = { advanced: 80, intermediate: 60, beginner: 45 }[athlete.level] || 60;
                      var giM = athlete.gi === "sensitive" ? 0.8 : athlete.gi === "strong" ? 1.1 : 1.0;
                      var reco = Math.round(baseCph * giM);
                      var current = athlete.customCarbsH || reco;
                      return current + "g/h";
                    })()}
                  </div>
                </div>
              </div>
            </div>

            <button style={{ ...btnPrimary, marginTop: 20, fontSize: 16, padding: "16px" }} onClick={doGenerate}>
              Générer mon plan nutrition 🏃
            </button>

            <button style={{ ...btnBack, width: "100%", marginTop: 10 }} onClick={function () { setStep(4); }}>← Modifier</button>
          </div>
        )}

        {/* ── STEP 6: RESULT ── */}
        {step === 6 && result && race && (
          <div>
            <div style={stepLabel}>Ton plan nutrition</div>

            {/* Totals dashboard */}
            <div style={{ ...cardBase, cursor: "default", padding: "16px 18px", marginBottom: 20, background: "linear-gradient(135deg, " + C.card + ", " + C.cardHover + ")" }}>
              <div style={{ fontFamily: FONTS.display, fontSize: 14, fontWeight: 700, marginBottom: 14, color: C.accent }}>
                {race.name} · {fmtTime(targetMin / 60)}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 9, letterSpacing: 1.5, color: C.textDim }}>GLUCIDES TOTAL</div>
                  <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>{result.totals.carbs}g</div>
                  <div style={{ fontSize: 11, color: C.textSec }}>{result.totals.carbsPerH}g/h (cible: {result.targets.carbsPerH}g/h)</div>
                  <div style={{ marginTop: 6 }}>{pctBar(result.totals.carbsPerH, result.targets.carbsPerH)}</div>
                </div>
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 9, letterSpacing: 1.5, color: C.textDim }}>SODIUM TOTAL</div>
                  <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>{result.totals.sodium}mg</div>
                  <div style={{ fontSize: 11, color: C.textSec }}>{result.totals.naPerH}mg/h</div>
                  <div style={{ marginTop: 6 }}>{pctBar(result.totals.naPerH, result.targets.naPerH)}</div>
                </div>
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 9, letterSpacing: 1.5, color: C.textDim }}>HYDRATATION</div>
                  <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2, color: "#5ba8d4" }}>{result.totals.waterMl}ml</div>
                  <div style={{ fontSize: 11, color: C.textSec }}>{result.totals.waterMlPerH}ml/h · ~{result.totals.waterCups} gobelets</div>
                  <div style={{ fontSize: 9, color: C.textDim, marginTop: 3 }}>1 gobelet ravito ≈ 200ml</div>
                </div>
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 9, letterSpacing: 1.5, color: C.textDim }}>CALORIES</div>
                  <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>{result.totals.cal}</div>
                </div>
                <div>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 9, letterSpacing: 1.5, color: C.textDim }}>CAFÉINE</div>
                  <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>{result.totals.caf}mg</div>
                </div>
              </div>
            </div>

            {/* Pre-race */}
            {result.preRace.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, color: C.textDim, marginBottom: 10 }}>
                  🌅 AVANT-COURSE
                </div>
                {result.preRace.map(function (pr, i) {
                  return (
                    <div key={i} style={{ ...cardBase, cursor: "default", padding: "12px 14px", marginBottom: 6 }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ fontSize: 13, fontWeight: 600 }}>{pr.product}</span>
                        <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: C.accent }}>{pr.timing}</span>
                      </div>
                      <div style={{ fontSize: 11, color: C.textDim, marginTop: 3 }}>{pr.note}</div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Section by section */}
            <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, color: C.textDim, marginBottom: 10 }}>
              📍 SECTION PAR SECTION
            </div>

            {result.plan.map(function (sec, i) {
              var typeColor = { climb: "#e8a44a", trail: "#b08d5a", flat: C.accent, rolling: "#7dc4a0" }[sec.section.type] || C.accent;
              return (
                <div key={i} style={{ ...cardBase, cursor: "default", padding: "14px 16px", marginBottom: 8, borderLeft: "3px solid " + typeColor }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{sec.section.n}</div>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.textDim, marginTop: 3 }}>
                        {sec.section.km} km · +{sec.section.elev}m · ~{fmtTime(sec.time)}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: C.accent }}>{sec.carbs}g carbs</div>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.textDim }}>{sec.sodium}mg Na</div>
                      <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: "#5ba8d4" }}>
                        💧 {sec.waterMl}ml{sec.waterCups >= 0.5 ? " · ~" + (sec.waterCups < 1 ? "½" : sec.waterCups >= 1.5 && sec.waterCups < 2 ? "1½" : Math.round(sec.waterCups)) + " gob." : ""}
                      </div>
                    </div>
                  </div>

                  {sec.products.length > 0 && (
                    <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 5 }}>
                      {sec.products.map(function (p, j) {
                        return (
                          <div key={j} style={{
                            padding: "8px 10px", borderRadius: 6,
                            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)",
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                          }}>
                            <span style={{ fontSize: 12, color: C.text }}>
                              {p.qty > 1 ? p.qty + "× " : ""}{p.product}
                            </span>
                            <span style={{ fontFamily: FONTS.mono, fontSize: 10, color: C.textSec }}>{p.timing}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {sec.products.length === 0 && (
                    <div style={{ marginTop: 8, fontSize: 11, color: C.textDim, fontStyle: "italic" }}>
                      Eau uniquement — section courte
                    </div>
                  )}

                  {sec.alerts.map(function (a, j) {
                    return (
                      <div key={j} style={{
                        marginTop: 6, padding: "6px 10px", borderRadius: 6, fontSize: 11,
                        background: C.warn + "10", border: "1px solid " + C.warn + "30", color: C.warn,
                      }}>
                        ⚠ {a}
                      </div>
                    );
                  })}
                </div>
              );
            })}

            {/* Shopping list */}
            <div style={{ marginTop: 24 }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, color: C.textDim, marginBottom: 10 }}>
                🛒 LISTE DE COURSES
              </div>
              <div style={{ ...cardBase, cursor: "default", padding: "14px 16px" }}>
                {Object.keys(result.productCount).map(function (name, idx) {
                  return (
                    <div key={idx} style={{
                      display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: 13,
                      borderBottom: idx < Object.keys(result.productCount).length - 1 ? "1px solid " + C.border : "none",
                    }}>
                      <span style={{ color: C.textSec }}>{name}</span>
                      <span style={{ fontWeight: 700, color: C.accent }}>{result.productCount[name]}×</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Disclaimer */}
            <div style={{
              marginTop: 24, padding: "14px 16px", borderRadius: 10,
              background: "rgba(61,223,160,0.04)", border: "1px solid " + C.border,
              fontSize: 11, color: C.textDim, lineHeight: 1.6,
            }}>
              <strong style={{ color: C.textSec }}>⚡ Version Beta</strong> — Ce plan est généré algorithmiquement. 
              Teste toujours ta nutrition à l'entraînement avant la course. Les besoins varient selon la météo le jour J, 
              ton état de forme et ta tolérance individuelle. Feedback bienvenu à <span style={{ color: C.accent }}>@fcasamayou</span>
            </div>

            {/* New simulation */}
            <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
              <button style={{ ...btnBack, flex: 1 }} onClick={reset}>← Nouvelle simulation</button>
              <button style={{ ...btnPrimary, flex: 1, marginTop: 0, fontSize: 13 }} onClick={function () {
                if (navigator.share) {
                  navigator.share({ title: "Race Fuel — " + race.name, text: "Mon plan nutrition pour le " + race.fullName, url: window.location.href });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Lien copié !");
                }
              }}>
                Partager 📤
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ═══ FOOTER ═══ */}
      <div style={{
        padding: "16px 20px", textAlign: "center", fontFamily: FONTS.mono, fontSize: 9,
        color: C.textDim, borderTop: "1px solid " + C.border,
      }}>
        Race Fuel Planner v1.0 Beta · Näak + Maurten + XACT · @fcasamayou
      </div>
    </div>
  );
}
