/* ==========================================================================
   RANKERS TUTORIALS — PROCEDURAL PARAMETRIC QUIZ ENGINE (MATHS & SCIENCE)
   Generates distinct Easy / Medium / Hard questions with exact answers,
   unique shuffled options, step-by-step solutions & stable signatures.
   ========================================================================== */

(function () {
  'use strict';

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x || 1;
  }

  function lcm(a, b) {
    return Math.abs((a * b) / gcd(a, b));
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function formatNum(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) return String(n);
    if (Number.isInteger(n)) return String(n);
    return Number(n.toFixed(2)).toString();
  }

  function hashSignature(qText, ansText) {
    const str = String(qText) + '||' + String(ansText);
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'h_' + (h >>> 0).toString(36);
  }

  // Ensures 4 strictly unique options and shuffles their order cleanly
  function buildMCQ(q, correctVal, distractors, exp, unit) {
    const suffix = unit ? ' ' + unit : '';
    const formatVal = function (v) {
      if (typeof v === 'number') return formatNum(v) + suffix;
      return String(v) + (unit && String(v).indexOf(unit.trim()) === -1 ? suffix : '');
    };

    const ansText = formatVal(correctVal);
    const seen = new Set([ansText]);
    const list = [ansText];

    for (let i = 0; i < distractors.length && list.length < 4; i++) {
      const txt = formatVal(distractors[i]);
      if (!seen.has(txt)) {
        seen.add(txt);
        list.push(txt);
      }
    }

    // Fallback numerical distractors if any candidate collided
    let delta = 1;
    while (list.length < 4) {
      let cand;
      if (typeof correctVal === 'number') {
        const sign = delta % 2 === 0 ? 1 : -1;
        const step = Math.ceil(delta / 2);
        const raw = correctVal + sign * step * (Math.abs(correctVal) >= 20 ? 5 : 1);
        cand = formatVal(raw === correctVal ? raw + 2 : raw);
      } else {
        cand = ansText + ' (Option ' + (list.length + 1) + ')';
      }
      if (!seen.has(cand)) {
        seen.add(cand);
        list.push(cand);
      }
      delta++;
      if (delta > 30) break;
    }

    const shuffled = shuffleArray(list);
    const ansIdx = shuffled.indexOf(ansText);
    return {
      id: 'proc_' + hashSignature(q, ansText) + '_' + randInt(100, 999),
      sig: hashSignature(q, ansText),
      q: q,
      opts: shuffled,
      ans: ansIdx,
      exp: exp,
      isProcedural: true
    };
  }

  /* ========================================================================
     SCIENCE NUMERICAL & PARAMETRIC GENERATORS (CLASSES 6–10)
     ======================================================================== */
  const SCIENCE_GENERATORS = {
    // Class 6 Science Ch 1: Components of Food (Vitamin/Mineral Deficiency & Tests)
    c6s_ch1: {
      easy: function () {
        const items = [
          { vit: 'Vitamin A', dis: 'Loss of vision / Night blindness', src: 'Carrots & Papaya' },
          { vit: 'Vitamin B1', dis: 'Beri-beri (weak muscles)', src: 'Whole grains & Pulses' },
          { vit: 'Vitamin C', dis: 'Scurvy (bleeding gums)', src: 'Amla & Citrus fruits' },
          { vit: 'Vitamin D', dis: 'Rickets (soft bent bones)', src: 'Sunlight & Milk' },
          { vit: 'Calcium', dis: 'Bone and tooth decay', src: 'Milk & Eggs' },
          { vit: 'Iodine', dis: 'Goitre (swollen neck gland)', src: 'Iodised salt & Seafood' },
          { vit: 'Iron', dis: 'Anaemia (weakness)', src: 'Spinach & Jaggery' }
        ];
        const x = pick(items);
        const others = shuffleArray(items.filter(function (i) { return i.vit !== x.vit; })).slice(0, 3).map(function (i) { return i.vit; });
        return buildMCQ(
          'Deficiency of which nutrient causes "' + x.dis + '"? (Rich source: ' + x.src + ')',
          x.vit, others,
          'Lack of ' + x.vit + ' leads to ' + x.dis + '.', ''
        );
      }
    },

    // Class 7 Science Ch 3: Acids, Bases and Salts (Indicators & Acids Matrix)
    c7s_ch3: {
      easy: function () {
        const acids = [
          { src: 'Vinegar', acid: 'Acetic acid' },
          { src: 'Ant’s sting', acid: 'Formic acid' },
          { src: 'Lemon & Orange', acid: 'Citric acid' },
          { src: 'Curd (Yogurt)', acid: 'Lactic acid' },
          { src: 'Spinach', acid: 'Oxalic acid' },
          { src: 'Tamarind & Grapes', acid: 'Tartaric acid' },
          { src: 'Amla', acid: 'Ascorbic acid (Vitamin C)' }
        ];
        const x = pick(acids);
        const others = shuffleArray(acids.filter(function (a) { return a.acid !== x.acid; })).slice(0, 3).map(function (a) { return a.acid; });
        return buildMCQ(
          'Which naturally occurring acid is present in ' + x.src + '?',
          x.acid, others,
          x.src + ' contains ' + x.acid + '.', ''
        );
      },
      medium: function () {
        const tests = [
          { sub: 'Lemon juice (Acid)', ind: 'Blue litmus paper', res: 'Turns Red' },
          { sub: 'Soap solution (Base)', ind: 'Red litmus paper', res: 'Turns Blue' },
          { sub: 'Baking soda solution (Base)', ind: 'Phenolphthalein', res: 'Turns Pink' },
          { sub: 'Vinegar (Acid)', ind: 'Phenolphthalein', res: 'Remains Colourless' },
          { sub: 'Soap solution (Base)', ind: 'Turmeric stain', res: 'Turns Reddish-Brown' },
          { sub: 'Dilute HCl (Acid)', ind: 'China rose indicator', res: 'Turns Dark Pink (Magenta)' },
          { sub: 'Milk of Magnesia (Base)', ind: 'China rose indicator', res: 'Turns Green' }
        ];
        const t = pick(tests);
        const allRes = ['Turns Red', 'Turns Blue', 'Turns Pink', 'Remains Colourless', 'Turns Reddish-Brown', 'Turns Dark Pink (Magenta)', 'Turns Green'];
        const others = shuffleArray(allRes.filter(function (r) { return r !== t.res; })).slice(0, 3);
        return buildMCQ(
          'What colour change occurs when ' + t.sub + ' is tested with ' + t.ind + '?',
          t.res, others,
          t.sub + ' with ' + t.ind + ' gives: ' + t.res + '.', ''
        );
      }
    },

    // Class 7 Science Ch 8: Light (Plane Mirror Numericals)
    c7s_ch8: {
      easy: function () {
        const d = randInt(2, 12);
        return buildMCQ(
          'An object is placed ' + d + ' m in front of a plane mirror. How far behind the mirror does the image form?',
          d, [2 * d, d / 2, d + 3],
          'In a plane mirror, image distance behind mirror = object distance in front = ' + d + ' m.', 'm'
        );
      },
      medium: function () {
        const d = randInt(2, 14);
        return buildMCQ(
          'If you stand ' + d + ' m in front of a plane mirror, what is the total distance between you and your image?',
          2 * d, [d, d + 2, 4 * d],
          'Distance = ' + d + ' (to mirror) + ' + d + ' (behind mirror) = ' + (2 * d) + ' m.', 'm'
        );
      },
      hard: function () {
        const d = randInt(5, 15);
        const shift = randInt(1, 3);
        return buildMCQ(
          'A candle is ' + d + ' m before a plane mirror. If the mirror is moved ' + shift + ' m CLOSER to the stationary candle, by how much does the image move closer to the candle?',
          2 * shift, [shift, d - shift, 2 * (d - shift)],
          'Moving mirror by ' + shift + ' m brings image ' + (2 * shift) + ' m closer to the stationary object.', 'm'
        );
      }
    },

    // Class 9 Science Ch 5: Fundamental Unit of Life (Osmosis & Organelles)
    c9s_ch5: {
      easy: function () {
        const orgs = [
          { org: 'Mitochondria', role: 'Powerhouse of the cell generating ATP energy' },
          { org: 'Lysosome', role: 'Suicide bag containing strong digestive enzymes' },
          { org: 'Ribosome', role: 'Tiny site where proteins are synthesized' },
          { org: 'Golgi apparatus', role: 'Modifies, packages and dispatches cellular materials' },
          { org: 'Chloroplast', role: 'Plastid carrying chlorophyll for photosynthesis in plants' },
          { org: 'Vacuole', role: 'Storage sac providing turgidity and rigidity in plant cells' }
        ];
        const x = pick(orgs);
        const others = shuffleArray(orgs.filter(function (o) { return o.org !== x.org; })).slice(0, 3).map(function (o) { return o.org; });
        return buildMCQ(
          'Which cell organelle acts as the "' + x.role + '"?',
          x.org, others,
          x.org + ': ' + x.role + '.', ''
        );
      },
      medium: function () {
        const cases = [
          { sol: 'Hypotonic solution (higher water outside)', res: 'Cell gains water by endosmosis and swells up', hint: 'Hypo = Hippo swell' },
          { sol: 'Isotonic solution (exact equal water concentration)', res: 'No net movement of water; cell stays exact same size', hint: 'Iso = Equal' },
          { sol: 'Hypertonic solution (very concentrated salt/sugar outside)', res: 'Cell loses water by exosmosis and shrinks (plasmolysis)', hint: 'Hyper = Shrinks' }
        ];
        const c = pick(cases);
        return buildMCQ(
          'A living plant cell is placed in a ' + c.sol + '. What happens to the cell?',
          c.res,
          ['Cell immediately bursts its rigid cellulose wall', 'Nucleus exits the cell wall', 'Cell gains water by endosmosis and swells up', 'Cell loses water by exosmosis and shrinks (plasmolysis)'].filter(function (v) { return v !== c.res; }),
          c.hint + ': ' + c.res + '.', ''
        );
      },
      hard: function () {
        const n = pick([8, 14, 16, 20, 24, 46]);
        return buildMCQ(
          'A body cell of an organism contains ' + n + ' chromosomes. How many chromosomes will each gamete (after meiosis) and each daughter cell (after mitosis) receive?',
          'Gamete: ' + (n / 2) + ', Mitosis daughter: ' + n,
          ['Gamete: ' + n + ', Mitosis daughter: ' + (n / 2), 'Both receive ' + n, 'Both receive ' + (n / 2)],
          'Mitosis keeps chromosome count identical (' + n + '), while Meiosis halves it (' + (n / 2) + ') for gametes.', ''
        );
      }
    },

    // Class 9 Science Ch 6: Tissues
    c9s_ch6: {
      easy: function () {
        const tis = [
          { t: 'Apical meristem', fn: 'Growth in length at root and shoot tips' },
          { t: 'Lateral meristem (Cambium)', fn: 'Increase in girth/thickness of stem and root' },
          { t: 'Collenchyma', fn: 'Flexibility in young stems without breaking' },
          { t: 'Sclerenchyma', fn: 'Hard stiffness like coconut husk (lignified dead cells)' },
          { t: 'Xylem', fn: 'Upward transport of water and minerals' },
          { t: 'Phloem', fn: 'Transport of prepared food from leaves' }
        ];
        const x = pick(tis);
        const others = shuffleArray(tis.filter(function (i) { return i.t !== x.t; })).slice(0, 3).map(function (i) { return i.t; });
        return buildMCQ(
          'Which plant tissue is responsible for: "' + x.fn + '"?',
          x.t, others,
          x.t + ' handles: ' + x.fn + '.', ''
        );
      },
      medium: function () {
        const pairs = [
          { q: 'Which fibrous connective tissue connects MUSCLES to BONES?', ans: 'Tendon', exp: 'Muscle–Tendon–Bone (M-T-B).' },
          { q: 'Which elastic connective tissue connects BONE to BONE?', ans: 'Ligament', exp: 'Bone–Ligament–Bone (B-L-B).' },
          { q: 'Which fluid connective tissue transports O2, nutrients, and hormones?', ans: 'Blood', exp: 'Blood has plasma matrix with RBC, WBC, and platelets.' },
          { q: 'Which striated, branched, uninucleate muscle works involuntarily all life?', ans: 'Cardiac muscle', exp: 'Cardiac muscle cells form the rhythmic pumping walls of the heart.' },
          { q: 'Which connective tissue stores fat droplets beneath the skin as insulation?', ans: 'Adipose tissue', exp: 'Adipose cells store fat globules for energy reserve and heat insulation.' }
        ];
        const p = pick(pairs);
        const allOpts = ['Tendon', 'Ligament', 'Blood', 'Cardiac muscle', 'Adipose tissue', 'Areolar tissue'];
        const distractors = shuffleArray(allOpts.filter(function (o) { return o !== p.ans; })).slice(0, 3);
        return buildMCQ(p.q, p.ans, distractors, p.exp, '');
      },
      hard: function () {
        const walls = [
          { mat: 'Lignin', tis: 'Sclerenchyma (stone cells / coconut husk)' },
          { mat: 'Suberin', tis: 'Cork (bark outer protective cells — waterproof)' },
          { mat: 'Cutin', tis: 'Desert plant epidermis (waxy cuticle reducing water loss)' },
          { mat: 'Pectin & Cellulose (at corners)', tis: 'Collenchyma (flexible mechanical support)' }
        ];
        const w = pick(walls);
        const others = shuffleArray(walls.filter(function (i) { return i.mat !== w.mat; })).map(function (i) { return i.mat; });
        return buildMCQ(
          'Which chemical substance thickens the cell walls of ' + w.tis + '?',
          w.mat, others,
          w.mat + ' is characteristic of ' + w.tis + '.', ''
        );
      }
    },

    // Class 9 Science Ch 12: Improvement in Food Resources
    c9s_ch12: {
      easy: function () {
        const crops = [
          { crop: 'Paddy (Rice)', season: 'Kharif (June–October rainy season)' },
          { crop: 'Maize & Soybean', season: 'Kharif (June–October rainy season)' },
          { crop: 'Wheat & Gram', season: 'Rabi (November–April winter season)' },
          { crop: 'Pea & Mustard', season: 'Rabi (November–April winter season)' }
        ];
        const c = pick(crops);
        return buildMCQ(
          c.crop + ' belongs to which cropping season in India?',
          c.season,
          [
            c.season.indexOf('Kharif') !== -1 ? 'Rabi (November–April winter season)' : 'Kharif (June–October rainy season)',
            'Only polar summer',
            'Hydroponic zero-soil crop'
          ],
          c.crop + ' is grown in ' + c.season + '.', ''
        );
      },
      medium: function () {
        const fish = [
          { name: 'Catla', zone: 'Surface feeder (top layer of pond)' },
          { name: 'Rohu', zone: 'Middle-zone feeder (mid-water column)' },
          { name: 'Mrigal & Common Carp', zone: 'Bottom feeder (pond floor)' },
          { name: 'Grass Carp', zone: 'Feeds on aquatic weeds' }
        ];
        const f = pick(fish);
        const others = shuffleArray(fish.filter(function (i) { return i.name !== f.name; })).map(function (i) { return i.name; });
        return buildMCQ(
          'In Composite Fish Culture, which fish species is a "' + f.zone + '"?',
          f.name, others,
          f.name + ': ' + f.zone + ' — preventing food competition in the pond.', ''
        );
      },
      hard: function () {
        const macros = ['Nitrogen (N)', 'Phosphorus (P)', 'Potassium (K)', 'Calcium (Ca)', 'Magnesium (Mg)', 'Sulphur (S)'];
        const micros = ['Iron (Fe)', 'Manganese (Mn)', 'Zinc (Zn)', 'Boron (B)', 'Copper (Cu)', 'Molybdenum (Mo)', 'Chlorine (Cl)'];
        const askMicro = Math.random() > 0.5;
        if (askMicro) {
          const m = pick(micros);
          const dist = shuffleArray(macros).slice(0, 3);
          return buildMCQ(
            'Out of the 13 soil nutrients needed by plants, which of these is a MICRONUTRIENT (needed in tiny quantities)?',
            m, dist,
            'Soil macros = N, P, K, Ca, Mg, S; ' + m + ' is an essential micronutrient.', ''
          );
        }
        const mac = pick(macros);
        const dist = shuffleArray(micros).slice(0, 3);
        return buildMCQ(
          'Which of these soil nutrients is a MACRONUTRIENT required by crops in large amounts?',
          mac, dist,
          'Soil macronutrients are N, P, K, Ca, Mg, S.', ''
        );
      }
    },

    // Class 10 Science Ch 3: Metals & Non-Metals (Reactivity Series Displacement)
    c10s_ch3: {
      medium: function () {
        const series = [
          { m: 'Zinc (Zn)', rank: 4, salt: 'Zinc sulphate' },
          { m: 'Iron (Fe)', rank: 3, salt: 'Ferrous sulphate' },
          { m: 'Copper (Cu)', rank: 2, salt: 'Copper sulphate' },
          { m: 'Silver (Ag)', rank: 1, salt: 'Silver nitrate' }
        ];
        const i1 = randInt(0, 3);
        let i2 = randInt(0, 3);
        if (i1 === i2) i2 = (i1 + 1) % 4;
        const metal = series[i1];
        const target = series[i2];
        const displaces = metal.rank > target.rank;
        const ans = displaces
          ? 'Yes — ' + metal.m + ' is more reactive and displaces the metal from ' + target.salt
          : 'No reaction — ' + metal.m + ' is less reactive and cannot displace from ' + target.salt;
        return buildMCQ(
          'A strip of ' + metal.m + ' is dipped into aqueous ' + target.salt + ' solution. What happens?',
          ans,
          [
            displaces
              ? 'No reaction — ' + metal.m + ' is less reactive and cannot displace from ' + target.salt
              : 'Yes — ' + metal.m + ' is more reactive and displaces the metal from ' + target.salt,
            'Instant explosion with hydrogen gas only',
            'Solution freezes into pure silver'
          ],
          'In the reactivity series Zn > Fe > Cu > Ag: a more reactive metal displaces a less reactive one from its salt.', ''
        );
      }
    },

    // Class 10 Science Ch 12: Magnetic Effects (Right-Hand & Left-Hand Rules + AC)
    c10s_ch12: {
      easy: function () {
        const wires = [
          { w: 'Live wire', col: 'Red insulation (+220 V potential)' },
          { w: 'Neutral wire', col: 'Black insulation (0 V potential)' },
          { w: 'Earth wire', col: 'Green insulation (safety grounding)' }
        ];
        const x = pick(wires);
        return buildMCQ(
          'In domestic Indian electric wiring, which wire carries "' + x.col + '"?',
          x.w,
          ['Live wire', 'Neutral wire', 'Earth wire', 'Fuse coil'].filter(function (v) { return v !== x.w; }),
          x.w + ' has ' + x.col + '.', ''
        );
      },
      medium: function () {
        const freq = pick([50, 60]);
        const reversals = freq * 2;
        return buildMCQ(
          'An AC supply has frequency ' + freq + ' Hz. How many times does the alternating current reverse its direction in 1 second?',
          reversals + ' times', [freq + ' times', (freq / 2) + ' times', (reversals * 2) + ' times'],
          'AC completes ' + freq + ' full cycles per second and reverses twice per cycle -> 2 × ' + freq + ' = ' + reversals + ' times/s.', ''
        );
      },
      hard: function () {
        const cases = [
          { q: 'Current flows EAST and Magnetic Field points NORTH (horizontal). In which direction does Force act on the wire?', ans: 'Vertically Upward', exp: 'Left hand: Middle finger = East (Current), Forefinger = North (Field) -> Thumb points Vertically Upward.' },
          { q: 'Positively charged proton travels WEST and Magnetic Field points UPWARD. Direction of Force?', ans: 'Towards North', exp: 'Current = West, Field = Up -> Thumb (Force) points North.' },
          { q: 'An electron beam travels NORTH (so conventional current is SOUTH) in a Magnetic Field pointing DOWNWARD. Direction of Force?', ans: 'Towards West', exp: 'Caution: Electron moves North => Conventional Current = South! Forefinger = Down, Middle = South -> Thumb = West.' },
          { q: 'A wire carries current vertically UPWARD in a Magnetic Field pointing EAST. Direction of Force on the wire?', ans: 'Towards North', exp: 'Middle finger = Up, Forefinger = East -> Thumb (Force) points North.' }
        ];
        const c = pick(cases);
        const allDirs = ['Vertically Upward', 'Vertically Downward', 'Towards North', 'Towards South', 'Towards East', 'Towards West'];
        const distractors = shuffleArray(allDirs.filter(function (d) { return d !== c.ans; })).slice(0, 3);
        return buildMCQ(c.q, c.ans, distractors, c.exp, '');
      }
    },

    // Class 6 Science Ch 5: Motion & Measurement
    c6s_ch5: {
      easy: function () {
        const km = randInt(2, 24);
        const ans = km * 1000;
        return buildMCQ(
          'Convert ' + km + ' km into metres.',
          ans, [km * 100, km * 10, km * 10000],
          '1 km = 1000 m, so ' + km + ' km = ' + km + ' × 1000 = ' + ans + ' m.', 'm'
        );
      },
      medium: function () {
        const start = randInt(1, 5) + 0.5;
        const len = randInt(5, 14) + 0.2;
        const end = Number((start + len).toFixed(1));
        const exact = Number((end - start).toFixed(1));
        return buildMCQ(
          'While measuring a rod using a broken ruler, one end reads ' + start + ' cm and the other end reads ' + end + ' cm. What is the actual length of the rod?',
          exact, [end, Number((end + start).toFixed(1)), Number((exact + 1).toFixed(1))],
          'Actual length = Final reading - Initial reading = ' + end + ' - ' + start + ' = ' + exact + ' cm.', 'cm'
        );
      },
      hard: function () {
        const km = randInt(2, 7);
        const m = randInt(12, 85) * 10;
        const total = km * 1000 + m;
        return buildMCQ(
          'A cyclist travels ' + km + ' km ' + m + ' m in the morning and the exact same distance back home. Total distance covered in metres?',
          total * 2, [total, km * 100 + m * 2, total * 2 + 100],
          'One way = ' + km + '×1000 + ' + m + ' = ' + total + ' m. Round trip = 2 × ' + total + ' = ' + (total * 2) + ' m.', 'm'
        );
      }
    },

    // Class 6 Science Ch 6: Light, Shadows & Reflections
    c6s_ch6: {
      medium: function () {
        const d = randInt(2, 15);
        return buildMCQ(
          'A student stands ' + d + ' m in front of a plane mirror. What is the distance between the student and her image?',
          2 * d, [d, d + 2, 4 * d],
          'Image forms ' + d + ' m behind the mirror, so total distance = ' + d + ' + ' + d + ' = ' + (2 * d) + ' m.', 'm'
        );
      },
      hard: function () {
        const d = randInt(6, 16);
        const move = randInt(1, 4);
        const newDist = 2 * (d - move);
        return buildMCQ(
          'Rohan stands ' + d + ' m from a plane mirror and then walks ' + move + ' m towards the mirror. What is the new distance between Rohan and his image?',
          newDist, [2 * d, d - move, 2 * (d + move)],
          'New distance from mirror = ' + d + ' - ' + move + ' = ' + (d - move) + ' m. Distance to image = 2 × ' + (d - move) + ' = ' + newDist + ' m.', 'm'
        );
      }
    },

    // Class 7 Science Ch 2: Heat & Temperature
    c7s_ch2: {
      easy: function () {
        const rise = randInt(2, 9);
        const temp = Number((37 + rise * 0.2).toFixed(1));
        return buildMCQ(
          'Normal human body temperature is 37°C. A patient’s temperature is ' + temp + '°C. How many degrees above normal is the fever?',
          Number((rise * 0.2).toFixed(1)), [Number((rise * 0.2 + 1).toFixed(1)), temp, 37],
          'Fever above normal = ' + temp + '°C - 37°C = ' + Number((rise * 0.2).toFixed(1)) + '°C.', '°C'
        );
      },
      medium: function () {
        const low = pick([-10, 0, 10]);
        const high = pick([100, 110, 120]);
        const div = pick([50, 100, 110, 120]);
        const span = high - low;
        if (span % (div / 10) !== 0 && div !== span) {
          const step = 1;
          const totalDiv = span;
          return buildMCQ(
            'A laboratory thermometer covers ' + low + '°C to ' + high + '°C divided into ' + totalDiv + ' equal small marks. What temperature difference does 5 marks represent?',
            5 * step, [10, 2, 1],
            '1 mark = (' + high + ' - (' + low + ')) / ' + totalDiv + ' = 1°C. So 5 marks = 5°C.', '°C'
          );
        }
        const perMark = span / div;
        return buildMCQ(
          'On a thermometer scale from ' + low + '°C to ' + high + '°C, there are ' + div + ' equal divisions. What is the value of each division?',
          perMark, [perMark * 2, perMark / 2, span],
          'Each division = (' + high + ' - (' + low + ')) / ' + div + ' = ' + formatNum(perMark) + '°C.', '°C'
        );
      },
      hard: function () {
        const t0 = randInt(22, 32);
        const r = randInt(3, 6);
        const m1 = randInt(4, 8);
        const drop = randInt(2, 4);
        const m2 = randInt(2, 4);
        const finalT = t0 + r * m1 - drop * m2;
        return buildMCQ(
          'Water at ' + t0 + '°C is heated at ' + r + '°C/min for ' + m1 + ' min, then allowed to cool at ' + drop + '°C/min for ' + m2 + ' min. Final temperature?',
          finalT, [t0 + r * m1, finalT + drop, finalT - 4],
          'Final T = ' + t0 + ' + (' + r + '×' + m1 + ') - (' + drop + '×' + m2 + ') = ' + finalT + '°C.', '°C'
        );
      }
    },

    // Class 7 Science Ch 7: Motion, Time & Electric Current
    c7s_ch7: {
      easy: function () {
        const t = randInt(2, 6);
        const v = randInt(30, 80);
        const d = t * v;
        return buildMCQ(
          'A train travels ' + d + ' km uniformly in ' + t + ' hours. What is its speed?',
          v, [v + 10, v - 5, d * t],
          'Speed = Distance / Time = ' + d + ' / ' + t + ' = ' + v + ' km/h.', 'km/h'
        );
      },
      medium: function () {
        const k = randInt(2, 7);
        const kmh = k * 18;
        const ms = k * 5;
        return buildMCQ(
          'Convert a car speed of ' + kmh + ' km/h into m/s.',
          ms, [ms * 2, kmh, k * 10],
          'Multiply by 5/18: ' + kmh + ' × (5/18) = ' + ms + ' m/s.', 'm/s'
        );
      },
      hard: function () {
        const n = pick([20, 25, 40, 50]);
        const tPer = pick([1.2, 1.5, 1.8, 2.2, 2.4]);
        const totalTime = Number((n * tPer).toFixed(1));
        return buildMCQ(
          'A pendulum completes ' + n + ' oscillations in ' + totalTime + ' seconds. What is its time period (time for 1 oscillation)?',
          tPer, [Number((tPer + 0.5).toFixed(1)), Number((n / totalTime).toFixed(2)), totalTime],
          'Time period T = Total time / Oscillations = ' + totalTime + ' / ' + n + ' = ' + tPer + ' s.', 's'
        );
      }
    },

    // Class 8 Science Ch 4: Force and Pressure
    c8s_ch4: {
      easy: function () {
        const area = randInt(2, 8);
        const p = randInt(15, 60) * 10;
        const f = area * p;
        return buildMCQ(
          'A force of ' + f + ' N acts perpendicularly on a surface area of ' + area + ' m². Calculate the pressure.',
          p, [f * area, p + 50, Math.round(p / 2)],
          'Pressure P = Force / Area = ' + f + ' / ' + area + ' = ' + p + ' Pa.', 'Pa'
        );
      },
      medium: function () {
        const f1 = randInt(25, 65);
        const f2 = randInt(10, 20);
        const area = randInt(3, 6);
        const net = (f1 - f2);
        const exactF = net * area;
        return buildMCQ(
          'Two opposite forces of ' + (f1 * area) + ' N and ' + (f2 * area) + ' N act on an object resting on ' + area + ' m². Find pressure due to net force.',
          net, [f1 + f2, f1, net + 10],
          'Net Force = ' + (f1 * area) + ' - ' + (f2 * area) + ' = ' + exactF + ' N. Pressure = ' + exactF + ' / ' + area + ' = ' + net + ' Pa.', 'Pa'
        );
      },
      hard: function () {
        const l = 20;
        const b = 10;
        const h = 5;
        const mult = randInt(2, 9);
        const weight = mult * 25;
        // Smallest face = 10 cm x 5 cm = 50 cm^2 = 0.005 m^2 -> P_max = weight / 0.005 = weight * 200
        const pMax = weight * 200;
        const pMin = weight * 50; // largest face 20x10 = 200 cm^2 = 0.02 m^2 -> weight / 0.02 = weight * 50
        return buildMCQ(
          'A brick of dimensions ' + l + ' cm × ' + b + ' cm × ' + h + ' cm weighs ' + weight + ' N. Find the MAXIMUM pressure it can exert on a table (1 m² = 10,000 cm²).',
          pMax, [pMin, weight * 100, Math.round(pMax / 10)],
          'Max pressure occurs on smallest area (' + b + '×' + h + ' = 50 cm² = 0.005 m²). P = ' + weight + ' / 0.005 = ' + pMax + ' Pa.', 'Pa'
        );
      }
    },

    // Class 8 Science Ch 5: Friction & Sound
    c8s_ch5: {
      easy: function () {
        const t = randInt(2, 6);
        const f = randInt(40, 150);
        const n = f * t;
        return buildMCQ(
          'A vibrating guitar string makes ' + n + ' oscillations in ' + t + ' seconds. What is its frequency?',
          f, [n, f * 2, Math.round(f / 2)],
          'Frequency = Oscillations / Time = ' + n + ' / ' + t + ' = ' + f + ' Hz.', 'Hz'
        );
      },
      medium: function () {
        const f = pick([20, 25, 40, 50, 100, 200, 250, 500]);
        const t = Number((1 / f).toFixed(4));
        return buildMCQ(
          'A sound source vibrates at ' + f + ' Hz. Calculate its time period.',
          t, [Number((t * 10).toFixed(4)), f, Number((2 / f).toFixed(4))],
          'Time period T = 1 / f = 1 / ' + f + ' = ' + t + ' s.', 's'
        );
      },
      hard: function () {
        const f = randInt(12, 35) * 10;
        const mins = randInt(1, 3);
        const totalOsc = f * mins * 60;
        return buildMCQ(
          'A mosquito flaps its wings at ' + f + ' Hz. How many vibrations do its wings make in ' + mins + ' minute(s)?',
          totalOsc, [f * mins, totalOsc / 2, f * 60 + mins],
          'Total seconds = ' + mins + ' × 60 = ' + (mins * 60) + ' s. Vibrations = ' + f + ' × ' + (mins * 60) + ' = ' + totalOsc + '.', ''
        );
      }
    },

    // Class 8 Science Ch 8: Light
    c8s_ch8: {
      easy: function () {
        const i = randInt(18, 72);
        return buildMCQ(
          'A light ray strikes a plane mirror at an angle of incidence of ' + i + '°. What is the angle of reflection?',
          i + '°', [(90 - i) + '°', (2 * i) + '°', '90°'],
          'By the Law of Reflection, ∠r = ∠i = ' + i + '°.', ''
        );
      },
      medium: function () {
        const surfAngle = randInt(15, 65);
        const r = 90 - surfAngle;
        return buildMCQ(
          'A ray strikes a plane mirror making an angle of ' + surfAngle + '° with the MIRROR SURFACE. Find the angle of reflection.',
          r + '°', [surfAngle + '°', (2 * surfAngle) + '°', (180 - surfAngle) + '°'],
          'Normal is 90° to surface, so ∠i = 90° - ' + surfAngle + '° = ' + r + '°, hence ∠r = ' + r + '°.', ''
        );
      },
      hard: function () {
        const angle = pick([30, 45, 60, 72, 90, 120]);
        const imgs = 360 / angle - 1;
        return buildMCQ(
          'Two plane mirrors are placed at an angle of ' + angle + '° to each other. How many images of a candle kept between them are formed?',
          imgs, [imgs + 1, imgs - 1, Math.round(360 / angle + 1)],
          'Number of images = (360° / ' + angle + '°) - 1 = ' + (360 / angle) + ' - 1 = ' + imgs + '.', ''
        );
      }
    },

    // Class 9 Science Ch 1: Matter in Our Surroundings
    c9s_ch1: {
      easy: function () {
        const c = randInt(10, 180);
        const k = c + 273;
        return buildMCQ(
          'Convert ' + c + '°C to the Kelvin scale (use 0°C = 273 K).',
          k, [c - 273, k + 100, 273 - c],
          'T(K) = °C + 273 = ' + c + ' + 273 = ' + k + ' K.', 'K'
        );
      },
      medium: function () {
        const k = randInt(290, 520);
        const c = k - 273;
        return buildMCQ(
          'A gas sample is measured at ' + k + ' K. What is its temperature on the Celsius scale?',
          c + '°C', [(k + 273) + '°C', (c + 100) + '°C', (c - 20) + '°C'],
          '°C = T(K) - 273 = ' + k + ' - 273 = ' + c + '°C.', ''
        );
      },
      hard: function () {
        const c1 = randInt(15, 35);
        const c2 = randInt(60, 95);
        const diff = c2 - c1;
        return buildMCQ(
          'Water is heated from ' + c1 + '°C to ' + c2 + '°C. What is the rise in temperature on the KELVIN scale?',
          diff + ' K', [(diff + 273) + ' K', (c2 + 273) + ' K', (diff * 2) + ' K'],
          'A difference of 1°C equals a difference of 1 K! Rise = ' + c2 + ' - ' + c1 + ' = ' + diff + ' K.', ''
        );
      }
    },

    // Class 9 Science Ch 2: Is Matter Around Us Pure?
    c9s_ch2: {
      easy: function () {
        const solute = randInt(15, 55);
        const solvent = randInt(120, 300);
        return buildMCQ(
          solute + ' g of sugar is dissolved in ' + solvent + ' g of water. What is the total mass of the solution?',
          solute + solvent, [solvent, solvent - solute, solute * 2],
          'Mass of solution = Mass of solute + Mass of solvent = ' + solute + ' + ' + solvent + ' = ' + (solute + solvent) + ' g.', 'g'
        );
      },
      medium: function () {
        const pct = pick([10, 12, 15, 20, 25]);
        const mult = randInt(2, 6);
        const total = 100 * mult;
        const solute = pct * mult;
        const solvent = total - solute;
        return buildMCQ(
          'A solution contains ' + solute + ' g of common salt in ' + solvent + ' g of water. Calculate concentration in terms of mass-by-mass percentage.',
          pct + '%', [Math.round((solute / solvent) * 100) + '%', (pct + 5) + '%', (pct / 2) + '%'],
          'Total solution = ' + solute + ' + ' + solvent + ' = ' + total + ' g. Mass% = (' + solute + '/' + total + ') × 100 = ' + pct + '%.', ''
        );
      },
      hard: function () {
        const mult = randInt(2, 5);
        const origSol = 100 * mult;
        const solute = 20 * mult;
        const waterAdded = 100 * mult;
        const newPct = Math.round((solute / (origSol + waterAdded)) * 100);
        return buildMCQ(
          'To ' + origSol + ' g of a 20% salt solution, ' + waterAdded + ' g of pure water is added. What is the new mass percentage of salt?',
          newPct + '%', ['20%', '15%', '5%'],
          'Salt = 20% of ' + origSol + ' = ' + solute + ' g. New total mass = ' + origSol + ' + ' + waterAdded + ' = ' + (origSol + waterAdded) + ' g. New % = (' + solute + '/' + (origSol + waterAdded) + ')×100 = ' + newPct + '%.', ''
        );
      }
    },

    // Class 9 Science Ch 3: Atoms and Molecules (Mole & Molecular Mass Numericals)
    c9s_ch3: {
      easy: function () {
        const comps = [
          { f: 'CO2', m: 44, exp: '12 + 2×16 = 44 u' },
          { f: 'H2O', m: 18, exp: '2×1 + 16 = 18 u' },
          { f: 'NH3', m: 17, exp: '14 + 3×1 = 17 u' },
          { f: 'CH4', m: 16, exp: '12 + 4×1 = 16 u' },
          { f: 'HNO3', m: 63, exp: '1 + 14 + 3×16 = 63 u' },
          { f: 'H2SO4', m: 98, exp: '2×1 + 32 + 4×16 = 98 u' },
          { f: 'CaCO3', m: 100, exp: '40 + 12 + 3×16 = 100 u' },
          { f: 'NaOH', m: 40, exp: '23 + 16 + 1 = 40 u' }
        ];
        const c = pick(comps);
        return buildMCQ(
          'Calculate the molecular / formula unit mass of ' + c.f + ' (H=1, C=12, N=14, O=16, Na=23, S=32, Ca=40).',
          c.m, [c.m + 16, Math.max(4, c.m - 12), c.m + 2],
          c.exp + '.', 'u'
        );
      },
      medium: function () {
        const mols = pick([
          { name: 'CO2', M: 44 },
          { name: 'H2O', M: 18 },
          { name: 'CH4', M: 16 },
          { name: 'O2', M: 32 },
          { name: 'He', M: 4 }
        ]);
        const n = pick([0.5, 2, 3, 4, 5]);
        const mass = mols.M * n;
        return buildMCQ(
          'Calculate the number of moles in ' + mass + ' g of ' + mols.name + ' (Molar mass = ' + mols.M + ' g/mol).',
          n, [n * 2, n + 1, mass],
          'Number of moles n = Given mass / Molar mass = ' + mass + ' / ' + mols.M + ' = ' + n + ' moles.', 'moles'
        );
      },
      hard: function () {
        const subs = [
          { name: 'CO2', M: 44 },
          { name: 'H2O', M: 18 },
          { name: 'NH3', M: 17 },
          { name: 'CaCO3', M: 100 }
        ];
        const s = pick(subs);
        const k = pick([0.5, 2, 3]);
        const mass = s.M * k;
        const ansCoef = Number((6.022 * k).toFixed(3));
        return buildMCQ(
          'How many molecules are present in ' + mass + ' g of ' + s.name + ' (Molar mass = ' + s.M + ' g/mol, N_A = 6.022 × 10²³)?',
          ansCoef + ' × 10²³', [Number((6.022 * (k + 1)).toFixed(3)) + ' × 10²³', '6.022 × 10²²', Number((6.022 * k * 2).toFixed(3)) + ' × 10²³'],
          'Moles n = ' + mass + '/' + s.M + ' = ' + k + '. Molecules = ' + k + ' × 6.022×10²³ = ' + ansCoef + ' × 10²³.', ''
        );
      }
    },

    // Class 9 Science Ch 4: Structure of the Atom
    c9s_ch4: {
      easy: function () {
        const p = randInt(5, 20);
        const n = p + randInt(0, 4);
        const a = p + n;
        return buildMCQ(
          'An atom contains ' + p + ' protons and ' + n + ' neutrons in its nucleus. What is its Mass Number?',
          a, [p, n, a + p],
          'Mass Number A = Protons + Neutrons = ' + p + ' + ' + n + ' = ' + a + '.', ''
        );
      },
      medium: function () {
        const els = [
          { z: 6, v: 4, cfg: '2, 4' },
          { z: 7, v: 3, cfg: '2, 5' },
          { z: 8, v: 2, cfg: '2, 6' },
          { z: 9, v: 1, cfg: '2, 7' },
          { z: 12, v: 2, cfg: '2, 8, 2' },
          { z: 13, v: 3, cfg: '2, 8, 3' },
          { z: 16, v: 2, cfg: '2, 8, 6' },
          { z: 17, v: 1, cfg: '2, 8, 7' },
          { z: 19, v: 1, cfg: '2, 8, 8, 1' },
          { z: 20, v: 2, cfg: '2, 8, 8, 2' }
        ];
        const el = pick(els);
        return buildMCQ(
          'An element has atomic number Z = ' + el.z + '. Find its valency.',
          el.v, [el.v === 1 ? 7 : 8 - el.v, 0, el.v + 2],
          'Electronic configuration is ' + el.cfg + ', giving combining capacity (valency) = ' + el.v + '.', ''
        );
      },
      hard: function () {
        const m1 = randInt(10, 78);
        const m2 = m1 + 2;
        const pct1 = pick([25, 50, 75, 80, 20]);
        const pct2 = 100 - pct1;
        const avg = Number(((m1 * pct1 + m2 * pct2) / 100).toFixed(2));
        return buildMCQ(
          'An element X exists as two isotopes: mass ' + m1 + ' u (' + pct1 + '%) and mass ' + m2 + ' u (' + pct2 + '%). Calculate its average atomic mass.',
          avg, [m1 + 1, Number((avg + 0.5).toFixed(2)), Number((avg - 0.5).toFixed(2))],
          'Avg = (' + m1 + '×' + pct1 + ' + ' + m2 + '×' + pct2 + ')/100 = ' + avg + ' u.', 'u'
        );
      }
    },

    // Class 9 Science Ch 7: Motion (Equations of Motion Numericals)
    c9s_ch7: {
      easy: function () {
        const u = randInt(0, 10);
        const a = randInt(2, 6);
        const t = randInt(3, 9);
        const v = u + a * t;
        return buildMCQ(
          'An object starts with initial velocity u = ' + u + ' m/s and accelerates uniformly at ' + a + ' m/s² for ' + t + ' s. Find its final velocity v.',
          v, [u + a + t, a * t, v + a],
          'Using v = u + at = ' + u + ' + (' + a + ' × ' + t + ') = ' + v + ' m/s.', 'm/s'
        );
      },
      medium: function () {
        const k1 = randInt(1, 3);
        const k2 = k1 + randInt(1, 3);
        const uKmh = k1 * 18;
        const vKmh = k2 * 18;
        const t = pick([5, 10]);
        const u = k1 * 5;
        const v = k2 * 5;
        const acc = (v - u) / t;
        return buildMCQ(
          'A car accelerates uniformly from ' + uKmh + ' km/h to ' + vKmh + ' km/h in ' + t + ' s. Calculate its acceleration in m/s².',
          acc, [Number(((vKmh - uKmh) / t).toFixed(2)), acc * 2, Number((acc + 1).toFixed(2))],
          'u = ' + u + ' m/s, v = ' + v + ' m/s. a = (' + v + ' - ' + u + ')/' + t + ' = ' + formatNum(acc) + ' m/s².', 'm/s²'
        );
      },
      hard: function () {
        const dec = pick([1, 2, 4, 5]);
        const m = randInt(2, 6);
        const u = m * dec;
        // s = u^2 / (2 * dec)
        const s = (u * u) / (2 * dec);
        return buildMCQ(
          'Brakes applied to a train moving at ' + u + ' m/s produce uniform retardation of ' + dec + ' m/s². How far does the train travel before coming to rest?',
          s, [s * 2, Math.round(s / 2), u * dec],
          'Using v² - u² = 2as: 0 - ' + u + '² = 2(-' + dec + ')s -> s = ' + (u * u) + ' / ' + (2 * dec) + ' = ' + s + ' m.', 'm'
        );
      }
    },

    // Class 9 Science Ch 8: Force and Laws of Motion
    c9s_ch8: {
      easy: function () {
        const m = randInt(2, 15);
        const a = randInt(2, 9);
        return buildMCQ(
          'Calculate the net force required to give a ' + m + ' kg mass an acceleration of ' + a + ' m/s².',
          m * a, [m + a, Number((m / a).toFixed(2)), m * a * 2],
          'F = m × a = ' + m + ' × ' + a + ' = ' + (m * a) + ' N.', 'N'
        );
      },
      medium: function () {
        const m = randInt(2, 10) * 100; // kg
        const u = randInt(2, 8);
        const v = u + randInt(4, 16);
        const t = pick([2, 4, 5]);
        const f = (m * (v - u)) / t;
        return buildMCQ(
          'A ' + m + ' kg vehicle increases its velocity from ' + u + ' m/s to ' + v + ' m/s in ' + t + ' s. Find the unbalanced force acting on it.',
          f, [m * v, Math.round(f / 2), f + m],
          'F = m(v - u)/t = ' + m + '×(' + v + '-' + u + ')/' + t + ' = ' + f + ' N.', 'N'
        );
      },
      hard: function () {
        const bMassG = pick([10, 20, 25, 40, 50]);
        const bSpeed = pick([100, 120, 150, 200]);
        const gMassKg = pick([2, 4, 5]);
        const recoil = Number(((bMassG / 1000) * bSpeed / gMassKg).toFixed(2));
        return buildMCQ(
          'A bullet of mass ' + bMassG + ' g is fired horizontally at ' + bSpeed + ' m/s from a ' + gMassKg + ' kg rifle. Find the recoil speed of the rifle.',
          recoil, [Number((recoil * 10).toFixed(2)), Number((recoil * 2).toFixed(2)), Number((bSpeed / gMassKg).toFixed(2))],
          'Conservation of momentum: (' + (bMassG / 1000) + ' × ' + bSpeed + ') = ' + gMassKg + ' × V -> V = ' + recoil + ' m/s (opposite direction).', 'm/s'
        );
      }
    },

    // Class 9 Science Ch 9: Gravitation
    c9s_ch9: {
      easy: function () {
        const m = randInt(6, 30) * 3;
        const wEarth = m * 10;
        const wMoon = wEarth / 6;
        return buildMCQ(
          'An object has mass ' + m + ' kg on Earth (take g = 10 m/s²). What is its approximate weight on the Moon (g_moon = g/6)?',
          wMoon, [wEarth, m, wMoon * 2],
          'W_earth = ' + m + ' × 10 = ' + wEarth + ' N. W_moon = ' + wEarth + ' / 6 = ' + wMoon + ' N.', 'N'
        );
      },
      medium: function () {
        const g = 10;
        const t = randInt(2, 6);
        const u = g * t;
        const h = (u * u) / (2 * g);
        return buildMCQ(
          'A ball is thrown vertically upward with speed ' + u + ' m/s (g = 10 m/s²). Find the maximum height it reaches.',
          h, [h * 2, u * t, Math.round(h / 2)],
          'At highest point v = 0. h = u²/(2g) = ' + u + '² / 20 = ' + h + ' m.', 'm'
        );
      },
      hard: function () {
        const vol = pick([200, 250, 400, 500]);
        const rd = pick([1.2, 1.5, 0.8, 2.5]);
        const mass = Math.round(vol * rd);
        const ans = rd > 1 ? 'Sink (Density = ' + rd + ' g/cm³ > 1)' : 'Float (Density = ' + rd + ' g/cm³ < 1)';
        return buildMCQ(
          'A sealed box of mass ' + mass + ' g has volume ' + vol + ' cm³. Will it float or sink in water (density = 1 g/cm³)?',
          ans,
          [
            rd > 1 ? 'Float (Density = ' + rd + ' g/cm³ < 1)' : 'Sink (Density = ' + rd + ' g/cm³ > 1)',
            'Sink (Density = ' + (rd + 2) + ' g/cm³)',
            'Stay suspended exactly midway'
          ],
          'Density = Mass/Volume = ' + mass + '/' + vol + ' = ' + rd + ' g/cm³. Since it is ' + (rd > 1 ? 'greater' : 'less') + ' than 1 g/cm³, it ' + (rd > 1 ? 'sinks.' : 'floats.'), ''
        );
      }
    },

    // Class 9 Science Ch 10: Work and Energy
    c9s_ch10: {
      easy: function () {
        const m = randInt(5, 25);
        const h = randInt(2, 12);
        const g = 10;
        const pe = m * g * h;
        return buildMCQ(
          'Find the gravitational potential energy of a ' + m + ' kg block lifted to a height of ' + h + ' m (g = 10 m/s²).',
          pe, [m * h, pe * 2, Math.round(pe / 2)],
          'PE = mgh = ' + m + ' × 10 × ' + h + ' = ' + pe + ' J.', 'J'
        );
      },
      medium: function () {
        const m = randInt(2, 12) * 2;
        const v = randInt(3, 12);
        const ke = 0.5 * m * v * v;
        return buildMCQ(
          'Calculate the kinetic energy of a ' + m + ' kg object moving at ' + v + ' m/s.',
          ke, [m * v * v, m * v, ke / 2],
          'KE = ½mv² = ½ × ' + m + ' × ' + v + '² = ' + ke + ' J.', 'J'
        );
      },
      hard: function () {
        const m = randInt(4, 7) * 10;
        const steps = pick([20, 30, 40]);
        const stepCm = pick([15, 20, 25]);
        const t = pick([10, 12, 15, 20]);
        const h = (steps * stepCm) / 100;
        const p = (m * 10 * h) / t;
        return buildMCQ(
          'A student of mass ' + m + ' kg runs up ' + steps + ' steps each ' + stepCm + ' cm high in ' + t + ' s (g = 10 m/s²). Power developed?',
          p, [p * 2, Math.round(p / 2), p + 40],
          'Total h = ' + steps + '×' + (stepCm / 100) + ' = ' + h + ' m. Power = mgh/t = (' + m + '×10×' + h + ')/' + t + ' = ' + formatNum(p) + ' W.', 'W'
        );
      }
    },

    // Class 9 Science Ch 11: Sound
    c9s_ch11: {
      easy: function () {
        const lam = pick([0.5, 1.5, 2, 2.5, 4]);
        const freq = randInt(10, 40) * 10;
        const v = lam * freq;
        return buildMCQ(
          'A sound wave has frequency ' + freq + ' Hz and wavelength ' + lam + ' m. Find its speed.',
          v, [freq / lam, v * 2, v + 50],
          'v = λ × ν = ' + lam + ' × ' + freq + ' = ' + v + ' m/s.', 'm/s'
        );
      },
      medium: function () {
        const v = 340;
        const t = pick([0.4, 0.6, 0.8, 1.2, 1.4, 2.0, 2.4]);
        const d = Number(((v * t) / 2).toFixed(1));
        return buildMCQ(
          'A boy claps near a cliff and hears the echo after ' + t + ' s (speed of sound = ' + v + ' m/s). Distance of cliff from the boy?',
          d, [Number((v * t).toFixed(1)), Number((d / 2).toFixed(1)), d + 34],
          '2d = v × t -> d = (' + v + ' × ' + t + ')/2 = ' + d + ' m.', 'm'
        );
      },
      hard: function () {
        const vWater = 1500;
        const t = pick([1.2, 1.8, 2.4, 3.0, 3.6, 4.2]);
        const depth = (vWater * t) / 2;
        return buildMCQ(
          'A ship sends a SONAR ultrasound pulse straight down and receives the reflected echo after ' + t + ' s (speed in seawater = 1500 m/s). Find sea depth.',
          depth, [vWater * t, depth / 2, depth + 300],
          'Depth = (v × t)/2 = (1500 × ' + t + ')/2 = ' + depth + ' m.', 'm'
        );
      }
    },

    // Class 10 Science Ch 1: Chemical Reactions
    c10s_ch1: {
      easy: function () {
        const rxns = [
          { q: 'Reaction: CaO(s) + H2O(l) -> Ca(OH)2(aq) + Heat is classified as:', ans: 'Combination & Exothermic', exp: 'Two reactants join into one product while releasing heat.' },
          { q: 'Reaction: 2AgCl(s) —(Sunlight)→ 2Ag(s) + Cl2(g) is:', ans: 'Photolytic Decomposition', exp: 'Sunlight decomposes white silver chloride into grey silver.' },
          { q: 'Reaction: Fe(s) + CuSO4(aq) -> FeSO4(aq) + Cu(s) is:', ans: 'Displacement Reaction', exp: 'More reactive Iron displaces Copper from copper sulphate.' },
          { q: 'Reaction: Na2SO4(aq) + BaCl2(aq) -> BaSO4(s)↓ + 2NaCl(aq) is:', ans: 'Double Displacement & Precipitation', exp: 'Ions exchange partners forming insoluble white BaSO4 precipitate.' }
        ];
        const r = pick(rxns);
        const all = ['Combination & Exothermic', 'Photolytic Decomposition', 'Displacement Reaction', 'Double Displacement & Precipitation'];
        return buildMCQ(r.q, r.ans, all.filter(function (a) { return a !== r.ans; }), r.exp, '');
      },
      medium: function () {
        const salts = [
          { eq: '2FeSO4·7H2O(s) —(Heat)→ Fe2O3 + SO2 + SO3', obs: 'Green crystals turn reddish-brown with smell of burning sulphur' },
          { eq: '2Pb(NO3)2(s) —(Heat)→ 2PbO + 4NO2 + O2', obs: 'Emission of brown fumes of Nitrogen Dioxide (NO2)' },
          { eq: '2Cu(s) + O2(g) —(Heat)→ 2CuO(s)', obs: 'Shiny brown copper gets coated with black Copper(II) oxide' },
          { eq: 'CaCO3(s) —(Heat)→ CaO(s) + CO2(g)', obs: 'Limestone decomposes into Quick Lime and CO2 gas' }
        ];
        const s = pick(salts);
        const others = shuffleArray(salts.filter(function (i) { return i.obs !== s.obs; })).map(function (i) { return i.obs; });
        return buildMCQ(
          'What is the key observation during the thermal reaction: ' + s.eq + '?',
          s.obs, others,
          s.eq + ' produces: ' + s.obs + '.', ''
        );
      },
      hard: function () {
        const volO2 = randInt(4, 25) * 5;
        const volH2 = volO2 * 2;
        return buildMCQ(
          'During electrolysis of acidified water, ' + volO2 + ' mL of Oxygen gas is collected at the anode. What volume of Hydrogen gas is collected at the cathode?',
          volH2, [volO2, volO2 / 2, volH2 + 10],
          '2H2O -> 2H2 (cathode) + O2 (anode). H2 volume is always double O2: 2 × ' + volO2 + ' = ' + volH2 + ' mL.', 'mL'
        );
      }
    },

    // Class 10 Science Ch 2: Acids, Bases and Salts
    c10s_ch2: {
      easy: function () {
        const salts = [
          { name: 'Bleaching Powder', formula: 'CaOCl2' },
          { name: 'Baking Soda', formula: 'NaHCO3' },
          { name: 'Washing Soda', formula: 'Na2CO3·10H2O' },
          { name: 'Plaster of Paris', formula: 'CaSO4·½H2O' },
          { name: 'Gypsum', formula: 'CaSO4·2H2O' }
        ];
        const s = pick(salts);
        const others = shuffleArray(salts.filter(function (i) { return i.formula !== s.formula; })).slice(0, 3).map(function (i) { return i.formula; });
        return buildMCQ(
          'What is the correct chemical formula of ' + s.name + '?',
          s.formula, others,
          s.name + ' has formula ' + s.formula + '.', ''
        );
      },
      medium: function () {
        const uses = [
          { salt: 'Baking Soda (NaHCO3)', use: 'Antacid, soda-acid fire extinguisher & making crispy pakoras/cakes' },
          { salt: 'Washing Soda (Na2CO3·10H2O)', use: 'Removing permanent hardness of water & glass/soap manufacture' },
          { salt: 'Bleaching Powder (CaOCl2)', use: 'Disinfecting drinking water & bleaching cotton/linen' },
          { salt: 'Plaster of Paris (CaSO4·½H2O)', use: 'Setting fractured bones in right position & making smooth ceilings/toys' }
        ];
        const u = pick(uses);
        const others = shuffleArray(uses.filter(function (i) { return i.salt !== u.salt; })).map(function (i) { return i.salt; });
        return buildMCQ(
          'Which compound is used for: "' + u.use + '"?',
          u.salt, others,
          u.salt + ' is used for: ' + u.use + '.', ''
        );
      },
      hard: function () {
        const p1 = randInt(2, 4);
        const step = randInt(1, 3);
        const p2 = p1 + step;
        const factor = Math.pow(10, step);
        return buildMCQ(
          'An acidic solution of pH ' + p1 + ' is diluted until its pH rises to ' + p2 + '. By what factor has the H⁺(aq) ion concentration DECREASED?',
          factor + ' times', [step + ' times', (factor * 10) + ' times', (step * 10) + ' times'],
          'Each pH unit increase reduces [H+] by 10×. A rise of ' + step + ' units means 10^' + step + ' = ' + factor + ' times decrease.', ''
        );
      }
    },

    // Class 10 Science Ch 3: Metals & Non-Metals
    c10s_ch3: {
      easy: function () {
        const facts = [
          { q: 'Which metal is so soft it can be cut with a knife and catches fire in water?', ans: 'Sodium / Potassium' },
          { q: 'Which non-metal is lustrous (shiny) even though non-metals are usually dull?', ans: 'Iodine' },
          { q: 'Which metal is the best conductor of heat and electricity?', ans: 'Silver (Ag)' },
          { q: 'Which liquid non-metal exists in liquid state at room temperature?', ans: 'Bromine' }
        ];
        const f = pick(facts);
        const all = ['Sodium / Potassium', 'Iodine', 'Silver (Ag)', 'Bromine'];
        return buildMCQ(f.q, f.ans, all.filter(function (a) { return a !== f.ans; }), f.ans + ' is a classic NCERT exception.', '');
      },
      medium: function () {
        const series = [
          { m: 'Zinc (Zn)', rank: 4, salt: 'Zinc sulphate' },
          { m: 'Iron (Fe)', rank: 3, salt: 'Ferrous sulphate' },
          { m: 'Copper (Cu)', rank: 2, salt: 'Copper sulphate' },
          { m: 'Silver (Ag)', rank: 1, salt: 'Silver nitrate' }
        ];
        const i1 = randInt(0, 3);
        let i2 = randInt(0, 3);
        if (i1 === i2) i2 = (i1 + 1) % 4;
        const metal = series[i1];
        const target = series[i2];
        const displaces = metal.rank > target.rank;
        const ans = displaces
          ? 'Yes — ' + metal.m + ' is more reactive and displaces the metal from ' + target.salt
          : 'No reaction — ' + metal.m + ' is less reactive and cannot displace from ' + target.salt;
        return buildMCQ(
          'A strip of ' + metal.m + ' is dipped into aqueous ' + target.salt + ' solution. What happens?',
          ans,
          [
            displaces
              ? 'No reaction — ' + metal.m + ' is less reactive and cannot displace from ' + target.salt
              : 'Yes — ' + metal.m + ' is more reactive and displaces the metal from ' + target.salt,
            'Instant explosion with hydrogen gas only',
            'Solution freezes into pure silver'
          ],
          'In the reactivity series Zn > Fe > Cu > Ag: a more reactive metal displaces a less reactive one from its salt.', ''
        );
      },
      hard: function () {
        const ores = [
          { metal: 'Mercury (Hg)', ore: 'Cinnabar (HgS)', proc: 'Roasting in air -> HgO -> Hg on heating' },
          { metal: 'Zinc (Zn)', ore: 'Calamine (ZnCO3)', proc: 'Calcination in limited air -> ZnO -> reduction with Carbon' },
          { metal: 'Zinc (Zn)', ore: 'Zinc Blende (ZnS)', proc: 'Roasting in excess air -> ZnO -> reduction with Coke' },
          { metal: 'Iron (Fe)', ore: 'Haematite (Fe2O3)', proc: 'Thermit displacement with Aluminium powder for rail welding' }
        ];
        const o = pick(ores);
        const others = shuffleArray(ores.filter(function (i) { return i.proc !== o.proc; })).map(function (i) { return i.proc; });
        return buildMCQ(
          'How is ' + o.metal + ' extracted from its ore "' + o.ore + '"?',
          o.proc, others,
          o.ore + ': ' + o.proc + '.', ''
        );
      }
    },

    // Class 10 Science Ch 4: Carbon and its Compounds
    c10s_ch4: {
      easy: function () {
        const n = randInt(3, 9);
        const kinds = [
          { type: 'Alkane', h: 2 * n + 2, formula: 'C_n H_(2n+2)' },
          { type: 'Alkene', h: 2 * n, formula: 'C_n H_(2n)' },
          { type: 'Alkyne', h: 2 * n - 2, formula: 'C_n H_(2n-2)' }
        ];
        const k = pick(kinds);
        return buildMCQ(
          'An acyclic ' + k.type + ' molecule has ' + n + ' carbon atoms. How many hydrogen atoms does it contain?',
          k.h, [2 * n + 2, 2 * n, 2 * n - 2].filter(function (v) { return v !== k.h; }).concat([n + 2]),
          k.type + ' general formula is ' + k.formula + ' -> ' + k.h + ' hydrogens.', ''
        );
      },
      medium: function () {
        const n = randInt(2, 7);
        const h = 2 * n + 2;
        const bonds = 3 * n + 1;
        return buildMCQ(
          'How many total single covalent bonds exist in the straight-chain alkane C' + n + 'H' + h + '?',
          bonds, [h, bonds - 1, bonds + 2],
          'There are ' + (n - 1) + ' C–C bonds plus ' + h + ' C–H bonds = ' + bonds + ' covalent bonds (3n + 1).', ''
        );
      },
      hard: function () {
        const n = randInt(2, 6);
        const mMass = 14 * n + 2; // Alkane molar mass = 12n + (2n+2) = 14n + 2
        return buildMCQ(
          'An alkane hydrocarbon has a molecular mass of ' + mMass + ' u (C = 12, H = 1). Identify its molecular formula.',
          'C' + n + 'H' + (2 * n + 2),
          ['C' + n + 'H' + (2 * n), 'C' + (n + 1) + 'H' + (2 * n + 4), 'C' + Math.max(1, n - 1) + 'H' + (2 * n)],
          'Alkane mass = 14n + 2 = ' + mMass + ' -> 14n = ' + (mMass - 2) + ' -> n = ' + n + ' -> C' + n + 'H' + (2 * n + 2) + '.', ''
        );
      }
    },

    // Class 10 Science Ch 5: Life Processes
    c10s_ch5: {
      easy: function () {
        const enz = [
          { name: 'Salivary Amylase', action: 'Breaks down starch into simple sugars in mouth' },
          { name: 'Pepsin', action: 'Digests proteins in acidic medium (stomach)' },
          { name: 'Trypsin', action: 'Digests proteins in alkaline medium (small intestine)' },
          { name: 'Lipase', action: 'Breaks down emulsified fats into fatty acids + glycerol' }
        ];
        const e = pick(enz);
        const others = shuffleArray(enz.filter(function (i) { return i.name !== e.name; })).map(function (i) { return i.name; });
        return buildMCQ(
          'Which human digestive enzyme performs: "' + e.action + '"?',
          e.name, others,
          e.name + ': ' + e.action + '.', ''
        );
      },
      medium: function () {
        const paths = [
          { cond: 'Absence of oxygen in Yeast', prod: 'Ethanol + CO2 + Energy' },
          { cond: 'Lack of oxygen in Human Muscle Cells', prod: 'Lactic acid + Energy' },
          { cond: 'Presence of oxygen in Mitochondria', prod: 'CO2 + Water + High Energy (38 ATP)' }
        ];
        const p = pick(paths);
        return buildMCQ(
          'During respiration, pyruvate (3-carbon molecule) breaks down under "' + p.cond + '" to form:',
          p.prod,
          ['Ethanol + CO2 + Energy', 'Lactic acid + Energy', 'CO2 + Water + High Energy (38 ATP)', 'Pure Glucose + Oxygen'].filter(function (v) { return v !== p.prod; }),
          p.cond + ' yields ' + p.prod + '.', ''
        );
      },
      hard: function () {
        const vessels = [
          { v: 'Pulmonary Artery', desc: 'ONLY artery carrying deoxygenated blood (Right Ventricle -> Lungs)' },
          { v: 'Pulmonary Vein', desc: 'ONLY vein carrying oxygenated blood (Lungs -> Left Atrium)' },
          { v: 'Aorta', desc: 'Largest artery pumping oxygenated blood from Left Ventricle to whole body' },
          { v: 'Vena Cava', desc: 'Brings deoxygenated blood from body back into Right Atrium' }
        ];
        const x = pick(vessels);
        const others = shuffleArray(vessels.filter(function (i) { return i.v !== x.v; })).map(function (i) { return i.v; });
        return buildMCQ(
          'Identify the blood vessel: "' + x.desc + '".',
          x.v, others,
          x.v + ': ' + x.desc + '.', ''
        );
      }
    },

    // Class 10 Science Ch 6: Control and Coordination
    c10s_ch6: {
      easy: function () {
        const horm = [
          { h: 'Auxin', role: 'Cell elongation & phototropic bending toward light' },
          { h: 'Gibberellin', role: 'Growth of stem height' },
          { h: 'Cytokinin', role: 'Rapid cell division in fruits & seeds' },
          { h: 'Abscisic Acid (ABA)', role: 'Inhibits growth and causes wilting/leaf fall' }
        ];
        const x = pick(horm);
        const others = shuffleArray(horm.filter(function (i) { return i.h !== x.h; })).map(function (i) { return i.h; });
        return buildMCQ(
          'Which plant hormone performs: "' + x.role + '"?',
          x.h, others,
          x.h + ': ' + x.role + '.', ''
        );
      },
      medium: function () {
        const glands = [
          { g: 'Pancreas', h: 'Insulin (regulates blood sugar; deficiency -> Diabetes)' },
          { g: 'Thyroid Gland', h: 'Thyroxin (needs Iodine; regulates carbohydrate/fat/protein metabolism)' },
          { g: 'Adrenal Gland', h: 'Adrenaline (fight-or-flight emergency hormone)' },
          { g: 'Pituitary Gland', h: 'Growth hormone (deficiency -> Dwarfism, excess -> Gigantism)' }
        ];
        const x = pick(glands);
        const others = shuffleArray(glands.filter(function (i) { return i.g !== x.g; })).map(function (i) { return i.g; });
        return buildMCQ(
          'Which endocrine gland secretes: "' + x.h + '"?',
          x.g, others,
          x.g + ' secretes ' + x.h + '.', ''
        );
      },
      hard: function () {
        const trop = [
          { t: 'Phototropism', ex: 'Shoot bending towards window sunlight' },
          { t: 'Geotropism', ex: 'Roots growing downward into soil against gravity' },
          { t: 'Chemotropism', ex: 'Pollen tube growing down style toward chemical signals of ovules' },
          { t: 'Hydrotropism', ex: 'Plant roots bending toward moist soil water source' }
        ];
        const x = pick(trop);
        const others = shuffleArray(trop.filter(function (i) { return i.t !== x.t; })).map(function (i) { return i.t; });
        return buildMCQ(
          'Which directional plant movement is demonstrated by: "' + x.ex + '"?',
          x.t, others,
          x.ex + ' is an example of ' + x.t + '.', ''
        );
      }
    },

    // Class 10 Science Ch 7: How do Organisms Reproduce?
    c10s_ch7: {
      easy: function () {
        const modes = [
          { org: 'Amoeba', mode: 'Binary fission (splits into 2 daughter cells)' },
          { org: 'Plasmodium', mode: 'Multiple fission (produces many daughter cells at once)' },
          { org: 'Spirogyra', mode: 'Fragmentation (breaks into smaller pieces that grow)' },
          { org: 'Planaria / Hydra', mode: 'Regeneration from cut body fragments' },
          { org: 'Bryophyllum', mode: 'Vegetative propagation via leaf margin buds' },
          { org: 'Rhizopus (Bread mould)', mode: 'Spore formation inside sporangia' }
        ];
        const m = pick(modes);
        const others = shuffleArray(modes.filter(function (i) { return i.org !== m.org; })).slice(0, 3).map(function (i) { return i.org; });
        return buildMCQ(
          'Which organism primarily reproduces by "' + m.mode + '"?',
          m.org, others,
          m.org + ' reproduces via ' + m.mode + '.', ''
        );
      },
      medium: function () {
        const parts = [
          { p: 'Stigma', desc: 'Sticky terminal tip of pistil receiving pollen grains' },
          { p: 'Anther', desc: 'Male part of stamen producing yellowish pollen grains' },
          { p: 'Ovary', desc: 'Swollen basal part of pistil that ripens into Fruit after fertilisation' },
          { p: 'Ovule', desc: 'Contains egg cell and develops into tough Seed after fertilisation' }
        ];
        const x = pick(parts);
        const others = shuffleArray(parts.filter(function (i) { return i.p !== x.p; })).map(function (i) { return i.p; });
        return buildMCQ(
          'In a flowering plant, which structure matches: "' + x.desc + '"?',
          x.p, others,
          x.p + ': ' + x.desc + '.', ''
        );
      },
      hard: function () {
        const n = pick([14, 16, 20, 24, 38, 46]);
        return buildMCQ(
          'If a somatic body cell of a species has ' + n + ' chromosomes, how many chromosomes exist in its sperm/ovum and in the zygote formed after fertilisation?',
          'Gamete: ' + (n / 2) + ', Zygote: ' + n,
          ['Gamete: ' + n + ', Zygote: ' + (2 * n), 'Gamete: ' + (n / 2) + ', Zygote: ' + (n / 2), 'Gamete: ' + n + ', Zygote: ' + n],
          'Meiosis halves chromosomes to ' + (n / 2) + ' in gametes; fertilisation restores ' + n + ' in the zygote.', ''
        );
      }
    },

    // Class 10 Science Ch 8: Heredity
    c10s_ch8: {
      easy: function () {
        const crosses = [
          { c: 'TT × tt (Pure Tall × Pure Dwarf)', f1: '100% Tall (Tt)' },
          { c: 'Tt × Tt (F1 Hybrid self-cross)', f1: '3 Tall : 1 Dwarf (Phenotypic)' },
          { c: 'Tt × tt (Test cross)', f1: '1 Tall : 1 Dwarf (50% each)' }
        ];
        const x = pick(crosses);
        return buildMCQ(
          'In Mendel’s pea experiment, what offspring phenotype ratio results from ' + x.c + '?',
          x.f1,
          ['100% Tall (Tt)', '3 Tall : 1 Dwarf (Phenotypic)', '1 Tall : 1 Dwarf (50% each)', '100% Dwarf (tt)'].filter(function (v) { return v !== x.f1; }),
          x.c + ' yields ' + x.f1 + '.', ''
        );
      },
      medium: function () {
        const total = pick([400, 800, 1200, 1600]);
        const dwarf = total / 4;
        const tall = total - dwarf;
        return buildMCQ(
          'In an F2 monohybrid cross (Tt × Tt) producing ' + total + ' pea plants, approximately how many plants will be TALL?',
          tall, [dwarf, total / 2, total],
          'F2 phenotypic ratio is 3 Tall : 1 Dwarf -> (3/4) × ' + total + ' = ' + tall + ' tall plants.', ''
        );
      },
      hard: function () {
        const total = pick([160, 320, 480, 640]);
        const recBoth = total / 16; // 1/16 wrinkled green in 9:3:3:1
        const domBoth = (total * 9) / 16; // 9/16 round yellow
        return buildMCQ(
          'In a Mendel dihybrid F2 generation (RrYy × RrYy) of ' + total + ' seeds, how many seeds are expected to be BOTH Round & Yellow (9 : 3 : 3 : 1)?',
          domBoth, [recBoth, total / 4, (total * 3) / 16],
          'Round-Yellow fraction = 9/16 -> (9/16) × ' + total + ' = ' + domBoth + ' seeds.', ''
        );
      }
    },

    // Class 10 Science Ch 9: Light — Mirror, Lens & Power Numericals
    c10s_ch9: {
      easy: function () {
        const isConvex = Math.random() > 0.5;
        const fCm = pick([10, 20, 25, 40, 50]);
        const p = Number(((isConvex ? 100 : -100) / fCm).toFixed(2));
        const pStr = (p > 0 ? '+' : '') + formatNum(p) + ' D';
        return buildMCQ(
          'Find the power of a ' + (isConvex ? 'convex' : 'concave') + ' lens of focal length ' + fCm + ' cm.',
          pStr,
          [(p > 0 ? '-' : '+') + formatNum(Math.abs(p)) + ' D', formatNum(1 / fCm) + ' D', (p * 2) + ' D'],
          (isConvex ? 'Convex f = +' : 'Concave f = -') + (fCm / 100) + ' m. P = 1/f(m) = ' + pStr + '.', ''
        );
      },
      medium: function () {
        // Scaled optical lens/mirror families for exact clean integers
        const useLens = Math.random() > 0.5;
        const m = randInt(3, 12);
        if (useLens) {
          // Convex lens: (u0=-3, v0=+6, f0=+2) or (u0=-4, v0=+12, f0=+3)
          const fam = pick([{ u0: -3, v0: 6, f0: 2 }, { u0: -4, v0: 12, f0: 3 }, { u0: -5, v0: 20, f0: 4 }]);
          const u = fam.u0 * m, v = fam.v0 * m, f = fam.f0 * m;
          return buildMCQ(
            'An object is placed ' + Math.abs(u) + ' cm in front of a convex lens of focal length ' + f + ' cm. Find the image distance v (with sign).',
            '+' + v + ' cm', ['-' + v + ' cm', '+' + (f + Math.abs(u)) + ' cm', '+' + Math.round(v / 2) + ' cm'],
            '1/v = 1/f + 1/u = 1/' + f + ' + 1/(' + u + ') = 1/' + v + ' -> v = +' + v + ' cm (real, inverted).', ''
          );
        } else {
          // Concave mirror: (u0=-6, v0=-3, f0=-2) or (u0=-4, v0=-12, f0=-3)
          const fam = pick([{ u0: -6, v0: -3, f0: -2 }, { u0: -4, v0: -12, f0: -3 }]);
          const u = fam.u0 * m, v = fam.v0 * m, f = fam.f0 * m;
          return buildMCQ(
            'An object is placed ' + Math.abs(u) + ' cm in front of a concave mirror of focal length ' + Math.abs(f) + ' cm. Find image distance v.',
            v + ' cm', ['+' + Math.abs(v) + ' cm', (u + f) + ' cm', (v - 6) + ' cm'],
            '1/v = 1/(' + f + ') - 1/(' + u + ') = 1/(' + v + ') -> v = ' + v + ' cm (in front of mirror).', ''
          );
        }
      },
      hard: function () {
        // Tricky sign-convention magnification problem
        const k = pick([2, 3, 4]);
        const uMag = randInt(4, 15) * k; // ensures clean division if needed, actually let's make v clean
        const isReal = Math.random() > 0.5;
        const u = -randInt(8, 25);
        if (isReal) {
          // Concave mirror forms k-times magnified REAL image -> m = -k = -v/u -> v = k * u (negative)
          const v = k * u;
          const f = Number(((u * v) / (u + v)).toFixed(2));
          return buildMCQ(
            'A concave mirror forms a ' + k + '-times magnified REAL image of an object placed at ' + Math.abs(u) + ' cm in front of it. Where is the image formed?',
            v + ' cm (in front)', ['+' + Math.abs(v) + ' cm (behind)', (u / k).toFixed(1) + ' cm', (v - 10) + ' cm'],
            'Real image => m = -' + k + '. Using m = -v/u with u = ' + u + ' cm: -' + k + ' = -v/(' + u + ') -> v = ' + v + ' cm (in front).', ''
          );
        } else {
          // Virtual image m = +k = -v/u -> v = -k * u (positive behind mirror)
          const v = -k * u;
          return buildMCQ(
            'A concave mirror forms a ' + k + '-times magnified VIRTUAL, erect image of an object placed at ' + Math.abs(u) + ' cm in front of it. Find image position v.',
            '+' + v + ' cm (behind mirror)', ['-' + v + ' cm (in front)', '+' + (Math.abs(u) + k) + ' cm', '-' + Math.abs(u) + ' cm'],
            'Virtual erect image => m = +' + k + '. Using m = -v/u with u = ' + u + ' cm: +' + k + ' = -v/(' + u + ') -> v = +' + v + ' cm.', ''
          );
        }
      }
    },

    // Class 10 Science Ch 10: Human Eye
    c10s_ch10: {
      easy: function () {
        const defs = [
          { part: 'Cornea', role: 'Transparent curved outer bulge where most light refraction occurs' },
          { part: 'Iris', role: 'Dark muscular diaphragm controlling the size of the pupil' },
          { part: 'Retina', role: 'Light-sensitive delicate membrane where real inverted image forms' },
          { part: 'Crystalline Eye Lens', role: 'Adjusts focal length via ciliary muscles (Accommodation)' }
        ];
        const d = pick(defs);
        const others = shuffleArray(defs.filter(function (i) { return i.part !== d.part; })).map(function (i) { return i.part; });
        return buildMCQ(
          'Which part of the human eye acts as: "' + d.role + '"?',
          d.part, others,
          d.part + ': ' + d.role + '.', ''
        );
      },
      medium: function () {
        const farCm = pick([40, 50, 80, 100, 125, 200]);
        const p = Number((-100 / farCm).toFixed(2));
        return buildMCQ(
          'The far point of a myopic person is ' + farCm + ' cm in front of the eye. Find the power of the corrective lens required.',
          formatNum(p) + ' D', ['+' + formatNum(Math.abs(p)) + ' D', formatNum(-farCm / 100) + ' D', formatNum(p * 2) + ' D'],
          'f = -' + (farCm / 100) + ' m. Power P = 1/f = -100/' + farCm + ' = ' + formatNum(p) + ' D (Concave lens).', ''
        );
      },
      hard: function () {
        const nearCm = pick([50, 75, 100, 150, 200]);
        const p = Number((4 - 100 / nearCm).toFixed(2)); // 1/(-near_m) - 1/(-0.25) = 4 - 1/near_m
        const pStr = '+' + formatNum(p) + ' D';
        return buildMCQ(
          'The near point of a hypermetropic eye is ' + nearCm + ' cm. What lens power is needed to read comfortably at 25 cm?',
          pStr, ['-' + formatNum(p) + ' D', '+' + formatNum(100 / nearCm) + ' D', '+4 D'],
          'u = -0.25 m, v = -' + (nearCm / 100) + ' m. P = 1/v - 1/u = -' + formatNum(100 / nearCm) + ' + 4 = ' + pStr + ' (Convex lens).', ''
        );
      }
    },

    // Class 10 Science Ch 11: Electricity (Ohm's Law, Parallel/Series, Heating, Power)
    c10s_ch11: {
      easy: function () {
        const i = randInt(2, 9);
        const r = randInt(3, 15);
        const v = i * r;
        return buildMCQ(
          'A resistor of ' + r + ' Ω carries a steady current of ' + i + ' A. Find the potential difference across it.',
          v, [r / i, v + r, i + r],
          'By Ohm’s Law: V = I × R = ' + i + ' × ' + r + ' = ' + v + ' V.', 'V'
        );
      },
      medium: function () {
        const pairs = [
          { r1: 3, r2: 6, eq: 2 },
          { r1: 4, r2: 12, eq: 3 },
          { r1: 6, r2: 12, eq: 4 },
          { r1: 10, r2: 15, eq: 6 },
          { r1: 12, r2: 24, eq: 8 },
          { r1: 5, r2: 20, eq: 4 }
        ];
        const m = randInt(1, 4);
        const p = pick(pairs);
        const r1 = p.r1 * m, r2 = p.r2 * m, eq = p.eq * m;
        return buildMCQ(
          'Two resistors of ' + r1 + ' Ω and ' + r2 + ' Ω are connected in PARALLEL. Calculate their equivalent resistance.',
          eq, [r1 + r2, Math.round((r1 + r2) / 2), eq * 2],
          '1/R = 1/' + r1 + ' + 1/' + r2 + ' -> R = (' + r1 + '×' + r2 + ')/(' + r1 + '+' + r2 + ') = ' + eq + ' Ω.', 'Ω'
        );
      },
      hard: function () {
        const vRated = 220;
        const pRated = pick([40, 60, 100, 120, 200]);
        const vUsed = 110;
        const pActual = pRated / 4;
        return buildMCQ(
          'An electric bulb is rated ' + vRated + ' V, ' + pRated + ' W. When operated on ' + vUsed + ' V supply, what power does it consume?',
          pActual, [pRated / 2, pRated, pRated / 8],
          'Resistance R = V²/P stays constant. Halving voltage reduces P = V²/R to (1/2)² = 1/4 of ' + pRated + ' W = ' + pActual + ' W.', 'W'
        );
      }
    },

    // Class 10 Science Ch 13: Our Environment
    c10s_ch13: {
      easy: function () {
        const p = pick([5000, 10000, 20000, 50000, 80000]);
        const sec = p / 100;
        return buildMCQ(
          'If producers hold ' + p.toLocaleString('en-IN') + ' J of energy, how much energy reaches secondary consumers (3rd trophic level) by the 10% law?',
          sec, [p / 10, p / 1000, p / 2],
          'Producers (' + p + ' J) -> Primary (' + (p / 10) + ' J) -> Secondary (' + sec + ' J).', 'J'
        );
      },
      medium: function () {
        const top = pick([2, 5, 10, 15, 25]);
        const prod = top * 1000;
        return buildMCQ(
          'In a 4-level food chain (Grass → Grasshopper → Frog → Snake), the Snake gets ' + top + ' J of energy. How much energy did Grass hold?',
          prod, [top * 100, top * 10000, top * 10],
          'Working backward 3 trophic jumps (×10 each): ' + top + ' -> ' + (top * 10) + ' -> ' + (top * 100) + ' -> ' + prod + ' J.', 'J'
        );
      },
      hard: function () {
        const sun = pick([10000, 20000, 50000, 100000]);
        const plant = sun * 0.01; // 1% sunlight captured
        const tiger = plant * 0.01; // Deer (0.1) -> Tiger (0.01)
        return buildMCQ(
          sun.toLocaleString('en-IN') + ' J of solar energy falls on green plants (plants capture only 1% of sunlight). In Plants → Deer → Tiger, how much reaches the Tiger?',
          tiger, [sun * 0.001, plant, sun * 0.0001],
          'Plants capture 1% of ' + sun + ' = ' + plant + ' J. Deer gets 10% (' + (plant / 10) + ' J); Tiger gets 10% of that = ' + tiger + ' J.', 'J'
        );
      }
    }
  };

  /* ========================================================================
     MATHEMATICS PROCEDURAL GENERATORS (ALL 50 CHAPTERS ACROSS CLASSES 6–10)
     ======================================================================== */
  const MATHS_GENERATORS = {
    // ---------------- CLASS 6 ----------------
    c6m_ch1: {
      easy: function () {
        const d = randInt(2, 9);
        const pos = pick([100, 1000, 10000]);
        const num = randInt(1, 8) * pos * 10 + d * pos + randInt(10, 99);
        return buildMCQ(
          'What is the place value of ' + d + ' in ' + num.toLocaleString('en-IN') + '?',
          d * pos, [d, d * pos * 10, Math.max(1, Math.round((d * pos) / 10))],
          d + ' is in the ' + pos + 's place, so place value = ' + (d * pos) + '.', ''
        );
      },
      medium: function () {
        const d = randInt(3, 9);
        const pv = d * 1000;
        const n = randInt(1, 8) * 10000 + pv + 214;
        return buildMCQ(
          'Find the difference between the place value and face value of ' + d + ' in ' + n + '.',
          pv - d, [pv, pv + d, pv - 10 * d],
          'Place value = ' + pv + ', Face value = ' + d + '. Difference = ' + (pv - d) + '.', ''
        );
      },
      hard: function () {
        const n = randInt(5, 14);
        return buildMCQ(
          'Find the sum of the first ' + n + ' consecutive odd natural numbers (1 + 3 + 5 + ...).',
          n * n, [n * (n + 1), (n - 1) * (n - 1), n * 2],
          'Sum of first n odd numbers = n². Here ' + n + '² = ' + (n * n) + '.', ''
        );
      }
    },
    c6m_ch2: {
      easy: function () {
        const a = randInt(12, 48);
        const b = randInt(10, 30);
        return buildMCQ(
          'Evaluate using the commutative/associative law: ' + a + ' + ' + b + ' + ' + (100 - a),
          100 + b, [100 - b, a + b, 200 + b],
          'Pair (' + a + ' + ' + (100 - a) + ') = 100, then 100 + ' + b + ' = ' + (100 + b) + '.', ''
        );
      },
      medium: function () {
        const k = randInt(120, 490);
        const a = randInt(11, 24);
        const b = 30 - a;
        return buildMCQ(
          'Evaluate using distributive property: ' + k + ' × ' + a + ' + ' + k + ' × ' + b,
          k * 30, [k * 20, k * 30 + k, k * 10],
          k + ' × (' + a + ' + ' + b + ') = ' + k + ' × 30 = ' + (k * 30) + '.', ''
        );
      },
      hard: function () {
        const a = pick([4, 6, 8, 9, 10, 12]);
        const b = pick([6, 8, 12, 15, 16]);
        const c = pick([10, 12, 18, 20, 24]);
        const res = lcm(lcm(a, b), c);
        if (a === b && b === c) return null;
        return buildMCQ(
          'Three traffic lights change every ' + a + ', ' + b + ', and ' + c + ' seconds. After how many seconds will they next change together?',
          res, [gcd(gcd(a, b), c), a + b + c, res * 2],
          'LCM(' + a + ', ' + b + ', ' + c + ') = ' + res + ' seconds.', 's'
        );
      }
    },
    c6m_ch3: {
      easy: function () {
        const ang = randInt(15, 85);
        return buildMCQ(
          'An angle measuring ' + ang + '° is classified as:',
          'Acute angle', ['Obtuse angle', 'Right angle', 'Reflex angle'],
          'Angles strictly between 0° and 90° are acute angles.', ''
        );
      },
      medium: function () {
        const n = randInt(5, 10);
        const diag = (n * (n - 3)) / 2;
        return buildMCQ(
          'How many diagonals does a polygon with ' + n + ' sides have?',
          diag, [n, n - 3, diag + n],
          'Diagonals = n(n - 3)/2 = ' + n + '(' + (n - 3) + ')/2 = ' + diag + '.', ''
        );
      },
      hard: function () {
        const h = randInt(2, 5);
        const deg = h * 30;
        return buildMCQ(
          'What smaller angle do the clock hands make at ' + h + ':00?',
          deg + '°', [(deg + 30) + '°', (deg - 30) + '°', (360 - deg) + '°'],
          'Each hour mark is 30°. At ' + h + ':00, angle = ' + h + ' × 30° = ' + deg + '°.', ''
        );
      }
    },
    c6m_ch4: {
      easy: function () {
        const a = randInt(5, 40);
        return buildMCQ(
          'What is the additive inverse of -' + a + '?',
          a, [-a, 0, a + 1],
          '-' + a + ' + ' + a + ' = 0, so additive inverse is +' + a + '.', ''
        );
      },
      medium: function () {
        const a = randInt(8, 25);
        const b = randInt(15, 40);
        return buildMCQ(
          'Evaluate: (-' + a + ') - (-' + b + ')',
          b - a, [-(a + b), a - b, a + b],
          '-' + a + ' + ' + b + ' = ' + (b - a) + '.', ''
        );
      },
      hard: function () {
        const t0 = -randInt(3, 12);
        const rise = randInt(8, 18);
        const drop = randInt(5, 14);
        const ans = t0 + rise - drop;
        return buildMCQ(
          'At dawn temperature was ' + t0 + '°C. By noon it rose ' + rise + '°C, then dropped ' + drop + '°C by midnight. Midnight temperature?',
          ans + '°C', [(ans + 4) + '°C', (t0 + rise + drop) + '°C', (rise - drop) + '°C'],
          t0 + ' + ' + rise + ' - ' + drop + ' = ' + ans + '°C.', ''
        );
      }
    },
    c6m_ch5: {
      easy: function () {
        const num = randInt(2, 7);
        const den = num + randInt(2, 6);
        const k = randInt(2, 5);
        return buildMCQ(
          'Which fraction is equivalent to ' + num + '/' + den + '?',
          (num * k) + '/' + (den * k), [(num + k) + '/' + (den + k), (num * k) + '/' + den, num + '/' + (den * k)],
          'Multiply top and bottom by ' + k + ': ' + (num * k) + '/' + (den * k) + '.', ''
        );
      },
      medium: function () {
        const a = randInt(3, 9);
        const b = randInt(1, a - 1);
        const whole = Number((a + 0.5).toFixed(1));
        const sub = Number((b + 0.25).toFixed(2));
        const diff = Number((whole - sub).toFixed(2));
        return buildMCQ(
          'Subtract ' + sub + ' from ' + whole + '.',
          diff, [Number((diff + 0.5).toFixed(2)), Number((diff - 0.5).toFixed(2)), Number((whole + sub).toFixed(2))],
          whole + '0 - ' + sub + ' = ' + diff + '.', ''
        );
      },
      hard: function () {
        const a = randInt(1, 5);
        const b = randInt(1, 3);
        // a/4 + b/5 = (5a + 4b)/20
        const num = 5 * a + 4 * b;
        const g = gcd(num, 20);
        const rn = num / g, rd = 20 / g;
        return buildMCQ(
          'Simplify: ' + a + '/4 + ' + b + '/5',
          rn + '/' + rd, [(a + b) + '/9', (rn + 1) + '/' + rd, (5 * a - 4 * b) + '/20'],
          'LCM(4, 5) = 20 -> (' + (5 * a) + ' + ' + (4 * b) + ')/20 = ' + rn + '/' + rd + '.', ''
        );
      }
    },
    c6m_ch6: {
      easy: function () {
        const s = randInt(5, 22);
        return buildMCQ(
          'Find the perimeter of a square of side ' + s + ' cm.',
          4 * s, [s * s, 2 * s, 3 * s],
          'Perimeter = 4 × side = 4 × ' + s + ' = ' + (4 * s) + ' cm.', 'cm'
        );
      },
      medium: function () {
        const s = randInt(6, 19);
        return buildMCQ(
          'The perimeter of a square park is ' + (4 * s) + ' m. What is its area?',
          s * s, [4 * s, 2 * s, s * s + 10],
          'Side = ' + (4 * s) + '/4 = ' + s + ' m. Area = ' + s + '² = ' + (s * s) + ' m².', 'm²'
        );
      },
      hard: function () {
        const s = randInt(8, 20);
        const l = s + randInt(2, 5);
        const b = 2 * s - l;
        return buildMCQ(
          'A square wire of side ' + s + ' cm is rebent into a rectangle of length ' + l + ' cm. Find its breadth.',
          b, [s, l - b, b + 4],
          'Perimeter stays ' + (4 * s) + ' cm. 2(' + l + ' + b) = ' + (4 * s) + ' -> b = ' + b + ' cm.', 'cm'
        );
      }
    },
    c6m_ch7: {
      easy: function () {
        const a = randInt(3, 12);
        const x = randInt(4, 15);
        return buildMCQ(
          'Solve for x: ' + a + 'x = ' + (a * x),
          x, [a, x + a, a * x - a],
          'x = ' + (a * x) + ' / ' + a + ' = ' + x + '.', ''
        );
      },
      medium: function () {
        const age = randInt(10, 16);
        const k = randInt(3, 8);
        return buildMCQ(
          'If Meera’s present age is y years, and y = ' + age + ', what will be her age ' + k + ' years from now?',
          age + k, [age - k, age * k, age + k + 2],
          'After ' + k + ' years: y + ' + k + ' = ' + age + ' + ' + k + ' = ' + (age + k) + ' years.', 'years'
        );
      },
      hard: function () {
        const n = randInt(6, 18);
        const sticks = 3 * n + 1;
        return buildMCQ(
          'Matchstick squares joined in a row follow the rule (3n + 1) sticks for n squares. How many sticks for ' + n + ' squares?',
          sticks, [4 * n, 3 * n, 3 * n - 1],
          '3(' + n + ') + 1 = ' + sticks + ' matchsticks.', ''
        );
      }
    },
    c6m_ch8: {
      easy: function () {
        const a = randInt(2, 5);
        const b = a + randInt(1, 4);
        const k = randInt(3, 9);
        const g = gcd(a, b);
        return buildMCQ(
          'Write the ratio ' + (a * k) + ' : ' + (b * k) + ' in simplest form.',
          (a / g) + ' : ' + (b / g), [(b / g) + ' : ' + (a / g), a + ' : ' + (b + 1), '1 : ' + k],
          'Divide both terms by ' + (k * g) + ' -> ' + (a / g) + ' : ' + (b / g) + '.', ''
        );
      },
      medium: function () {
        const price = randInt(12, 35);
        const q1 = randInt(4, 9);
        const q2 = randInt(7, 15);
        if (q1 === q2) return null;
        return buildMCQ(
          'If ' + q1 + ' notebooks cost ₹' + (q1 * price) + ', find the cost of ' + q2 + ' such notebooks.',
          '₹' + (q2 * price), ['₹' + (q2 * price + price), '₹' + (q1 * price + q2), '₹' + (q2 * (price - 2))],
          'Cost of 1 notebook = ₹' + price + '. For ' + q2 + ' notebooks: ' + q2 + ' × ' + price + ' = ₹' + (q2 * price) + '.', ''
        );
      },
      hard: function () {
        const r1 = randInt(2, 5);
        const r2 = r1 + randInt(1, 4);
        const unit = randInt(20, 60);
        const total = (r1 + r2) * unit;
        return buildMCQ(
          'Divide ₹' + total + ' between Ravi and Tina in the ratio ' + r1 + ' : ' + r2 + '. How much does Tina receive?',
          '₹' + (r2 * unit), ['₹' + (r1 * unit), '₹' + (total / 2), '₹' + (r2 * unit + 20)],
          'Total parts = ' + (r1 + r2) + '. Tina gets (' + r2 + '/' + (r1 + r2) + ') × ' + total + ' = ₹' + (r2 * unit) + '.', ''
        );
      }
    },

    // ---------------- CLASS 7 ----------------
    c7m_ch1: {
      easy: function () {
        const a = randInt(3, 14);
        const b = randInt(3, 12);
        return buildMCQ(
          'Evaluate: (-' + a + ') × (-' + b + ')',
          a * b, [-(a * b), a + b, -(a + b)],
          'Negative × Negative = Positive: ' + (a * b) + '.', ''
        );
      },
      medium: function () {
        const k = randInt(15, 45);
        const a = randInt(20, 40);
        const b = a + 10;
        return buildMCQ(
          'Evaluate using distributive law: ' + a + ' × (-' + k + ') + (-' + k + ') × (-' + b + ')',
          k * 10, [-(k * 10), k * (a + b), 0],
          '(-' + k + ') × (' + a + ' - ' + b + ') = (-' + k + ') × (-10) = ' + (k * 10) + '.', ''
        );
      },
      hard: function () {
        const ok = randInt(5, 12);
        const bad = randInt(2, 8);
        const score = ok * 5 - bad * 2;
        return buildMCQ(
          'In a quiz, +5 marks are awarded for each correct answer and -2 for each wrong answer. Sara gets ' + ok + ' right and ' + bad + ' wrong. Total score?',
          score, [ok * 5, ok * 5 + bad * 2, score - 4],
          '(' + ok + ' × 5) + (' + bad + ' × -2) = ' + (ok * 5) + ' - ' + (bad * 2) + ' = ' + score + '.', ''
        );
      }
    },
    c7m_ch2: {
      easy: function () {
        const a = randInt(2, 9);
        const b = randInt(2, 9);
        return buildMCQ(
          'Multiply: 0.' + a + ' × 0.' + b,
          Number(((a * b) / 100).toFixed(2)), [Number(((a * b) / 10).toFixed(1)), Number(((a * b) / 1000).toFixed(3)), a + b],
          a + ' × ' + b + ' = ' + (a * b) + ' with 2 decimal places -> ' + Number(((a * b) / 100).toFixed(2)) + '.', ''
        );
      },
      medium: function () {
        const d = randInt(2, 9);
        const q = randInt(12, 48);
        const num = Number((d * q * 0.1).toFixed(1));
        const div = Number((d * 0.1).toFixed(1));
        return buildMCQ(
          'Divide: ' + num + ' ÷ ' + div,
          q, [Number((q / 10).toFixed(1)), q * 10, q + 2],
          num + ' / ' + div + ' = ' + (d * q) + ' / ' + d + ' = ' + q + '.', ''
        );
      },
      hard: function () {
        const n = randInt(5, 9);
        const side = randInt(2, 5) + 0.5;
        const perim = Number((n * side).toFixed(1));
        return buildMCQ(
          'Each side of a regular polygon is ' + side + ' cm and its perimeter is ' + perim + ' cm. How many sides does it have?',
          n, [n + 1, n - 1, Math.round(perim)],
          'Sides = ' + perim + ' / ' + side + ' = ' + n + '.', ''
        );
      }
    },
    c7m_ch3: {
      easy: function () {
        const start = randInt(3, 18);
        const d = randInt(2, 5);
        const arr = [start, start + d, start + 2 * d, start + 3 * d, start + 4 * d];
        return buildMCQ(
          'Find the arithmetic mean of: ' + arr.join(', '),
          start + 2 * d, [start + d, start + 3 * d, start + 4 * d],
          'Sum = ' + (5 * (start + 2 * d)) + ', Mean = ' + (start + 2 * d) + '.', ''
        );
      },
      medium: function () {
        const a = randInt(10, 30);
        const arr = shuffleArray([a - 5, a - 2, a, a + 4, a + 9]);
        return buildMCQ(
          'Find the median of the observations: ' + arr.join(', '),
          a, [a - 2, a + 4, a - 5],
          'Ordered middle value (3rd of 5) is ' + a + '.', ''
        );
      },
      hard: function () {
        const mean5 = randInt(15, 30);
        const mean4 = mean5 - randInt(2, 5);
        const excluded = 5 * mean5 - 4 * mean4;
        return buildMCQ(
          'The mean of 5 numbers is ' + mean5 + '. If one number is excluded, the mean becomes ' + mean4 + '. Find the excluded number.',
          excluded, [mean5 - mean4, excluded - 5, excluded + 4],
          'Sum of 5 = ' + (5 * mean5) + '; Sum of 4 = ' + (4 * mean4) + '. Excluded = ' + excluded + '.', ''
        );
      }
    },
    c7m_ch4: {
      easy: function () {
        const a = randInt(2, 7);
        const b = randInt(3, 15);
        const x = randInt(3, 12);
        const rhs = a * x - b;
        return buildMCQ(
          'Solve: ' + a + 'm - ' + b + ' = ' + rhs,
          x, [x + 2, Math.max(1, x - 2), rhs],
          a + 'm = ' + (rhs + b) + ' -> m = ' + x + '.', ''
        );
      },
      medium: function () {
        const a = randInt(2, 6);
        const b = randInt(2, 9);
        const x = b + randInt(3, 10);
        const rhs = a * (x - b);
        return buildMCQ(
          'Solve: ' + a + '(n - ' + b + ') = ' + rhs,
          x, [x - b, x + b, Math.round(rhs / a)],
          'n - ' + b + ' = ' + (rhs / a) + ' -> n = ' + x + '.', ''
        );
      },
      hard: function () {
        const m = randInt(10, 22);
        const sum = 3 * m;
        return buildMCQ(
          'The sum of three consecutive integers is ' + sum + '. What is the largest of the three integers?',
          m + 1, [m, m - 1, sum / 2],
          '(m-1) + m + (m+1) = ' + sum + ' -> m = ' + m + '. Largest = ' + (m + 1) + '.', ''
        );
      }
    },
    c7m_ch5: {
      easy: function () {
        const a = randInt(12, 78);
        return buildMCQ(
          'Find the complement of ' + a + '°.',
          (90 - a) + '°', [(180 - a) + '°', a + '°', (90 + a) + '°'],
          '90° - ' + a + '° = ' + (90 - a) + '°.', ''
        );
      },
      medium: function () {
        const int1 = randInt(30, 75);
        const int2 = randInt(35, 80);
        const ext = int1 + int2;
        return buildMCQ(
          'An exterior angle of a triangle measures ' + ext + '° and one interior opposite angle is ' + int1 + '°. Find the other interior opposite angle.',
          int2 + '°', [(180 - ext) + '°', (int2 + 10) + '°', ext + '°'],
          'Exterior angle = sum of interior opposite angles -> ' + ext + '° - ' + int1 + '° = ' + int2 + '°.', ''
        );
      },
      hard: function () {
        const trip = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
        const k = randInt(1, 3);
        const a = trip[0] * k, b = trip[1] * k, c = trip[2] * k;
        return buildMCQ(
          'In a right triangle, the hypotenuse is ' + c + ' cm and one leg is ' + a + ' cm. Find the other leg.',
          b, [c - a, a + 2, b + 3],
          '√(' + c + '² - ' + a + '²) = √(' + (c * c - a * a) + ') = ' + b + ' cm.', 'cm'
        );
      }
    },
    c7m_ch6: {
      easy: function () {
        const pct = randInt(1, 9) * 5;
        const val = randInt(2, 12) * 20;
        const ans = (pct * val) / 100;
        return buildMCQ(
          'Find ' + pct + '% of ' + val + '.',
          ans, [ans * 2, ans + 10, val - ans],
          '(' + pct + '/100) × ' + val + ' = ' + ans + '.', ''
        );
      },
      medium: function () {
        const p = randInt(1, 8) * 1000;
        const r = randInt(4, 12);
        const t = randInt(2, 5);
        const si = (p * r * t) / 100;
        return buildMCQ(
          'Calculate Simple Interest on ₹' + p + ' at ' + r + '% p.a. for ' + t + ' years.',
          '₹' + si, ['₹' + (si + 100), '₹' + (si / t), '₹' + (p + si)],
          'SI = (P×R×T)/100 = (' + p + '×' + r + '×' + t + ')/100 = ₹' + si + '.', ''
        );
      },
      hard: function () {
        const pct = pick([10, 20, 25]);
        const cp = randInt(4, 20) * 100;
        const sp = cp + (cp * pct) / 100;
        return buildMCQ(
          'An article sold for ₹' + sp + ' yielded a ' + pct + '% profit. What was its Cost Price?',
          '₹' + cp, ['₹' + (sp - (sp * pct) / 100), '₹' + (cp - 50), '₹' + (cp + 100)],
          '(' + (100 + pct) + '%) of CP = ' + sp + ' -> CP = (' + sp + ' × 100)/' + (100 + pct) + ' = ₹' + cp + '.', ''
        );
      }
    },
    c7m_ch7: {
      easy: function () {
        const b = randInt(2, 5);
        const p = randInt(3, 5);
        return buildMCQ(
          'Find the value of ' + b + '^' + p + '.',
          Math.pow(b, p), [b * p, Math.pow(b, p - 1), Math.pow(b, p) + b],
          b + ' multiplied ' + p + ' times = ' + Math.pow(b, p) + '.', ''
        );
      },
      medium: function () {
        const b = randInt(2, 7);
        const p1 = randInt(2, 4);
        const p2 = randInt(2, 3);
        const sub = p1 * p2 - 2;
        return buildMCQ(
          'Simplify: (' + b + '^' + p1 + ')^' + p2 + ' ÷ ' + b + '^' + sub,
          b * b, [b, Math.pow(b, 3), b * 2],
          b + '^' + (p1 * p2) + ' ÷ ' + b + '^' + sub + ' = ' + b + '^2 = ' + (b * b) + '.', ''
        );
      },
      hard: function () {
        const a = randInt(2, 9);
        const b = randInt(2, 9);
        const c = randInt(2, 9);
        return buildMCQ(
          'Evaluate: (' + a + '^0 + ' + b + '^0) × ' + c + '^0',
          2, [0, 1, a + b],
          'Any non-zero number to power 0 equals 1: (1 + 1) × 1 = 2.', ''
        );
      }
    },
    c7m_ch8: {
      easy: function () {
        const b = randInt(6, 20);
        const h = randInt(4, 15);
        return buildMCQ(
          'Area of a triangle with base ' + b + ' cm and height ' + h + ' cm?',
          0.5 * b * h, [b * h, b + h, b * h * 2],
          'Area = ½ × ' + b + ' × ' + h + ' = ' + (0.5 * b * h) + ' cm².', 'cm²'
        );
      },
      medium: function () {
        const k = randInt(1, 4);
        const r = 7 * k;
        const area = 22 * k * r;
        return buildMCQ(
          'Find the area of a circle of radius ' + r + ' cm (take π = 22/7).',
          area, [44 * k, area / 2, area + 44],
          'Area = (22/7) × ' + r + ' × ' + r + ' = ' + area + ' cm².', 'cm²'
        );
      },
      hard: function () {
        const a = randInt(2, 5);
        const b = -randInt(1, 4);
        const c = randInt(1, 9);
        const val = 2 * a * a + b * b + c;
        return buildMCQ(
          'Find the value of 2a² + b² + ' + c + ' when a = ' + a + ' and b = ' + b + '.',
          val, [2 * a * a - b * b + c, val + 4, val - 2],
          '2(' + (a * a) + ') + (' + (b * b) + ') + ' + c + ' = ' + val + '.', ''
        );
      }
    },

    // ---------------- CLASS 8 ----------------
    c8m_ch1: {
      easy: function () {
        const a = randInt(2, 11);
        const b = a + randInt(1, 8);
        return buildMCQ(
          'What is the multiplicative inverse (reciprocal) of -' + a + '/' + b + '?',
          '-' + b + '/' + a, [b + '/' + a, a + '/' + b, '-' + a + '/' + b],
          'Reciprocal keeps the sign and flips numerator/denominator: -' + b + '/' + a + '.', ''
        );
      },
      medium: function () {
        const a = randInt(2, 7);
        const b = randInt(3, 9);
        return buildMCQ(
          'Multiply ' + a + '/13 by the reciprocal of -' + b + '/16.',
          '-' + (a * 16) + '/' + (13 * b), [(a * 16) + '/' + (13 * b), '-' + (a * b) + '/208', (a * b) + '/208'],
          '(' + a + '/13) × (-16/' + b + ') = -' + (a * 16) + '/' + (13 * b) + '.', ''
        );
      },
      hard: function () {
        const d = randInt(3, 7);
        // Midpoint of 1/d and 1/(d-1) = (2d - 1) / (2d(d-1))
        const num = 2 * d - 1;
        const den = 2 * d * (d - 1);
        const g = gcd(num, den);
        return buildMCQ(
          'Find the rational number lying exactly halfway between 1/' + d + ' and 1/' + (d - 1) + '.',
          (num / g) + '/' + (den / g), ['2/' + (2 * d - 1), '1/' + (d + 1), (num / g) + '/' + (den / g / 2)],
          'Midpoint = ½(1/' + d + ' + 1/' + (d - 1) + ') = ' + (num / g) + '/' + (den / g) + '.', ''
        );
      }
    },
    c8m_ch2: {
      easy: function () {
        const x = randInt(2, 12);
        const k = randInt(2, 7);
        const b = randInt(1, 9);
        const rhs = x + (k - 1) * x - b;
        return buildMCQ(
          'Solve: ' + k + 'x - ' + b + ' = x + ' + (rhs - x),
          x, [x + 1, Math.max(1, x - 1), b],
          (k - 1) + 'x = ' + (rhs - x + b) + ' -> x = ' + x + '.', ''
        );
      },
      medium: function () {
        const x = randInt(2, 10);
        const a = randInt(2, 5);
        const b = a + randInt(1, 4);
        // x/a - x/b = x(b-a)/(ab)
        const num = x * (b - a);
        const den = a * b;
        const g = gcd(num, den);
        return buildMCQ(
          'Solve for x: x/' + a + ' - x/' + b + ' = ' + (num / g) + '/' + (den / g),
          x, [x + 2, Math.max(1, x - 2), a + b],
          'x(' + (b - a) + '/' + (a * b) + ') = ' + (num / g) + '/' + (den / g) + ' -> x = ' + x + '.', ''
        );
      },
      hard: function () {
        const x = randInt(5, 16);
        // (x - a)/3 = (x - b)/5 -> 5x - 5a = 3x - 3b -> 2x = 5a - 3b -> choose a,b so 5a - 3b = 2x
        // Take b = x - 5, a = x - 3 -> (x-a)/3 = 1 and (x-b)/5 = 1! Even cleaner: factor k!
        const k = randInt(1, 4);
        const a = x - 3 * k;
        const b = x - 5 * k;
        return buildMCQ(
          'Solve: (x - (' + a + '))/3 = (x - (' + b + '))/5',
          x, [x + 3, x - 2, k * 8],
          '5(x - (' + a + ')) = 3(x - (' + b + ')) -> x = ' + x + '.', ''
        );
      }
    },
    c8m_ch3: {
      easy: function () {
        const n = randInt(5, 12);
        return buildMCQ(
          'What is the sum of all exterior angles of a convex ' + n + '-sided polygon?',
          '360°', [((n - 2) * 180) + '°', '180°', '540°'],
          'For ANY convex polygon regardless of sides, exterior angles always sum to 360°.', ''
        );
      },
      medium: function () {
        const n = pick([6, 8, 9, 10, 12, 15, 18, 20, 24]);
        const ext = 360 / n;
        return buildMCQ(
          'Each exterior angle of a regular polygon is ' + ext + '°. How many sides does it have?',
          n, [n + 2, n - 2, Math.round(180 / ext)],
          'Sides = 360° / ' + ext + '° = ' + n + '.', ''
        );
      },
      hard: function () {
        const n = pick([8, 9, 10, 12, 15, 18, 20, 24]);
        const interior = 180 - 360 / n;
        return buildMCQ(
          'Each interior angle of a regular polygon measures ' + interior + '°. Find the number of sides.',
          n, [n + 3, n - 2, Math.round(360 / interior)],
          'Exterior angle = 180° - ' + interior + '° = ' + (360 / n) + '°. Sides = 360°/' + (360 / n) + '° = ' + n + '.', ''
        );
      }
    },
    c8m_ch4: {
      easy: function () {
        const n = randInt(11, 32);
        return buildMCQ(
          'Find the square root of ' + (n * n) + '.',
          n, [n + 2, n - 1, n + 4],
          n + ' × ' + n + ' = ' + (n * n) + '.', ''
        );
      },
      medium: function () {
        const n = randInt(8, 35);
        return buildMCQ(
          'How many natural numbers lie strictly between ' + n + '² and ' + (n + 1) + '²?',
          2 * n, [2 * n + 1, n, n * n],
          'Between n² and (n+1)² lie 2n non-square natural numbers = 2 × ' + n + ' = ' + (2 * n) + '.', ''
        );
      },
      hard: function () {
        const m = randInt(3, 12);
        const s1 = 2 * m;
        const s2 = m * m - 1;
        const s3 = m * m + 1;
        return buildMCQ(
          'Find the other two members of the Pythagorean triplet whose smallest/base member is 2m = ' + s1 + '.',
          s2 + ' and ' + s3, [(s2 - 2) + ' and ' + (s3 + 2), (s1 + 2) + ' and ' + (s1 + 4), s1 + ' and ' + s3],
          '2m = ' + s1 + ' -> m = ' + m + '. m²-1 = ' + s2 + ', m²+1 = ' + s3 + '.', ''
        );
      }
    },
    c8m_ch5: {
      easy: function () {
        const bill = randInt(2, 9) * 500;
        const gst = pick([5, 12, 18]);
        const total = bill + (bill * gst) / 100;
        return buildMCQ(
          'An item marked ₹' + bill + ' has ' + gst + '% GST added. What is the final bill amount?',
          '₹' + total, ['₹' + (bill + gst), '₹' + (total + 50), '₹' + (bill - (bill * gst) / 100)],
          bill + ' + ' + gst + '% of ' + bill + ' = ₹' + total + '.', ''
        );
      },
      medium: function () {
        const p = randInt(1, 6) * 10000;
        const r = pick([10, 20]);
        const amount = p * (1 + r / 100) * (1 + r / 100);
        const ci = amount - p;
        return buildMCQ(
          'Find Compound Interest on ₹' + p.toLocaleString('en-IN') + ' for 2 years at ' + r + '% p.a. compounded annually.',
          '₹' + ci.toLocaleString('en-IN'), ['₹' + ((p * r * 2) / 100).toLocaleString('en-IN'), '₹' + (ci + 500).toLocaleString('en-IN'), '₹' + amount.toLocaleString('en-IN')],
          'A = ' + p + '(1 + ' + r + '/100)² = ' + amount + '. CI = ' + amount + ' - ' + p + ' = ₹' + ci + '.', ''
        );
      },
      hard: function () {
        const disc = pick([10, 20, 25]);
        const mp = randInt(8, 30) * 100;
        const sp = mp - (mp * disc) / 100;
        return buildMCQ(
          'After a ' + disc + '% discount, a jacket was bought for ₹' + sp + '. What was its original Marked Price?',
          '₹' + mp, ['₹' + (sp + (sp * disc) / 100), '₹' + (mp - 100), '₹' + (mp + 200)],
          (100 - disc) + '% of MP = ' + sp + ' -> MP = (' + sp + '×100)/' + (100 - disc) + ' = ₹' + mp + '.', ''
        );
      }
    },
    c8m_ch6: {
      easy: function () {
        const k = randInt(3, 15);
        return buildMCQ(
          'Factorise: x² - ' + (k * k),
          '(x + ' + k + ')(x - ' + k + ')', ['(x - ' + k + ')²', '(x + ' + k + ')²', '(x + ' + (k * k) + ')(x - 1)'],
          'a² - b² = (a + b)(a - b) -> (x + ' + k + ')(x - ' + k + ').', ''
        );
      },
      medium: function () {
        const k = randInt(2, 9);
        const a = 100 + k, b = 100 - k;
        return buildMCQ(
          'Evaluate ' + a + ' × ' + b + ' using (x+y)(x-y).',
          10000 - k * k, [10000 + k * k, 10000 - k, 10000 - 2 * k],
          '(100 + ' + k + ')(100 - ' + k + ') = 10000 - ' + (k * k) + ' = ' + (10000 - k * k) + '.', ''
        );
      },
      hard: function () {
        const k = randInt(3, 12);
        return buildMCQ(
          'If x + 1/x = ' + k + ', find the value of x² + 1/x².',
          k * k - 2, [k * k, k * k + 2, k * k - 4],
          '(x + 1/x)² = x² + 1/x² + 2 -> ' + (k * k) + ' - 2 = ' + (k * k - 2) + '.', ''
        );
      }
    },
    c8m_ch7: {
      easy: function () {
        const d1 = randInt(6, 20);
        const d2 = randInt(5, 16);
        return buildMCQ(
          'Find the area of a rhombus whose diagonals are ' + d1 + ' cm and ' + d2 + ' cm.',
          0.5 * d1 * d2, [d1 * d2, d1 + d2, 2 * d1 * d2],
          'Area = ½ × d1 × d2 = ½ × ' + d1 + ' × ' + d2 + ' = ' + (0.5 * d1 * d2) + ' cm².', 'cm²'
        );
      },
      medium: function () {
        const a = randInt(4, 15);
        return buildMCQ(
          'Find the total surface area of a cube of edge ' + a + ' cm.',
          6 * a * a, [4 * a * a, a * a * a, 12 * a],
          'TSA = 6a² = 6 × ' + (a * a) + ' = ' + (6 * a * a) + ' cm².', 'cm²'
        );
      },
      hard: function () {
        const s = randInt(4, 8);
        const n1 = randInt(3, 6), n2 = randInt(3, 5), n3 = randInt(2, 4);
        const L = n1 * s, B = n2 * s, H = n3 * s;
        return buildMCQ(
          'How many small cubes of side ' + s + ' cm fit inside a cuboid of dimensions ' + L + ' cm × ' + B + ' cm × ' + H + ' cm?',
          n1 * n2 * n3, [n1 + n2 + n3, n1 * n2 * n3 * 2, Math.round((n1 * n2 * n3) / 2)],
          '(' + L + '/' + s + ') × (' + B + '/' + s + ') × (' + H + '/' + s + ') = ' + n1 + '×' + n2 + '×' + n3 + ' = ' + (n1 * n2 * n3) + '.', ''
        );
      }
    },
    c8m_ch8: {
      easy: function () {
        const a = randInt(2, 7);
        const p = randInt(2, 3);
        const denom = Math.pow(a, p);
        return buildMCQ(
          'Find the value of ' + a + '^(-' + p + ').',
          '1/' + denom, [-denom, '-' + a * p, String(denom)],
          a + '^(-' + p + ') = 1/' + a + '^' + p + ' = 1/' + denom + '.', ''
        );
      },
      medium: function () {
        const w1 = randInt(8, 24);
        const h2 = randInt(10, 30);
        const k = randInt(2, 5);
        const h1 = h2 * k / 2;
        if (!Number.isInteger(h1) || h1 === h2) return null;
        const w2 = (w1 * h1) / h2;
        if (!Number.isInteger(w2)) return null;
        return buildMCQ(
          w1 + ' workers build a wall in ' + h1 + ' hours. How many workers are needed to finish it in ' + h2 + ' hours?',
          w2, [w1 + 4, w2 * 2, Math.max(1, w2 - 3)],
          'Inverse proportion: ' + w1 + ' × ' + h1 + ' = w × ' + h2 + ' -> w = ' + w2 + '.', ''
        );
      },
      hard: function () {
        const a = randInt(2, 5);
        const b = randInt(2, 5);
        const c = randInt(2, 5);
        const ans = a * a + b * b + c * c;
        return buildMCQ(
          'Evaluate: (1/' + a + ')^(-2) + (1/' + b + ')^(-2) + (1/' + c + ')^(-2)',
          ans, [a + b + c, ans + 4, a * a + b * b],
          a + '² + ' + b + '² + ' + c + '² = ' + ans + '.', ''
        );
      }
    },

    // ---------------- CLASS 9 ----------------
    c9m_ch1: {
      easy: function () {
        const a = randInt(2, 9);
        const b = randInt(2, 7);
        if (a * a === b) return null;
        return buildMCQ(
          'Simplify: (' + a + ' + √' + b + ')(' + a + ' - √' + b + ')',
          a * a - b, [a * a + b, a - b, 2 * a],
          'a² - (√b)² = ' + (a * a) + ' - ' + b + ' = ' + (a * a - b) + '.', ''
        );
      },
      medium: function () {
        const a = randInt(2, 9);
        return buildMCQ(
          'Rationalise the denominator of 1 / (√' + (a + 1) + ' - √' + a + ').',
          '√' + (a + 1) + ' + √' + a, ['√' + (a + 1) + ' - √' + a, '(√' + (a + 1) + ' + √' + a + ')/2', '1'],
          'Multiply numerator & denominator by (√' + (a + 1) + ' + √' + a + '); denominator becomes 1.', ''
        );
      },
      hard: function () {
        const a = randInt(2, 6);
        const b = a * a - 1; // guarantees (a + √b)(a - √b) = 1!
        return buildMCQ(
          'If x = ' + a + ' + √' + b + ', find the value of x + 1/x.',
          2 * a, ['2√' + b, a, a * a],
          '1/x = ' + a + ' - √' + b + ' (since ' + (a * a) + ' - ' + b + ' = 1). So x + 1/x = 2 × ' + a + ' = ' + (2 * a) + '.', ''
        );
      }
    },
    c9m_ch2: {
      easy: function () {
        const a = randInt(2, 9);
        const b = randInt(3, 15);
        return buildMCQ(
          'Find the zero of the linear polynomial p(x) = ' + a + 'x + ' + b + '.',
          '-' + b + '/' + a, [b + '/' + a, '-' + a + '/' + b, String(-b)],
          a + 'x + ' + b + ' = 0 -> x = -' + b + '/' + a + '.', ''
        );
      },
      medium: function () {
        const a = randInt(2, 7);
        const b = randInt(1, 6);
        const k = -(a + b - 2);
        return buildMCQ(
          'If (x - 1) is a factor of ' + a + 'x³ + ' + b + 'x² - 2x + k, find k.',
          k, [-k, k + 4, a + b],
          'By Factor Theorem p(1) = 0 -> ' + a + ' + ' + b + ' - 2 + k = 0 -> k = ' + k + '.', ''
        );
      },
      hard: function () {
        const y = randInt(3, 9);
        const z = randInt(2, 8);
        const x = -(y + z);
        const val = 3 * x * y * z;
        return buildMCQ(
          'Without calculating cubes directly, evaluate (' + x + ')³ + (' + y + ')³ + (' + z + ')³.',
          val, [-val, 0, Math.round(val / 3)],
          'Since ' + x + ' + ' + y + ' + ' + z + ' = 0, sum of cubes = 3xyz = 3(' + x + ')(' + y + ')(' + z + ') = ' + val + '.', ''
        );
      }
    },
    c9m_ch3: {
      easy: function () {
        const x = randInt(1, 9), y = randInt(1, 9);
        const q = pick([
          { px: x, py: y, ans: 'Quadrant I' },
          { px: -x, py: y, ans: 'Quadrant II' },
          { px: -x, py: -y, ans: 'Quadrant III' },
          { px: x, py: -y, ans: 'Quadrant IV' }
        ]);
        return buildMCQ(
          'In which quadrant does the point (' + q.px + ', ' + q.py + ') lie?',
          q.ans, ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'],
          'Check signs of (x, y): (+,+) Q1, (-,+) Q2, (-,-) Q3, (+,-) Q4.', ''
        );
      },
      medium: function () {
        const x = randInt(2, 12);
        const y = randInt(3, 15);
        if (x === y) return null;
        return buildMCQ(
          'What is the perpendicular distance of point P(' + x + ', -' + y + ') from the x-axis?',
          y, [x, -y, x + y],
          'Distance from x-axis equals |y-coordinate| = ' + y + ' units.', 'units'
        );
      },
      hard: function () {
        const w = randInt(3, 9);
        const h = randInt(2, 8);
        return buildMCQ(
          'Points O(0, 0), A(' + w + ', 0), B(' + w + ', ' + h + '), C(0, ' + h + ') are joined in order. Find the area of the figure formed.',
          w * h, [2 * (w + h), 0.5 * w * h, w * h + 4],
          'Rectangle of width ' + w + ' and height ' + h + ' has area ' + (w * h) + ' sq units.', 'sq units'
        );
      }
    },
    c9m_ch4: {
      easy: function () {
        const x = randInt(1, 6), y = randInt(1, 6);
        const a = randInt(2, 5), b = randInt(2, 5);
        const c = a * x + b * y;
        return buildMCQ(
          'Which point is a solution of ' + a + 'x + ' + b + 'y = ' + c + '?',
          '(' + x + ', ' + y + ')', ['(' + (x + 1) + ', ' + y + ')', '(' + x + ', ' + (y + 2) + ')', '(0, ' + c + ')'],
          a + '(' + x + ') + ' + b + '(' + y + ') = ' + c + '.', ''
        );
      },
      medium: function () {
        const a = randInt(2, 6);
        const b = randInt(2, 6);
        const yInt = randInt(2, 8);
        const c = b * yInt;
        return buildMCQ(
          'At what point does the line ' + a + 'x + ' + b + 'y = ' + c + ' intersect the y-axis?',
          '(0, ' + yInt + ')', ['(' + yInt + ', 0)', '(0, ' + c + ')', '(1, ' + yInt + ')'],
          'On y-axis x = 0 -> ' + b + 'y = ' + c + ' -> y = ' + yInt + '.', ''
        );
      },
      hard: function () {
        const x = randInt(2, 6), y = randInt(2, 6);
        const a = randInt(2, 5);
        const c = 3 * y - a * x;
        return buildMCQ(
          'If (' + x + ', ' + y + ') lies on the graph of 3y = ax + (' + c + '), find a.',
          a, [a + 2, Math.max(1, a - 1), y],
          '3(' + y + ') = a(' + x + ') + (' + c + ') -> ' + (3 * y - c) + ' = ' + x + 'a -> a = ' + a + '.', ''
        );
      }
    },
    c9m_ch5: {
      easy: function () {
        const defs = [
          { term: 'A Point', def: 'That which has no part' },
          { term: 'A Line', def: 'Breadthless length' },
          { term: 'Surface edges', def: 'Lines (Curves)' },
          { term: 'Euclid’s Axiom 5', def: 'The whole is greater than the part' }
        ];
        const d = pick(defs);
        const all = ['That which has no part', 'Breadthless length', 'Lines (Curves)', 'The whole is greater than the part'];
        return buildMCQ(
          'According to Euclid’s definitions and axioms, "' + d.term + '" refers to:',
          d.def, all.filter(function (a) { return a !== d.def; }),
          d.term + ': ' + d.def + '.', ''
        );
      },
      medium: function () {
        const len = randInt(4, 18) * 2;
        return buildMCQ(
          'If point C lies between A and B such that AC = BC and AB = ' + len + ' cm, find AC.',
          len / 2, [len, len * 2, len / 2 + 2],
          'AC + BC = AB and AC = BC => AC = ½ AB = ' + (len / 2) + ' cm.', 'cm'
        );
      },
      hard: function () {
        const a1 = randInt(55, 85);
        const a2 = randInt(50, 88);
        return buildMCQ(
          'Two lines are cut by a transversal such that interior angles on the left side are ' + a1 + '° and ' + a2 + '°. By Euclid’s 5th Postulate, where do they meet?',
          'On the left side (sum ' + (a1 + a2) + '° < 180°)',
          ['On the right side', 'They stay parallel forever', 'At 90° on right side'],
          'Since ' + a1 + '° + ' + a2 + '° = ' + (a1 + a2) + '° < 180°, the lines intersect on that same (left) side.', ''
        );
      }
    },
    c9m_ch6: {
      easy: function () {
        const a = randInt(35, 145);
        return buildMCQ(
          'Two angles form a linear pair. If one angle is ' + a + '°, find the other.',
          (180 - a) + '°', [(90 - a) + '°', a + '°', (180 - a + 15) + '°'],
          '180° - ' + a + '° = ' + (180 - a) + '°.', ''
        );
      },
      medium: function () {
        const d = randInt(10, 40) * 2;
        const x = (90 - d) / 2;
        return buildMCQ(
          'An angle is ' + d + '° less than its complement. Find the measure of the angle.',
          x + '°', [(90 - x) + '°', (x + 10) + '°', (x - 5) + '°'],
          'x = (90 - x) - ' + d + ' -> 2x = ' + (90 - d) + ' -> x = ' + x + '°.', ''
        );
      },
      hard: function () {
        const k = pick([10, 12, 15, 20]);
        const ext = 4 * k; // ratios 2:3:4 -> total 9 parts -> 9k = 180 -> k=20 fixed; wait use 1:2:k!
        const a = randInt(25, 55), b = randInt(40, 75);
        const c = 180 - a - b;
        return buildMCQ(
          'In △PQR, ∠P = ' + a + '° and ∠Q = ' + b + '°. What is the exterior angle at vertex R?',
          (a + b) + '°', [c + '°', (180 - a) + '°', (180 - b) + '°'],
          'Exterior angle at R = ∠P + ∠Q = ' + a + '° + ' + b + '° = ' + (a + b) + '°.', ''
        );
      }
    },
    c9m_ch7: {
      easy: function () {
        const ang = pick([40, 50, 60, 70, 80]);
        return buildMCQ(
          'In an equilateral triangle, each interior angle measures 60°. In △PQR with PQ = PR and ∠P = ' + ang + '°, what is ∠Q?',
          ((180 - ang) / 2) + '°', [ang + '°', (90 - ang / 2) + '°', ((180 - ang) / 2 + 10) + '°'],
          'Angles opposite equal sides are equal: ∠Q = (180° - ' + ang + '°)/2 = ' + ((180 - ang) / 2) + '°.', ''
        );
      },
      medium: function () {
        const b = randInt(35, 75);
        const a = 180 - 2 * b;
        return buildMCQ(
          'In an isosceles triangle ABC with AB = AC, if ∠B = ' + b + '°, find ∠A.',
          a + '°', [b + '°', (180 - b) + '°', (90 - b) + '°'],
          '∠C = ∠B = ' + b + '°. ∠A = 180° - 2(' + b + '°) = ' + a + '°.', ''
        );
      },
      hard: function () {
        const p = randInt(40, 70);
        const q = randInt(72, 95);
        const r = 180 - p - q;
        return buildMCQ(
          'In △PQR, ∠P = ' + p + '° and ∠R = ' + r + '°. Which side is the LONGEST side?',
          'PR (opposite largest angle ∠Q = ' + q + '°)',
          ['PQ', 'QR', 'All sides are equal'],
          '∠Q = 180° - (' + p + '° + ' + r + '°) = ' + q + '° is the largest angle, so opposite side PR is longest.', ''
        );
      }
    },
    c9m_ch8: {
      easy: function () {
        const a = randInt(55, 125);
        return buildMCQ(
          'In parallelogram ABCD, if ∠A = ' + a + '°, find its adjacent angle ∠B.',
          (180 - a) + '°', [a + '°', (90 - a) + '°', (360 - a) + '°'],
          'Adjacent angles of a parallelogram are supplementary: 180° - ' + a + '° = ' + (180 - a) + '°.', ''
        );
      },
      medium: function () {
        const bc = randInt(4, 18) * 2;
        return buildMCQ(
          'In △ABC, D and E are mid-points of AB and AC. If BC = ' + bc + ' cm, find length of DE.',
          bc / 2, [bc, bc * 2, bc / 2 + 2],
          'By Mid-Point Theorem, DE = ½ BC = ' + (bc / 2) + ' cm.', 'cm'
        );
      },
      hard: function () {
        const x = randInt(2, 9);
        const a = randInt(2, 4);
        const c = a * x + randInt(1, 5);
        const rhs = (a + 1) * x + (c - x);
        return buildMCQ(
          'In a rectangle RENT, diagonals meet at O. If OR = ' + a + 'x + ' + (c - a * x) + ' and OT = ' + (a + 1) + 'x + ' + (c - (a + 1) * x) + ', find x.',
          x, [x + 2, Math.max(1, x - 1), c],
          'Rectangle diagonals are equal and bisect each other -> OR = OT -> x = ' + x + '.', ''
        );
      }
    },
    c9m_ch9: {
      easy: function () {
        const cen = randInt(25, 80) * 2;
        return buildMCQ(
          'An arc subtends ' + cen + '° at the centre O of a circle. What angle does it subtend at a point P on the major arc?',
          (cen / 2) + '°', [cen + '°', (cen * 2) + '°', (180 - cen / 2) + '°'],
          'Inscribed angle = ½ × Central angle = ' + (cen / 2) + '°.', ''
        );
      },
      medium: function () {
        const trip = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
        const k = randInt(1, 3);
        const halfC = trip[1] * k, d = trip[0] * k, r = trip[2] * k;
        return buildMCQ(
          'A chord of length ' + (2 * halfC) + ' cm is at a distance of ' + d + ' cm from the centre. Find the radius of the circle.',
          r, [halfC, d + halfC, r + 2],
          'Half-chord = ' + halfC + ' cm. r = √(' + halfC + '² + ' + d + '²) = ' + r + ' cm.', 'cm'
        );
      },
      hard: function () {
        const b = randInt(35, 65);
        const c = randInt(30, 55);
        const ans = 180 - (b + c);
        return buildMCQ(
          'ABCD is a cyclic quadrilateral. If ∠DBC = ' + b + '° and ∠BAC = ' + c + '°, find ∠BCD.',
          ans + '°', [(b + c) + '°', (180 - b) + '°', (ans + 15) + '°'],
          '∠BDC = ∠BAC = ' + c + '° (same segment). In △BCD, ∠BCD = 180° - (' + b + '° + ' + c + '°) = ' + ans + '°.', ''
        );
      }
    },
    c9m_ch10: {
      easy: function () {
        const a = randInt(5, 12), b = randInt(6, 14), c = a + b - 2;
        if ((a + b + c) % 2 !== 0) return null;
        const s = (a + b + c) / 2;
        return buildMCQ(
          'Find the semi-perimeter s of a triangle with sides ' + a + ' cm, ' + b + ' cm, and ' + c + ' cm.',
          s, [a + b + c, s + 2, s - 2],
          's = (' + a + ' + ' + b + ' + ' + c + ')/2 = ' + s + ' cm.', 'cm'
        );
      },
      medium: function () {
        const k = randInt(1, 5);
        const a = 13 * k, b = 14 * k, c = 15 * k;
        const area = 84 * k * k;
        return buildMCQ(
          'Using Heron’s formula, find the area of a triangle with sides ' + a + ' cm, ' + b + ' cm, ' + c + ' cm.',
          area, [42 * k * k, area + 12, a * b],
          's = ' + (21 * k) + '. Area = √(s(s-a)(s-b)(s-c)) = 84 × ' + (k * k) + ' = ' + area + ' cm².', 'cm²'
        );
      },
      hard: function () {
        const a = randInt(2, 12) * 2;
        const perim = 3 * a;
        const coef = (a * a) / 4;
        return buildMCQ(
          'The perimeter of an equilateral triangle is ' + perim + ' cm. Find its area.',
          coef + '√3 cm²', [(coef * 2) + '√3 cm²', (a * a) + '√3 cm²', (coef / 2) + '√3 cm²'],
          'Side = ' + perim + '/3 = ' + a + ' cm. Area = (√3/4) × ' + a + '² = ' + coef + '√3 cm².', ''
        );
      }
    },
    c9m_ch11: {
      easy: function () {
        const trip = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
        const k = randInt(1, 3);
        const r = trip[0] * k, h = trip[1] * k, l = trip[2] * k;
        return buildMCQ(
          'A cone has base radius ' + r + ' cm and vertical height ' + h + ' cm. Find its slant height l.',
          l, [r + h, l + 2, Math.max(2, l - 2)],
          'l = √(' + r + '² + ' + h + '²) = ' + l + ' cm.', 'cm'
        );
      },
      medium: function () {
        const r = randInt(1, 4) * 7;
        const tsa = 3 * 22 * (r / 7) * r;
        return buildMCQ(
          'Find the Total Surface Area of a solid hemisphere of radius ' + r + ' cm (use π = 22/7).',
          tsa, [Math.round((2 / 3) * tsa), tsa + 154, Math.round((4 / 3) * tsa)],
          'TSA of hemisphere = 3πr² = 3 × (22/7) × ' + r + ' × ' + r + ' = ' + tsa + ' cm².', 'cm²'
        );
      },
      hard: function () {
        const k = randInt(1, 3);
        const r = 7 * k;
        const l = 25 * k;
        const h = 24 * k;
        const exactVol = 1232 * k * k * k;
        return buildMCQ(
          'Find the volume of a right circular cone of radius ' + r + ' cm and slant height ' + l + ' cm (π = 22/7).',
          exactVol, [exactVol * 3, Math.round(exactVol / 2), exactVol + 308],
          'h = √(' + l + '² - ' + r + '²) = ' + h + ' cm. V = (1/3)πr²h = ' + exactVol + ' cm³.', 'cm³'
        );
      }
    },
    c9m_ch12: {
      easy: function () {
        const low = randInt(1, 8) * 10;
        const w = pick([10, 20]);
        return buildMCQ(
          'Find the class mark of the class interval ' + low + '–' + (low + w) + '.',
          low + w / 2, [low, low + w, w],
          'Class mark = (' + low + ' + ' + (low + w) + ')/2 = ' + (low + w / 2) + '.', ''
        );
      },
      medium: function () {
        const mark = randInt(2, 9) * 10 + 5;
        const size = 10;
        return buildMCQ(
          'The class mark of an interval is ' + mark + ' and class size is 10. Identify the class interval.',
          (mark - 5) + '–' + (mark + 5), [(mark - 10) + '–' + mark, mark + '–' + (mark + 10), (mark - 5) + '–' + (mark + 10)],
          'Limits = ' + mark + ' ± 10/2 = ' + (mark - 5) + '–' + (mark + 5) + '.', ''
        );
      },
      hard: function () {
        const minW = 10;
        const w = pick([20, 30, 40]);
        const h = randInt(3, 12);
        const freq = h * (w / minW);
        return buildMCQ(
          'In a histogram with minimum class width ' + minW + ', an interval of width ' + w + ' has frequency ' + freq + '. What is its adjusted bar height?',
          h, [freq, h * 2, freq - minW],
          'Adjusted height = (Frequency / Class Width) × Min Width = (' + freq + '/' + w + ') × ' + minW + ' = ' + h + '.', ''
        );
      }
    },

    // ---------------- CLASS 10 ----------------
    c10m_ch1: {
      easy: function () {
        const h = randInt(4, 18);
        const a = h * randInt(2, 5);
        const b = h * randInt(6, 11);
        const l = lcm(a, b);
        const g = gcd(a, b);
        return buildMCQ(
          'Given HCF(' + a + ', ' + b + ') = ' + g + ', find LCM(' + a + ', ' + b + ').',
          l, [l * 2, Math.round(l / 2), a + b],
          'LCM = (' + a + ' × ' + b + ') / ' + g + ' = ' + l + '.', ''
        );
      },
      medium: function () {
        const a = randInt(2, 5), b = randInt(2, 5), c = randInt(1, 3), d = randInt(1, 3);
        const xPow = Math.min(a, c), yPow = Math.min(b, d);
        return buildMCQ(
          'Two positive integers are p = x^' + a + ' y^' + b + ' and q = x^' + c + ' y^' + d + ' (x, y primes). Find HCF(p, q).',
          'x^' + xPow + ' y^' + yPow,
          ['x^' + Math.max(a, c) + ' y^' + Math.max(b, d), 'xy', 'x^' + (a + c) + ' y^' + (b + d)],
          'HCF takes the smallest exponents of common prime factors: x^' + xPow + ' y^' + yPow + '.', ''
        );
      },
      hard: function () {
        const d = pick([13, 17, 19, 23]);
        const r1 = randInt(2, 7), r2 = randInt(3, 8);
        const n1 = d * randInt(4, 7) + r1;
        const n2 = d * randInt(8, 12) + r2;
        const ans = gcd(n1 - r1, n2 - r2);
        return buildMCQ(
          'Find the largest number that divides ' + n1 + ' and ' + n2 + ' leaving remainders ' + r1 + ' and ' + r2 + ' respectively.',
          ans, [ans * 2, gcd(n1, n2) + 1, ans - 2],
          'Required number = HCF(' + n1 + '-' + r1 + ', ' + n2 + '-' + r2 + ') = HCF(' + (n1 - r1) + ', ' + (n2 - r2) + ') = ' + ans + '.', ''
        );
      }
    },
    c10m_ch2: {
      easy: function () {
        const a = randInt(2, 6), b = pick([-9, -7, -5, -3, -1, 1, 3, 5, 7, 9]), c = randInt(1, 10);
        const num = -b;
        const g = gcd(num, a);
        const ans = (num / g) + '/' + (a / g);
        return buildMCQ(
          'Find the sum of zeroes (α + β) of ' + a + 'x² ' + (b > 0 ? '+ ' + b : '- ' + Math.abs(b)) + 'x + ' + c + '.',
          ans, [(b / g) + '/' + (a / g), c + '/' + a, '-' + c + '/' + a],
          'α + β = -b/a = ' + (-b) + '/' + a + ' = ' + ans + '.', ''
        );
      },
      medium: function () {
        const k = randInt(2, 7);
        const m = randInt(3, 9);
        return buildMCQ(
          'If one zero of ' + k + 'x² + ' + m + 'x + p is the reciprocal of the other, find p.',
          k, [-k, m, 1],
          'Product α × (1/α) = 1 = c/a = p/' + k + ' -> p = ' + k + '.', ''
        );
      },
      hard: function () {
        const r1 = randInt(1, 6), r2 = randInt(2, 7);
        const sum = r1 + r2, prod = r1 * r2;
        const ans = r1 * r1 + r2 * r2;
        return buildMCQ(
          'If α and β are zeroes of x² - ' + sum + 'x + ' + prod + ', find the value of α² + β².',
          ans, [sum * sum, sum * sum + 2 * prod, ans - 2],
          'α² + β² = (α + β)² - 2αβ = ' + sum + '² - 2(' + prod + ') = ' + ans + '.', ''
        );
      }
    },
    c10m_ch3: {
      easy: function () {
        const x = randInt(5, 16), y = randInt(1, x - 2);
        return buildMCQ(
          'Solve: x + y = ' + (x + y) + ' and x - y = ' + (x - y),
          'x = ' + x + ', y = ' + y,
          ['x = ' + y + ', y = ' + x, 'x = ' + (x + 1) + ', y = ' + (y - 1), 'x = ' + (x + y) + ', y = 0'],
          'Adding: 2x = ' + (2 * x) + ' -> x = ' + x + '; y = ' + y + '.', ''
        );
      },
      medium: function () {
        const a1 = randInt(2, 6), b1 = randInt(2, 5), m = randInt(2, 4);
        const p = b1 * m;
        return buildMCQ(
          'For what value of p does ' + a1 + 'x + ' + b1 + 'y + 7 = 0 and ' + (a1 * m) + 'x + py + 15 = 0 have NO unique solution (parallel)?',
          p, [p + 2, p - 1, a1 * m],
          'Parallel condition a1/a2 = b1/b2 -> ' + a1 + '/' + (a1 * m) + ' = ' + b1 + '/p -> p = ' + p + '.', ''
        );
      },
      hard: function () {
        const x = randInt(2, 7), y = randInt(1, 6);
        const a = randInt(11, 45), b = randInt(51, 95);
        const p = a * x + b * y;
        const q = b * x + a * y;
        return buildMCQ(
          'If ' + a + 'x + ' + b + 'y = ' + p + ' and ' + b + 'x + ' + a + 'y = ' + q + ', find the value of x + y.',
          x + y, [x + y + 2, Math.abs(x - y) + 1, x * y],
          'Add both equations: (' + (a + b) + ')(x + y) = ' + (p + q) + ' -> x + y = ' + (x + y) + '.', ''
        );
      }
    },
    c10m_ch4: {
      easy: function () {
        const r1 = randInt(2, 9), r2 = randInt(2, 9);
        if (r1 === r2) return null;
        return buildMCQ(
          'Find the roots of x² - ' + (r1 + r2) + 'x + ' + (r1 * r2) + ' = 0.',
          r1 + ' and ' + r2, ['-' + r1 + ' and -' + r2, r1 + ' and -' + r2, '1 and ' + (r1 * r2)],
          '(x - ' + r1 + ')(x - ' + r2 + ') = 0 -> x = ' + r1 + ', ' + r2 + '.', ''
        );
      },
      medium: function () {
        const a = randInt(2, 6), c = randInt(2, 8);
        const prod = 4 * a * c;
        const sq = Math.sqrt(prod);
        if (!Number.isInteger(sq)) {
          return buildMCQ(
            'If ' + a + 'x² + kx + ' + c + ' = 0 has two equal real roots, find k².',
            prod, [a * c, 2 * a * c, prod + 4],
            'Equal roots => D = k² - 4ac = 0 -> k² = 4(' + a + ')(' + c + ') = ' + prod + '.', ''
          );
        }
        return buildMCQ(
          'Find positive k for which ' + a + 'x² + kx + ' + c + ' = 0 has two equal real roots.',
          sq, [sq * 2, prod, Math.max(1, sq - 2)],
          'D = k² - 4(' + a + ')(' + c + ') = 0 -> k² = ' + prod + ' -> k = ' + sq + '.', ''
        );
      },
      hard: function () {
        const speed = pick([20, 25, 30, 40, 45]);
        const delta = 5;
        const dist = speed * (speed + delta) / delta; // guarantees time difference = 1 hr!
        return buildMCQ(
          'A train travels ' + dist + ' km at uniform speed. If the speed were ' + delta + ' km/h faster, it would take 1 hour less. Find original speed.',
          speed, [speed + delta, speed - 5, speed + 10],
          dist + '/v - ' + dist + '/(v+' + delta + ') = 1 -> v = ' + speed + ' km/h.', 'km/h'
        );
      }
    },
    c10m_ch5: {
      easy: function () {
        const a = randInt(2, 12), d = randInt(3, 8), n = randInt(8, 16);
        const an = a + (n - 1) * d;
        return buildMCQ(
          'Find the ' + n + 'th term of the AP: ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', ...',
          an, [an + d, an - d, a + n * d],
          'a_' + n + ' = ' + a + ' + (' + (n - 1) + ')×' + d + ' = ' + an + '.', ''
        );
      },
      medium: function () {
        const a = randInt(4, 15), d = randInt(3, 7), n = randInt(12, 26);
        const target = a + (n - 1) * d;
        return buildMCQ(
          'Which term of the AP ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', ... is ' + target + '?',
          n + 'th term', [(n - 1) + 'th term', (n + 1) + 'th term', (n + 2) + 'th term'],
          target + ' = ' + a + ' + (n - 1)' + d + ' -> n - 1 = ' + (n - 1) + ' -> n = ' + n + '.', ''
        );
      },
      hard: function () {
        const n = randInt(6, 15);
        const p = randInt(3, 8);
        // S_n = p*n + n^2 -> a_n = S_n - S_(n-1) = p + 2n - 1
        const an = p + 2 * n - 1;
        return buildMCQ(
          'The sum of first n terms of an AP is S_n = ' + p + 'n + n². Find its ' + n + 'th term (a_' + n + ').',
          an, [p * n + n * n, an - 2, an + 2],
          'a_' + n + ' = S_' + n + ' - S_' + (n - 1) + ' = ' + an + '.', ''
        );
      }
    },
    c10m_ch6: {
      easy: function () {
        const ad = randInt(2, 6), db = randInt(3, 9), ae = randInt(2, 7);
        const ec = Number(((db * ae) / ad).toFixed(2));
        if (!Number.isInteger(ec)) return null;
        return buildMCQ(
          'In △ABC, DE ∥ BC with AD = ' + ad + ' cm, DB = ' + db + ' cm, and AE = ' + ae + ' cm. Find EC.',
          ec, [ec + 2, Math.max(1, ec - 1), ad + db],
          'By Thales BPT: AD/DB = AE/EC -> ' + ad + '/' + db + ' = ' + ae + '/EC -> EC = ' + ec + ' cm.', 'cm'
        );
      },
      medium: function () {
        const k = randInt(2, 5);
        const p1 = randInt(12, 24);
        return buildMCQ(
          'If △ABC ~ △PQR such that AB/PQ = 1/' + k + ' and perimeter of △ABC is ' + p1 + ' cm, find perimeter of △PQR.',
          p1 * k, [Math.round(p1 / k), p1 * k * k, p1 + k],
          'Perimeter ratio equals corresponding side ratio: ' + p1 + ' × ' + k + ' = ' + (p1 * k) + ' cm.', 'cm'
        );
      },
      hard: function () {
        const cd = randInt(4, 14);
        const k = randInt(2, 5);
        return buildMCQ(
          'Diagonals of trapezium ABCD (AB ∥ DC) intersect at O. If AB = ' + k + '×CD, what is the ratio AO : OC?',
          k + ' : 1', ['1 : ' + k, (k * k) + ' : 1', '1 : ' + (k * k)],
          '△AOB ~ △COD (AA similarity), so AO/OC = AB/CD = ' + k + ' : 1.', ''
        );
      }
    },
    c10m_ch7: {
      easy: function () {
        const trip = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]]);
        const x = trip[0], y = trip[1], d = trip[2];
        return buildMCQ(
          'Find the distance of point P(' + x + ', ' + y + ') from the origin (0, 0).',
          d, [x + y, d + 2, Math.abs(x - y)],
          '√(' + x + '² + ' + y + '²) = √(' + (d * d) + ') = ' + d + ' units.', 'units'
        );
      },
      medium: function () {
        const x1 = randInt(-6, 6), y1 = randInt(-6, 6);
        const x2 = x1 + randInt(2, 6) * 2, y2 = y1 + randInt(1, 5) * 2;
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        return buildMCQ(
          'Find the midpoint of the line segment joining (' + x1 + ', ' + y1 + ') and (' + x2 + ', ' + y2 + ').',
          '(' + mx + ', ' + my + ')', ['(' + (mx + 1) + ', ' + my + ')', '(' + my + ', ' + mx + ')', '(' + (x1 + x2) + ', ' + (y1 + y2) + ')'],
          '((' + x1 + '+' + x2 + ')/2, (' + y1 + '+' + y2 + ')/2) = (' + mx + ', ' + my + ').', ''
        );
      },
      hard: function () {
        const m1 = randInt(1, 3), m2 = randInt(2, 4);
        const sumM = m1 + m2;
        const x1 = randInt(-4, 4), y1 = randInt(-4, 4);
        const px = randInt(1, 6), py = randInt(1, 6);
        // choose x2 so m1*x2 + m2*x1 = sumM * px -> pick x2 = x1 + k*sumM -> px = x1 + m1*k!
        const kx = randInt(1, 3), ky = randInt(1, 3);
        const x2 = x1 + kx * sumM, y2 = y1 + ky * sumM;
        const ansX = x1 + m1 * kx, ansY = y1 + m1 * ky;
        return buildMCQ(
          'Find the coordinates of the point dividing the join of (' + x1 + ', ' + y1 + ') and (' + x2 + ', ' + y2 + ') internally in ratio ' + m1 + ' : ' + m2 + '.',
          '(' + ansX + ', ' + ansY + ')',
          ['(' + (ansX + 1) + ', ' + ansY + ')', '(' + ansY + ', ' + ansX + ')', '(' + ((x1 + x2) / 2) + ', ' + ((y1 + y2) / 2) + ')'],
          'Section formula: x = (' + m1 + '×' + x2 + ' + ' + m2 + '×' + x1 + ')/' + sumM + ' = ' + ansX + ', y = ' + ansY + '.', ''
        );
      }
    },
    c10m_ch8: {
      easy: function () {
        const trip = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
        const p = trip[0], b = trip[1], h = trip[2];
        return buildMCQ(
          'If sin θ = ' + p + '/' + h + ' for an acute angle θ, what is cos θ?',
          b + '/' + h, [p + '/' + b, h + '/' + b, b + '/' + p],
          'B = √(' + h + '² - ' + p + '²) = ' + b + '. So cos θ = B/H = ' + b + '/' + h + '.', ''
        );
      },
      medium: function () {
        const k = randInt(3, 18);
        return buildMCQ(
          'Evaluate: ' + k + ' sec² A - ' + k + ' tan² A',
          k, [1, 0, k * k],
          k + '(sec² A - tan² A) = ' + k + ' × 1 = ' + k + '.', ''
        );
      },
      hard: function () {
        const k = randInt(2, 7);
        const ans = k * 1 + 0.75 - 0.75; // wait keep clean exact!
        // Evaluate k tan^2 45 + m cos^2 30 - m sin^2 60 = k!
        const m = randInt(2, 9);
        return buildMCQ(
          'Evaluate: ' + k + ' tan² 45° + ' + m + ' cos² 30° - ' + m + ' sin² 60°',
          k, [k + m, 0, k * 2],
          'Since cos 30° = sin 60° = √3/2, the last two terms cancel out, leaving ' + k + ' × 1² = ' + k + '.', ''
        );
      }
    },
    c10m_ch9: {
      easy: function () {
        const h = randInt(8, 45);
        return buildMCQ(
          'A vertical pole of height ' + h + ' m casts a shadow of length ' + h + ' m on level ground. What is the Sun’s angle of elevation?',
          '45°', ['30°', '60°', '90°'],
          'tan θ = ' + h + '/' + h + ' = 1 -> θ = 45°.', ''
        );
      },
      medium: function () {
        const h = randInt(10, 45) * 2;
        const strLen = h * 2; // sin 30 = 1/2 -> L = 2h!
        return buildMCQ(
          'A kite is flying at ' + h + ' m height with its taut string making a 30° angle with the horizontal ground. Find the length of the string.',
          strLen, [h, Math.round(h * 1.5), strLen + 20],
          'sin 30° = ' + h + ' / L -> 1/2 = ' + h + '/L -> L = ' + strLen + ' m.', 'm'
        );
      },
      hard: function () {
        const b = randInt(5, 20);
        return buildMCQ(
          'From the top of a ' + b + ' m high house, the angle of elevation of a tower’s top is 60° and angle of depression of its foot is 45°. Tower height?',
          b + '(√3 + 1) m', [b + '√3 m', (2 * b) + ' m', b + '(√3 - 1) m'],
          'Base = ' + b + ' cot 45° = ' + b + ' m. Upper part = ' + b + ' tan 60° = ' + b + '√3 m. Total = ' + b + '(√3 + 1) m.', ''
        );
      }
    },
    c10m_ch10: {
      easy: function () {
        const ang = randInt(50, 130);
        return buildMCQ(
          'Tangents TP and TQ touch a circle with centre O such that ∠POQ = ' + ang + '°. Find ∠PTQ.',
          (180 - ang) + '°', [ang + '°', (90 - ang / 2) + '°', (180 - ang / 2) + '°'],
          '∠OPT = ∠OQT = 90°, so ∠PTQ = 180° - ' + ang + '° = ' + (180 - ang) + '°.', ''
        );
      },
      medium: function () {
        const trip = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
        const k = randInt(1, 3);
        const r = trip[0] * k, t = trip[1] * k, d = trip[2] * k;
        return buildMCQ(
          'From an external point Q, tangent length to a circle is ' + t + ' cm and Q is ' + d + ' cm from the centre. Find the radius.',
          r, [d - t, r + 2, t],
          'Tangent ⊥ Radius -> r = √(' + d + '² - ' + t + '²) = ' + r + ' cm.', 'cm'
        );
      },
      hard: function () {
        const trip = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
        const k = randInt(1, 3);
        const d = trip[0] * k, half = trip[1] * k, R = trip[2] * k;
        return buildMCQ(
          'Two concentric circles have radii ' + R + ' cm and ' + d + ' cm. Find the length of a chord of the larger circle touching the smaller circle.',
          2 * half, [half, R - d, 2 * R],
          'Half-chord = √(' + R + '² - ' + d + '²) = ' + half + ' cm. Full chord = ' + (2 * half) + ' cm.', 'cm'
        );
      }
    },
    c10m_ch11: {
      easy: function () {
        const k = randInt(1, 4);
        const r = 14 * k;
        const quad = 154 * k * k;
        return buildMCQ(
          'Find the area of a quadrant (90°) of a circle of radius ' + r + ' cm (π = 22/7).',
          quad, [quad * 2, quad * 4, quad + 77],
          '(1/4) × (22/7) × ' + r + ' × ' + r + ' = ' + quad + ' cm².', 'cm²'
        );
      },
      medium: function () {
        const ang = pick([30, 45, 60, 90, 120]);
        const r = 6;
        const area = (ang / 360) * 36;
        return buildMCQ(
          'Find the area of a sector of radius 6 cm with central angle ' + ang + '° (in terms of π).',
          formatNum(area) + 'π cm²', [formatNum(area * 2) + 'π cm²', '36π cm²', formatNum(area / 2) + 'π cm²'],
          '(' + ang + '/360) × π × 6² = ' + formatNum(area) + 'π cm².', ''
        );
      },
      hard: function () {
        const r = pick([10, 20]);
        const sect = 0.25 * 3.14 * r * r;
        const tri = 0.5 * r * r;
        const seg = Number((sect - tri).toFixed(1));
        return buildMCQ(
          'A chord of a circle of radius ' + r + ' cm subtends 90° at the centre. Area of the minor segment (π = 3.14)?',
          seg, [sect, tri, Number((seg + 10).toFixed(1))],
          'Sector = ' + sect + ', Triangle = ' + tri + '. Minor segment = ' + sect + ' - ' + tri + ' = ' + seg + ' cm².', 'cm²'
        );
      }
    },
    c10m_ch12: {
      easy: function () {
        const a = randInt(2, 8);
        const sa = 10 * a * a; // 2 cubes joined: 2(2a*a + a*a + 2a*a) = 10 a^2
        return buildMCQ(
          'Two cubes each of edge ' + a + ' cm (volume ' + (a * a * a) + ' cm³) are joined end to end. Find the total surface area of the resulting cuboid.',
          sa, [12 * a * a, 6 * a * a, 8 * a * a],
          'Cuboid is ' + (2 * a) + '×' + a + '×' + a + '. TSA = 2(2a² + a² + 2a²) = 10a² = ' + sa + ' cm².', 'cm²'
        );
      },
      medium: function () {
        const r = randInt(2, 6);
        const volCoef = r * r * r; // cone h = r on hemisphere: (1/3)pi r^3 + (2/3)pi r^3 = pi r^3!
        return buildMCQ(
          'A solid toy is a cone mounted on a hemisphere, both with radius ' + r + ' cm and cone height = ' + r + ' cm. Find total volume.',
          volCoef + 'π cm³', [(2 * volCoef) + 'π cm³', Math.round(volCoef / 3) + 'π cm³', (4 * volCoef) + 'π cm³'],
          'V = (1/3)πr³ + (2/3)πr³ = πr³ = ' + volCoef + 'π cm³.', ''
        );
      },
      hard: function () {
        const k = randInt(1, 3);
        const r = 7 * k;
        const hCyl = randInt(4, 12);
        const sa = 2 * 22 * k * (r + hCyl);
        return buildMCQ(
          'A hollow hemisphere of radius ' + r + ' cm is topped by a hollow cylinder of the same radius; total vessel height is ' + (r + hCyl) + ' cm. Inner surface area (π = 22/7)?',
          sa, [sa + 154, Math.round(sa / 2), 2 * 22 * k * hCyl],
          'Cylinder h = ' + hCyl + ' cm. Inner SA = 2πr(r + h) = 2×(22/7)×' + r + '×' + (r + hCyl) + ' = ' + sa + ' cm².', 'cm²'
        );
      }
    },
    c10m_ch13: {
      easy: function () {
        const mean = randInt(15, 45);
        const median = mean + randInt(1, 6);
        const mode = 3 * median - 2 * mean;
        return buildMCQ(
          'If Mean = ' + mean + ' and Median = ' + median + ', estimate Mode using the empirical relation.',
          mode, [mode + 4, mode - 4, 2 * median - mean],
          'Mode = 3 Median - 2 Mean = 3(' + median + ') - 2(' + mean + ') = ' + mode + '.', ''
        );
      },
      medium: function () {
        const a = randInt(3, 8) * 10;
        const h = 10;
        const sumF = 50;
        const sumFu = randInt(10, 45);
        const mean = Number((a + (sumFu / sumF) * h).toFixed(1));
        return buildMCQ(
          'In Step-Deviation method: assumed mean a = ' + a + ', class size h = ' + h + ', Σfᵢ = 50, and Σfᵢuᵢ = ' + sumFu + '. Find the Mean.',
          mean, [a, Number((mean + 2).toFixed(1)), Number((mean - 2).toFixed(1))],
          'x̅ = ' + a + ' + (' + sumFu + '/50) × ' + h + ' = ' + mean + '.', ''
        );
      },
      hard: function () {
        const p = randInt(4, 15);
        const mean = 20;
        const baseF = 30;
        // 20(30 + p) = 600 + 20p -> wait let's vary mean!
        const m = 18;
        const sumF0 = 40;
        const sumFx0 = m * sumF0 + 4 * p; // if x_miss = 22 -> 18(40+p) = 720 + 18p -> so 22p - 18p = 4p! Let's write: 720 + 22p
        const num = 720 + 22 * p - 4 * p; // wait exact: 18(40 + p) = 720 + 18p -> let RHS = (720 - 4*p) + 22*p!
        const baseFx = 720 - 4 * p;
        return buildMCQ(
          'The mean of grouped data is 18. If Σfᵢxᵢ = ' + baseFx + ' + 22p and Σfᵢ = 40 + p, find the missing frequency p.',
          p, [p + 3, Math.max(1, p - 2), p * 2],
          '18(40 + p) = ' + baseFx + ' + 22p -> 4p = ' + (4 * p) + ' -> p = ' + p + '.', ''
        );
      }
    },
    c10m_ch14: {
      easy: function () {
        const r = randInt(2, 9);
        const b = randInt(3, 11);
        const total = r + b;
        const g = gcd(r, total);
        return buildMCQ(
          'A bag contains ' + r + ' red balls and ' + b + ' black balls. What is the probability of drawing a red ball?',
          (r / g) + '/' + (total / g), [(b / g) + '/' + (total / g), r + '/' + b, '1/' + total],
          'P(Red) = ' + r + ' / (' + r + ' + ' + b + ') = ' + (r / g) + '/' + (total / g) + '.', ''
        );
      },
      medium: function () {
        const pPct = randInt(4, 38);
        const notP = Number((1 - pPct / 100).toFixed(2));
        return buildMCQ(
          'If P(E) = ' + (pPct / 100).toFixed(2) + ', what is the probability of "not E"?',
          notP, [Number((pPct / 100).toFixed(2)), Number((notP - 0.1).toFixed(2)), '1.00'],
          'P(not E) = 1 - ' + (pPct / 100).toFixed(2) + ' = ' + notP + '.', ''
        );
      },
      hard: function () {
        const targets = [
          { sum: 5, fav: 4 }, { sum: 6, fav: 5 }, { sum: 7, fav: 6 },
          { sum: 8, fav: 5 }, { sum: 9, fav: 4 }, { sum: 10, fav: 3 }
        ];
        const t = pick(targets);
        const g = gcd(t.fav, 36);
        const ans = (t.fav / g) + '/' + (36 / g);
        return buildMCQ(
          'Two fair dice are thrown simultaneously. What is the probability that the sum of the two numbers appearing is ' + t.sum + '?',
          ans, [(t.fav + 1) + '/36', '1/' + t.sum, (Math.max(1, t.fav - 1)) + '/36'],
          'There are ' + t.fav + ' favourable pairs out of 36 total outcomes -> ' + t.fav + '/36 = ' + ans + '.', ''
        );
      }
    }
  };

  window.RANKERS_QUIZ_ENGINE = {
    hashSignature: hashSignature,
    generate: function (cls, subj, chapId, diff) {
      const registry = subj === 'maths' ? MATHS_GENERATORS : SCIENCE_GENERATORS;
      const chapGen = registry[chapId];
      if (!chapGen || typeof chapGen[diff] !== 'function') {
        return null;
      }
      try {
        return chapGen[diff]();
      } catch (err) {
        return null;
      }
    }
  };
})();
