/* Data for the Russia–Ukraine war economy explainer (js/ukraine-war-economy.js).

   FRONT: dated snapshots of Russian-held ground in Ukraine, as rough [lon, lat] outlines drawn by hand
   from ISW and DeepState maps. They are deliberately simplified: each ring runs along the front line,
   then closes through Russia or the sea, and the page clips it to Ukraine's outline. So when the line
   moves, only the front-line points need editing. `pre` (Crimea and the 2014 proxy areas) is drawn on
   top of every snapshot in a darker shade. `ua` rings are ground Ukraine held inside Russia (Kursk).
   `pct` is shown only where a source gives a figure for that date.

   STEPS: the event cards' map snapshot and per-player notes. `mark` = a place flagged on that card's map only.

   STAKE: who is involved and how. `c` = country names exactly as in js/vendor/world-110m.js;
   `flows` = arrows drawn on the world map ([from lon/lat, to lon/lat, label, kind]).
   Every figure here is sourced in the page text, where it is footnoted. */
window.UWE_DATA = (function () {
  // Ukraine's coast from the Danube mouth round Crimea to the Russian border east of Mariupol. The page swaps it in for the
  // very coarse coast of the 110m world outline, which also puts Crimea inside Russia.
  const COAST = [[29.73, 45.6], [30.05, 45.83], [30.48, 46.08], [30.6, 46.25], [30.77, 46.4], [30.78, 46.55], [31.1, 46.61], [31.53, 46.62], [31.85, 46.65], [32.33, 46.58], [32.33, 46.48], [32.0, 46.47], [31.52, 46.57], [31.85, 46.28], [32.25, 46.12], [32.6, 46.08], [32.9, 46.11], [33.25, 46.09], [33.6, 46.13],
    [33.63, 45.95], [33.5, 45.87], [33.2, 45.79], [32.95, 45.66], [32.7, 45.52], [32.49, 45.36], [32.9, 45.33], [33.2, 45.18], [33.4, 45.17], [33.57, 45.08], [33.6, 44.9], [33.53, 44.65], [33.37, 44.58], [33.52, 44.5], [33.74, 44.39], [34.05, 44.42], [34.2, 44.51], [34.42, 44.67], [34.75, 44.81], [35.08, 44.8], [35.38, 45.01], [35.6, 45.11], [35.85, 44.99], [36.2, 45.03], [36.45, 45.09], [36.43, 45.28], [36.62, 45.43], [36.2, 45.46], [35.85, 45.46], [35.6, 45.36], [35.35, 45.32],
    [35.1, 45.6], [34.8, 45.78], [34.6, 45.92], [34.3, 45.97], [34.0, 46.05], [33.78, 46.1], [33.8, 46.2], [34.05, 46.2], [34.3, 46.14], [34.55, 46.04], [34.65, 46.14], [34.82, 46.17], [35.0, 46.28], [35.2, 46.42], [35.4, 46.37], [35.8, 46.62], [36.3, 46.68], [36.65, 46.76], [36.77, 46.64], [36.88, 46.8], [37.25, 46.92], [37.5, 47.07], [37.9, 47.11]];
  // Crimea, occupied since 2014: a loose ring, clipped to the coast above; only its northern edge shows.
  const CRIMEA = [[33.3, 46.02], [33.55, 46.1], [33.79, 46.15], [34.03, 46.12], [34.3, 46.05], [34.58, 45.98], [34.95, 45.9], [36.9, 45.7], [36.9, 44.2], [32.0, 44.2], [32.0, 45.85]];
  // The areas held by Russia's proxies in Donetsk and Luhansk before 24 February 2022.
  const ORDLO = [[38.25, 47.08], [37.95, 47.12], [37.82, 47.4], [37.62, 47.78], [37.62, 47.95], [37.78, 48.08], [37.9, 48.2], [38.02, 48.3], [38.22, 48.45], [38.42, 48.55], [38.75, 48.62], [39.1, 48.62], [39.3, 48.72], [39.6, 48.66], [39.9, 48.85], [40.8, 48.9], [40.8, 46.9]];
  // Closing points through the sea and Russia, shared by the mainland rings.
  const SEA = [[31.35, 46.35], [32.3, 45.85], [35.4, 45.75], [36.6, 46.3], [38.2, 46.85], [40.8, 46.8], [40.8, 50.8]];
  // The Dnipro river, Belarus border to the sea. The lower part (from the Kakhovka reservoir) is also the front line since late 2022.
  const LOWER = [[35.12, 47.58], [34.9, 47.52], [34.65, 47.54], [34.4, 47.53], [34.15, 47.4], [33.92, 47.21], [33.7, 47.05], [33.45, 46.84], [33.37, 46.78], [33.05, 46.74], [32.8, 46.66], [32.6, 46.6], [32.3, 46.53]];
  const RIVER = [[30.6, 51.5], [30.5, 51.1], [30.55, 50.75], [30.56, 50.43], [30.75, 50.1], [31.2, 49.95], [31.5, 49.75], [32.07, 49.47], [32.6, 49.25], [33.25, 49.1], [33.45, 49.04], [33.9, 48.82], [34.3, 48.6], [34.6, 48.53], [35.06, 48.48], [35.15, 48.2], [35.1, 47.85]].concat(LOWER);
  const DNIPRO = LOWER.concat([[31.95, 46.56], [31.4, 46.6]]);
  // Southern front from Zaporizhzhia region to west Donetsk, as it stood from late 2022 to 2024.
  const SOUTH22 = [[37.35, 47.78], [37.0, 47.72], [36.6, 47.62], [36.25, 47.52], [35.9, 47.45], [35.5, 47.46], [35.2, 47.55]];

  const FRONT = [
    { d: '23 Feb 2022', t: 'The day before', pct: 7,
      tx: 'Russia already held Crimea, annexed in 2014, and through its proxies part of Donetsk and Luhansk: about 42,000 km², roughly 7% of Ukraine.',
      rings: [] },
    { d: 'Late Mar 2022', t: 'The furthest advance', pct: 27,
      tx: 'Columns reached the edge of Kyiv, ringed Chernihiv, Sumy and Kharkiv, took Kherson and besieged Mariupol. With what it held before, Russia controlled about 161,000 km², about 27% of the country. In the north much of this was roads, not settled ground.',
      rings: [
        [[29.3, 51.55], [30.6, 51.55], [30.55, 51.2], [30.45, 50.85], [30.3, 50.6], [30.15, 50.47], [29.85, 50.5], [29.55, 50.75], [29.35, 51.1]],
        [[30.75, 51.6], [31.35, 52.2], [33.3, 52.45], [34.4, 51.9], [35.7, 50.9], [35.7, 50.45], [35.0, 50.3], [34.6, 50.4], [33.6, 50.55], [32.5, 50.75], [31.6, 50.55], [31.0, 50.5], [30.85, 50.8], [31.0, 51.25], [31.3, 51.4], [31.0, 51.55]],
        [[35.7, 50.45], [36.1, 50.15], [36.35, 50.05], [36.6, 49.85], [36.75, 49.55], [37.0, 49.35], [37.25, 49.15], [37.5, 49.0], [37.9, 49.05], [38.15, 49.0], [38.3, 48.95], [38.35, 48.75], [38.3, 48.6], [38.2, 48.45], [38.02, 48.3], [37.88, 48.2], [37.78, 48.08], [37.6, 47.95], [37.45, 47.85], [37.1, 47.75], [36.8, 47.75], [36.4, 47.62], [36.0, 47.55], [35.6, 47.55], [35.2, 47.62], [35.05, 47.55], [34.2, 47.35], [33.6, 47.3], [33.2, 47.25], [32.7, 47.1], [32.25, 46.98], [32.0, 46.8], [31.6, 46.6]].concat(SEA, [[35.7, 50.8]])
      ] },
    { d: 'Jul 2022', t: 'The turn to Donbas',
      tx: 'Russia pulled out of the north at the end of March and threw its weight at Donbas. Mariupol fell in May; Severodonetsk and Lysychansk followed in June and July, completing the capture of Luhansk region.',
      rings: [
        [[36.6, 50.45], [36.8, 50.1], [37.0, 49.75], [36.85, 49.5], [37.05, 49.3], [37.4, 49.05], [37.75, 48.98], [38.0, 48.92], [38.12, 48.75], [38.15, 48.6], [38.08, 48.45], [37.95, 48.33], [37.85, 48.2], [37.75, 48.07], [37.55, 47.93], [37.35, 47.8], [37.0, 47.72], [36.6, 47.64], [36.2, 47.56], [35.8, 47.5], [35.4, 47.5], [35.1, 47.56], [34.2, 47.35], [33.6, 47.25], [33.1, 47.15], [32.6, 47.0], [32.3, 46.85], [31.9, 46.65], [31.5, 46.5]].concat(SEA, [[36.6, 50.8]])
      ] },
    { d: 'Nov 2022', t: 'Ukraine strikes back',
      tx: 'In September a Ukrainian push swept Russian forces out of most of Kharkiv region. On 11 November Russia left Kherson city and the west bank of the Dnipro. Ukraine had taken back more than half of the ground lost since February.',
      rings: [
        [[38.0, 50.15], [38.05, 49.75], [38.15, 49.45], [38.2, 49.15], [38.25, 48.95], [38.2, 48.75], [38.12, 48.62], [38.05, 48.5], [37.95, 48.33], [37.82, 48.18], [37.72, 48.05], [37.55, 47.92]].concat(SOUTH22, DNIPRO, SEA, [[38.0, 50.8]])
      ] },
    { d: 'Dec 2023', t: 'A year of attrition',
      tx: 'Ukraine’s summer counteroffensive in the south gained only a few villages around Robotyne. Russia took Bakhmut in May after ten months of fighting, at a very heavy cost. The line barely moved.',
      rings: [
        [[38.0, 50.15], [38.05, 49.75], [38.1, 49.45], [38.15, 49.15], [38.2, 48.95], [38.1, 48.8], [37.95, 48.65], [37.9, 48.53], [37.88, 48.4], [37.8, 48.2], [37.68, 48.05], [37.45, 47.94]].concat(SOUTH22, DNIPRO, SEA, [[38.0, 50.8]])
      ] },
    { d: 'Dec 2024', t: 'Grinding west, and a raid into Russia',
      tx: 'Russia took Avdiivka in February and Vuhledar in October, and pushed towards Pokrovsk, a mining and rail town. In August Ukraine struck across the border into Russia’s Kursk region (blue) and held part of it into 2025.',
      ua: [[[35.0, 51.2], [35.15, 51.35], [35.45, 51.42], [35.7, 51.25], [35.55, 51.05], [35.3, 51.05], [35.05, 51.1]]],
      rings: [
        [[36.7, 50.45], [36.85, 50.3], [37.05, 50.32], [37.6, 50.3], [37.75, 50.05], [37.8, 49.8], [37.88, 49.55], [37.98, 49.3], [38.05, 49.1], [38.1, 48.95], [38.02, 48.8], [37.88, 48.62], [37.86, 48.45], [37.62, 48.35], [37.42, 48.3], [37.26, 48.22], [37.26, 48.05], [37.2, 47.95], [37.1, 47.78], [36.9, 47.75], [36.6, 47.62], [36.25, 47.52], [35.9, 47.45], [35.5, 47.46], [35.2, 47.55]].concat(DNIPRO, SEA, [[36.7, 50.8]])
      ] },
    { d: 'Dec 2025', t: 'Kursk lost, Pokrovsk claimed',
      tx: 'Russia drove Ukraine out of Kursk region in the spring. By the end of the year it claimed Pokrovsk, crossed into Dnipropetrovsk region and was fighting for Huliaipole and on the edge of Kostiantynivka.',
      rings: [
        [[36.7, 50.45], [37.0, 50.38], [37.1, 50.25], [37.5, 50.15], [37.65, 49.75], [37.8, 49.45], [37.9, 49.2], [37.85, 49.05], [37.95, 48.88], [37.85, 48.72], [37.78, 48.6], [37.74, 48.52], [37.5, 48.45], [37.3, 48.42], [37.1, 48.36], [36.95, 48.25], [36.7, 48.05], [36.5, 47.88], [36.32, 47.72], [36.2, 47.6], [35.95, 47.53], [35.6, 47.55], [35.35, 47.6]].concat(DNIPRO, SEA, [[36.7, 50.8]])
      ] },
    { d: 'Nov 2026', t: 'Talking, still fighting', pct: 19,
      tx: 'Huliaipole fell in January. The heaviest fighting is around Kostiantynivka. Russia holds about 19% of Ukraine, Crimea included. US-brokered talks in Abu Dhabi in November produced no breakthrough.',
      rings: [
        [[36.7, 50.45], [37.0, 50.38], [37.1, 50.25], [37.5, 50.15], [37.65, 49.75], [37.8, 49.45], [37.9, 49.2], [37.85, 49.05], [37.92, 48.86], [37.82, 48.7], [37.74, 48.58], [37.7, 48.5], [37.48, 48.44], [37.28, 48.42], [37.08, 48.36], [36.92, 48.24], [36.66, 48.04], [36.48, 47.9], [36.3, 47.8], [36.05, 47.72], [35.85, 47.62], [35.6, 47.6], [35.35, 47.62]].concat(DNIPRO, SEA, [[36.7, 50.8]])
      ] },
    // Extra snapshots, kept at the end so the numbers above stay put. `pre` = which of the pre-2022 areas to draw:
    // 0 none, 1 Crimea only; left out, both Crimea and the proxy-held part of Donbas.
    { d: 'Before 2014', pct: 0, pre: 0, rings: [] },
    { d: 'Mar 2014', pre: 1, rings: [] },
    { d: 'Late 2014', rings: [] },
    { d: 'Sep 2022', rings: [
      [[38.0, 50.15], [38.0, 49.75], [38.0, 49.45], [38.0, 49.15], [38.05, 48.95], [38.12, 48.75], [38.12, 48.62], [38.05, 48.5], [37.95, 48.33], [37.82, 48.18], [37.72, 48.05], [37.55, 47.92], [37.35, 47.8], [37.0, 47.72], [36.6, 47.64], [36.2, 47.56], [35.8, 47.5], [35.4, 47.5], [35.1, 47.56], [34.2, 47.35], [33.6, 47.25], [33.1, 47.15], [32.6, 47.0], [32.3, 46.85], [31.9, 46.65], [31.5, 46.5]].concat(SEA, [[38.0, 50.8]])
    ] },
    { d: 'Early 2024', rings: [
      [[38.0, 50.15], [38.05, 49.75], [38.1, 49.45], [38.15, 49.15], [38.2, 48.95], [38.1, 48.8], [37.95, 48.65], [37.9, 48.53], [37.86, 48.38], [37.68, 48.24], [37.58, 48.12], [37.42, 47.95]].concat(SOUTH22, DNIPRO, SEA, [[38.0, 50.8]])
    ] },
    { d: 'Mid 2025', rings: [
      [[36.7, 50.45], [36.85, 50.3], [37.05, 50.32], [37.6, 50.3], [37.75, 50.05], [37.8, 49.8], [37.88, 49.55], [37.98, 49.3], [38.05, 49.1], [38.1, 48.95], [38.02, 48.8], [37.88, 48.62], [37.86, 48.45], [37.62, 48.35], [37.42, 48.3], [37.26, 48.22], [37.26, 48.05], [37.2, 47.95], [37.1, 47.78], [36.9, 47.75], [36.6, 47.62], [36.25, 47.52], [35.9, 47.45], [35.5, 47.46], [35.2, 47.55]].concat(DNIPRO, SEA, [[36.7, 50.8]])
    ] },
    { d: 'Late Feb 2022', rings: [
      [[29.3, 51.55], [30.6, 51.55], [30.5, 51.2], [30.35, 50.8], [30.15, 50.6], [29.85, 50.65], [29.5, 51.0]],
      [[32.0, 46.55], [32.7, 46.75], [33.4, 46.85], [34.2, 46.95], [35.0, 47.0], [35.6, 46.9], [36.6, 46.85], [36.9, 46.6], [36.6, 46.3], [35.4, 45.75], [32.3, 45.85], [31.35, 46.35]],
      [[37.9, 50.15], [38.3, 49.6], [38.9, 49.2], [39.3, 48.75], [40.8, 48.7], [40.8, 50.8], [37.9, 50.8]]
    ] }
  ];

  // Key infrastructure, shown by the button on the map. `from`/`off` = when it opened / went out of use or was badly damaged.
  const KINDS = {
    nuke: { n: 'Nuclear plant', col: '#7a3fb0' }, dam: { n: 'Dam', col: '#d99412' }, port: { n: 'Port', col: '#0f766e' }, steel: { n: 'Steelworks', col: '#7a4a1e' },
    bridge: { n: 'Bridge', col: '#1f1f22' }, gas: { n: 'Gas pipeline', col: '#c2620a' }, oil: { n: 'Oil pipeline', col: '#44403c' }
  };
  const INFRA = [
    { k: 'gas', n: 'Gas to Europe', off: '1 Jan 2025', at: [28.6, 49.4], line: [[35.27, 51.19], [33.4, 50.6], [31.2, 49.6], [28.4, 49.1], [24.6, 48.8], [22.3, 48.6]] },
    { k: 'oil', n: 'Druzhba oil', at: [28.2, 50.85], line: [[27.75, 51.5], [26.2, 50.7], [25.15, 50.08], [23.6, 49.2], [22.25, 48.45]] },
    { k: 'nuke', n: 'Rivne', ll: [25.9, 51.33] }, { k: 'nuke', n: 'Khmelnytskyi', ll: [26.65, 50.3] }, { k: 'nuke', n: 'South Ukraine', ll: [31.22, 47.81], left: 1 },
    { k: 'nuke', n: 'Zaporizhzhia', ll: [34.59, 47.51], off: '11 Sep 2022' },
    { k: 'dam', n: 'Dnipro dam', ll: [35.09, 47.87], off: '22 Mar 2024' }, { k: 'dam', n: 'Kakhovka dam', ll: [33.37, 46.78], off: '6 Jun 2023' },
    { k: 'port', n: 'Odesa', ll: [30.73, 46.48], left: 1 }, { k: 'port', n: 'Danube ports', ll: [28.84, 45.35] }, { k: 'port', n: 'Sevastopol', ll: [33.52, 44.6], left: 1 },
    { k: 'steel', n: 'Azovstal', ll: [37.6, 47.1], off: '20 May 2022' },
    { k: 'bridge', n: 'Crimea bridge', ll: [36.6, 45.3], from: '15 May 2018', off: '17 Nov 2026' }
  ];

  const CITIES = [
    { n: 'Kyiv', ll: [30.52, 50.45], cap: 1 }, { n: 'Kharkiv', ll: [36.23, 49.99] }, { n: 'Odesa', ll: [30.73, 46.48], infra: 1 },
    { n: 'Lviv', ll: [24.03, 49.84] }, { n: 'Dnipro', ll: [35.05, 48.46] }, { n: 'Zaporizhzhia', ll: [35.14, 47.84], infra: 1 },
    { n: 'Kherson', ll: [32.62, 46.64] }, { n: 'Mariupol', ll: [37.55, 47.1], infra: 1 }, { n: 'Donetsk', ll: [37.8, 48.0] },
    { n: 'Pokrovsk', ll: [37.18, 48.28], infra: 1, small: 1 }, { n: 'Bakhmut', ll: [38.0, 48.6], infra: 1, small: 1 }, { n: 'Sevastopol', ll: [33.52, 44.6], infra: 1, small: 1 },
    { n: 'Luhansk', ll: [39.3, 48.57], small: 1 }, { n: 'Sudzha', ll: [35.27, 51.19], infra: 1, small: 1 }
  ];

  // Points used for flow arrows on the world map
  const P = { kyiv: [30.5, 50.4], moscow: [37.6, 55.75], dc: [-77, 38.9], brussels: [4.35, 50.85], warsaw: [21.0, 52.2], berlin: [13.4, 52.5], beijing: [116.4, 39.9], delhi: [77.2, 28.6], pyongyang: [125.75, 39.0], tehran: [51.4, 35.7], ankara: [32.85, 39.9], alabuga: [52.05, 55.75], kursk: [35.3, 51.4] };
  const EU = ['Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg', 'Netherlands', 'Poland', 'Portugal', 'Romania', 'Slovakia', 'Slovenia', 'Spain', 'Sweden', 'United Kingdom', 'Norway'];

  const STAKE = [
    { id: 'ua', name: 'Ukraine', col: '#2463d6', c: ['Ukraine'],
      role: 'The country being invaded. Its economy shrank by almost a third in 2022 and has been kept running by foreign money ever since.',
      money: [['−28.8%', 'GDP in 2022'], ['40%', 'of GDP on defence in 2025'], ['~100%', 'public debt to GDP, end-2025']],
      flows: [] },
    { id: 'ru', name: 'Russia', col: '#c2412d', c: ['Russia'],
      role: 'The invader. It turned to a war economy: defence factories at full tilt, record-low unemployment, and oil sold east instead of west.',
      money: [['7.5%', 'of GDP on defence in 2025'], ['~$300bn', 'of central bank reserves frozen'], ['$46bn', 'left in the wealth fund’s liquid part, Aug 2026']],
      flows: [[P.moscow, P.beijing, 'Oil', 'oil'], [P.moscow, P.delhi, 'Oil', 'oil'], [P.moscow, P.ankara, 'Oil', 'oil']] },
    { id: 'us', name: 'United States', col: '#4a5d7a', c: ['United States of America'],
      role: 'Ukraine’s biggest arms supplier until 2025. Under Trump, new aid stopped; aid and intelligence were paused for a week in March 2025, and a minerals deal followed.',
      money: [['~€115bn', 'aid allocated by early 2025 (Kiel)'], ['$20bn', 'its share of the G7 loan backed by frozen assets'], ['30 Apr 2025', 'minerals fund agreement signed']],
      flows: [[P.dc, P.kyiv, 'Weapons, then loans', 'aid']] },
    { id: 'eu', name: 'Europe / EU', col: '#2f8f6a', c: EU,
      role: 'Now the main paymaster. It holds most of Russia’s frozen reserves, at Euroclear in Brussels, and lends Ukraine against them.',
      money: [['~€138bn', 'aid allocated by early 2025, more than the US (Kiel)'], ['€90bn', 'EU loan for 2026–27'], ['€195bn', 'Russian assets frozen at Euroclear, end-2025']],
      flows: [[P.brussels, P.kyiv, 'Loans, grants, weapons', 'aid']] },
    { id: 'cn', name: 'China', col: '#b8892b', c: ['China'],
      role: 'Russia’s biggest customer. It buys the largest share of Russian crude, and the yuan has replaced dollars and euros in Russia’s rainy-day fund.',
      money: [['47%', 'of Russia’s crude exports (CREA, cumulative)'], ['¥190bn', 'yuan in Russia’s wealth fund, Aug 2026']],
      flows: [[P.moscow, P.beijing, 'Crude oil', 'oil']] },
    { id: 'in', name: 'India', col: '#d07a2a', c: ['India'],
      role: 'Bought little Russian oil before 2022 and became its second-biggest crude customer, then cut back after US sanctions in late 2025.',
      money: [['38%', 'of Russia’s crude exports (CREA, cumulative)']],
      flows: [[P.moscow, P.delhi, 'Crude oil', 'oil']] },
    { id: 'kp', name: 'North Korea', col: '#7a3b8f', c: ['North Korea'],
      role: 'Signed a mutual-defence treaty with Russia in June 2024, then sent soldiers to Kursk and workers to Russian factories.',
      money: [['~11,000', 'troops sent to Kursk from late 2024'], ['Up to 25k', 'North Koreans who may be building drones in Russia (sanctions monitors)']],
      flows: [[P.pyongyang, P.kursk, 'Troops', 'men'], [P.pyongyang, P.alabuga, 'Workers', 'men']] },
    { id: 'ir', name: 'Iran', col: '#3f7f7a', c: ['Iran'],
      role: 'Designed the Shahed, the cheap one-way attack drone. In 2023 it agreed to help Russia build its own, at Alabuga in Tatarstan.',
      money: [['$1.75bn', 'reported deal for 6,000 drones and the know-how'], ['~$35k', 'estimated cost of one Shahed (CSIS)']],
      flows: [[P.tehran, P.alabuga, 'Drone designs, kits', 'arms']] },
    { id: 'imf', name: 'IMF', col: '#5a5a5a', c: [],
      role: 'Lends little by comparison, but its programme is the gatekeeper: it checks Ukraine’s books, and other lenders build their money around it.',
      money: [['$15.6bn', '2023 programme'], ['$8.1bn', 'new four-year programme, Feb 2026'], ['$136.5bn', 'total package the IMF deal anchors']],
      flows: [[P.dc, P.kyiv, 'Loans, with conditions', 'aid']] }
  ];

  // Real GDP growth, % (Rosstat; State Statistics Service of Ukraine). Russia 2026: Bank of Russia forecast range midpoint shown as a range.
  const GDP = { years: [2022, 2023, 2024, 2025], ru: [-1.2, 4.1, 4.3, 1.0], ua: [-28.8, 5.5, 3.2, 1.8] };

  // Consumer prices, % year on year, at the dates the text cites (not a monthly series).
  const CPI = {
    ru: [['2022-04', 17.8], ['2024-12', 9.5], ['2025-06', 9.4], ['2025-12', 5.6]],
    ua: [['2022-12', 26.6], ['2024-03', 3.2], ['2024-12', 12.0], ['2025-05', 15.9], ['2025-12', 8.0]]
  };

  // The scroll section: one entry per event card in the page (same order). `f` = FRONT snapshot shown
  // on the pinned map; `p` = what each player was doing then (empty = not directly involved at that point).
  // Every fact here appears, with a footnote, in the card or in a later Part of the page.
  const STEPS = [
    { f: 8, p: {
      ua: 'Independent, and poor: output almost halves in four years.',
      ru: 'Loses a republic, but still sells it gas.' } },
    { f: 8, p: {
      ua: 'Hands its warheads to Russia. The last leave in 1996.',
      ru: 'Promises to respect Ukraine’s borders.',
      us: 'Gives Ukraine security assurances, not a promise to defend it.' } },
    { f: 8, p: {
      ua: 'Keeps Crimea and about 18% of the fleet.',
      ru: 'Keeps its naval base in Crimea, as a tenant.' } },
    { f: 8, p: {
      ua: 'The long slump ends, nine years after independence.' } },
    { f: 8, p: {
      ua: 'Keeps the island.',
      ru: 'Stops the dam. It will bridge the same strait in 2018, after taking Crimea.' } },
    { f: 8, p: {
      ua: 'Overturns a rigged election in the streets and in court.',
      eu: 'European mediators help broker the way out.' } },
    { f: 8, p: {
      ua: 'Its gas bill nearly doubles.',
      ru: 'Uses the price of gas as leverage over its neighbour.' } },
    { f: 8, p: {
      ua: 'Is told it will join NATO, but not when or how.',
      ru: 'Sees a threat on its border.' } },
    { f: 8, p: {
      ua: 'Ends up with a much higher price, $360 at the start of the year.',
      ru: 'Starts to look for routes to Europe that avoid Ukraine.',
      eu: 'Finds out how much it depends on one pipeline route.' } },
    { f: 8, p: {
      ua: 'Trades 25 more years of the naval base for cheaper gas.',
      ru: 'Keeps its fleet in Crimea until 2042.' } },
    { f: 8, p: {
      ua: 'Its hold over Russia’s gas exports weakens.',
      ru: 'Can now reach its biggest customer without crossing Ukraine.',
      eu: 'Germany buys Russian gas directly.' } },
    { f: 8, p: {
      ua: 'The government turns to Moscow. The streets do not.',
      ru: 'Offers $15bn and cheap gas to keep Ukraine close.',
      eu: 'Loses the trade deal, for now.' } },
    { f: 8, p: {
      ua: 'The president flees. Parliament removes him by 328 votes to none.',
      ru: 'Loses its ally in Kyiv.' } },
    { f: 9, p: {
      ua: 'Loses Crimea.',
      ru: 'Takes Crimea, and no longer needs the lease on its base.' } },
    { f: 10, p: {
      ua: 'Fights a war in its industrial east.',
      ru: 'Backs the separatists, and is hit with wider sanctions.',
      us: 'Tightens sanctions on Russia.',
      eu: 'Tightens sanctions on Russia.' } },
    { f: 10, p: {
      ua: 'Its own economy shrinks 6.6% this year.',
      ru: 'Raises rates to 17% overnight to save the rouble.' } },
    { f: 0, p: {
      ua: 'Agrees to a peace plan that is never carried out.',
      ru: 'Signs, while its proxies keep fighting.',
      eu: 'Germany and France broker the deal.' } },
    { f: 0, p: {
      ua: 'A deep recession, 43% inflation and an IMF rescue.',
      imf: 'Lends $17.5bn over four years.' } },
    { f: 0, p: {
      ua: 'Swaps its Russian market for a European one.',
      ru: 'Ends free trade with Ukraine.',
      eu: 'Becomes Ukraine’s main trading partner.' } },
    { f: 0, p: {
      ua: 'Takes about 80% of the infections.',
      ru: 'Is blamed by the US and Britain.',
      us: 'Publicly blames the Russian military in February 2018.' } },
    { f: 0, p: {
      ua: 'Loses three vessels, and easy access to two ports.',
      ru: 'Shows that it controls the way into the Sea of Azov.' } },
    { f: 0, p: {
      ua: 'Elects a newcomer by a landslide.' } },
    { f: 0, p: {
      ua: 'Secures five years of transit fees.',
      ru: 'Pays up, and keeps the route open.',
      eu: 'Keeps its gas flowing.' } },
    { f: 0, p: {
      ua: 'Fears Russia will no longer need its pipelines.',
      ru: 'Can soon bypass Ukraine almost entirely.',
      eu: 'Germany has still to approve the pipeline.' } },
    { f: 0, p: {
      ua: 'Faces Russian troops massing along its border.',
      ru: 'Demands a say over Ukraine’s alliances.' } },
    { f: 0, p: {
      ua: 'Two days from invasion.',
      ru: 'Recognises the territories it already controls.',
      eu: 'Germany freezes Nord Stream 2.' } },
    { f: 0, p: {
      ua: 'Invaded from the north, east and south. Its economy will shrink by 28.8% this year.',
      ru: 'Already holds Crimea and, through its proxies, part of Donbas. Now it goes for Kyiv.',
      us: 'Starts sending weapons. It will be Ukraine’s biggest arms supplier until 2025.' } },
    { f: 14, p: {
      ua: 'Its central bank prints money to keep the government paying in the first months.',
      ru: 'Half its central bank reserves are frozen. The key rate goes from 9.5% to 20%.',
      us: 'With its allies, freezes Russian reserves and cuts Russia’s biggest banks off from SWIFT.',
      eu: 'Freezes the Russian central bank’s money it holds, about €210bn, most of it at Euroclear in Brussels.' } },
    { f: 1, p: {
      ua: 'Holds Kyiv. Russia controls about 27% of the country.',
      ru: 'The attack on Kyiv fails, and at the end of March it pulls out of the north.' } },
    { f: 2, p: {
      ua: 'Ports blockaded, prices soaring. The National Bank raises its rate to 25%.',
      ru: 'Takes Mariupol, then Severodonetsk and Lysychansk: all of Luhansk region.' } },
    { f: 2, p: {
      ua: 'Can export food by sea again.',
      ru: 'Agrees to let the grain ships through.' } },
    { f: 11, p: {
      ua: 'Retakes most of Kharkiv region in days.',
      ru: 'Calls up 300,000 reservists, straight out of its workforce.' } },
    { f: 11, p: {
      ru: 'Loses its direct gas route to Germany.',
      eu: 'Germany’s direct link to Russian gas is gone.' } },
    { f: 11, p: {
      ua: 'Still holds parts of the regions Russia says it has annexed.',
      ru: 'Claims four regions it only partly controls.' } },
    { f: 11, p: {
      ua: 'Loses its electricity exports as power stations are hit.',
      ru: 'Starts a campaign against Ukraine’s power grid.',
      ir: 'Its Shahed drones are used in the attacks.' } },
    { f: 3, p: {
      ua: 'Retakes Kherson city.',
      ru: 'Gives up the west bank of the Dnipro river. Its economy shrinks only 1.2% this year.' } },
    { f: 3, p: {
      ua: 'Hopes the cap will shrink Russia’s war budget.',
      ru: 'Sends its oil east instead, much of it in an ageing “shadow fleet” of tankers.',
      us: 'Backs the G7 cap on the price of Russian oil carried by Western ships or insured in the West.',
      eu: 'Stops buying most Russian crude by sea.',
      cn: 'Becomes Russia’s biggest crude customer.',
      in: 'Goes from buying little Russian oil to buying more than a third of its crude exports.' } },
    { f: 3, p: {
      ua: 'Gets the loan that other lenders build around.',
      imf: 'Approves a $15.6bn programme.' } },
    { f: 4, p: {
      ua: 'Loses Bakhmut, after ten months.',
      ru: 'Takes one small town at enormous cost.' } },
    { f: 4, mark: { n: 'Kakhovka dam', ll: [33.37, 46.78] }, p: {
      ua: 'Loses a reservoir, a power station and farmland.',
      ru: 'Denies blowing up the dam, which its troops held.' } },
    { f: 4, p: {
      ua: 'Watches its enemy turn on itself for a day.',
      ru: 'Survives its first armed revolt of the war.' } },
    { f: 4, p: {
      ua: 'Has to find its own way to keep ships moving.',
      ru: 'Walks away from the deal.' } },
    { f: 4, p: {
      ua: 'Is slowly growing again: 5.5% this year, from a very low base.',
      ru: 'Raises rates to 12%, the first of many increases.' } },
    { f: 4, p: {
      ua: 'Its counteroffensive gains a few villages.',
      ru: 'Holds its line behind dense minefields.' } },
    { f: 4, p: {
      ua: 'Faces a cheap weapon it must shoot down with costly ones.',
      ru: 'Buys the drones, then the factory.',
      ir: 'Sells Russia its Shahed drone and helps it set up production.' } },
    { f: 12, p: {
      ua: 'Runs short of shells, and retreats.',
      ru: 'Takes its biggest prize since Bakhmut.',
      us: 'Its aid is held up in Congress.' } },
    { f: 12, p: {
      ua: 'Gets new weapons within days.',
      us: 'Approves about $61bn after months of argument.' } },
    { f: 5, p: {
      ua: 'Takes the war onto Russian soil.',
      ru: 'Needs foreign soldiers to clear its own territory.',
      kp: 'Having signed a mutual-defence treaty with Russia in June, sends about 11,000 soldiers.' } },
    { f: 5, p: {
      ua: 'Gets $50bn it does not expect to repay.',
      ru: 'Its frozen money starts paying for Ukraine’s defence.',
      us: 'Lends $20bn of the $50bn.',
      eu: 'Lends most of the rest.' } },
    { f: 5, p: {
      ua: 'Inflation is rising here too, and ends the year at 12%.',
      ru: 'Pays 21% interest to cool its war boom.' } },
    { f: 5, p: {
      ua: 'Gives up its transit fees to deny Russia the sales.',
      ru: 'Loses one of its last gas routes to Europe.',
      eu: 'A few countries must find other suppliers.' } },
    { f: 5, p: {
      ua: 'Signs the minerals deal on 30 April.',
      ru: 'With North Korean help, pushes Ukraine out of Kursk in the spring.',
      us: 'Pauses weapons and intelligence for about a week.',
      eu: 'Now pays for most new aid.',
      kp: 'Its soldiers help retake Kursk. South Korea says thousands were killed or wounded.' } },
    { f: 13, p: {
      ua: 'Destroys bombers with cheap drones. Inflation has just peaked at 15.9%.',
      ru: 'Loses bombers thousands of kilometres from the front.' } },
    { f: 13, p: {
      ua: 'Is not at the table in Alaska.',
      ru: 'Meets the American president and concedes nothing in public.',
      us: 'Tries to broker a peace.' } },
    { f: 6, p: {
      ua: 'Grows 1.8% this year, as its power grid is bombed.',
      ru: 'Growth slows to 1% for the year, and the central bank cuts rates.',
      us: 'Sanctions Russian oil companies.',
      cn: 'Still the biggest buyer of Russian crude.',
      in: 'Cuts its purchases of Russian oil after the US sanctions.' } },
    { f: 6, p: {
      ua: 'Its best bargaining chip is safe from a veto.',
      ru: 'Its reserves in Europe are frozen with no end date.',
      eu: 'Removes any one member’s power to unfreeze the money.' } },
    { f: 6, p: {
      ua: 'Is promised money through 2027. Its debt is about 100% of GDP.',
      ru: 'Keeps its claim to the frozen money, for now.',
      eu: 'Borrows €90bn to lend to Ukraine.' } },
    { f: 7, p: {
      ua: 'Loses Huliaipole, gains a new IMF programme.',
      ru: 'Takes Huliaipole.',
      eu: 'Its €90bn loan is part of the money that lets the IMF sign.',
      imf: 'Approves $8.1bn over four years, the anchor of the wider package.' } },
    { f: 7, p: {
      ua: 'Attacks Russia’s oil ports and refineries.',
      ru: 'Earns far more for each barrel.',
      us: 'Temporarily waives some sanctions on Russian oil.',
      ir: 'At war, with its main oil route shut.' } },
    { f: 7, p: {
      ua: 'Gets the first €3.2bn.',
      ru: 'Its oil flows to Hungary again.',
      eu: 'Approves the loan, four months after agreeing it.' } },
    { f: 7, p: {
      ua: 'Goes after Russia’s fuel with long-range drones.',
      ru: 'Refines less oil than at any time in two decades.' } },
    { f: 7, p: {
      ua: 'Loses most of its grain exports by sea. Its economy is shrinking again.',
      ru: 'Blockades Odesa in all but name, and loses tankers of its own.' } },
    { f: 7, p: {
      ua: 'Zelensky criticises the diesel deal.',
      ru: 'Escapes the new sanctions.',
      us: 'Signs the toughest sanctions yet, then waives them.',
      cn: 'Avoids a tariff of up to 100% for buying Russian oil.',
      in: 'Avoids a tariff of up to 100% for buying Russian oil.' } },
    { f: 7, mark: { n: 'Crimea bridge', ll: [36.6, 45.3] }, p: {
      ua: 'Cuts the road link it had been trying to break since 2022.',
      ru: 'Calls the damage minor. Supplies to Crimea must go by ferry, by rail or along the coast road.' } },
    { f: 7, p: {
      ua: 'On 30 November Zelensky says Ukraine is ready to stop fighting along the current line.',
      ru: 'Holds about 19% of Ukraine. Its wealth fund’s liquid part is down to about $46bn.',
      us: 'Brokers talks in Abu Dhabi. No breakthrough.',
      eu: 'Lending Ukraine €90bn for 2026–27.',
      cn: 'Its currency now fills Russia’s rainy-day fund: about ¥190bn.',
      kp: 'Up to 25,000 North Koreans may be building drones in Russia, sanctions monitors say.',
      ir: 'Russia now makes the Shahed itself, thousands a month at Alabuga.',
      imf: 'Its reviews of Ukraine’s books are what other lenders rely on.' } }
  ];

  return { COAST, CRIMEA, ORDLO, RIVER, FRONT, CITIES, KINDS, INFRA, STAKE, GDP, CPI, STEPS };
})();
