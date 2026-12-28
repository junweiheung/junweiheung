/*
 * Bottleneck: the single source of truth for every explainer.
 *
 * Both html/explainers.html and the homepage (index.html) read this file.
 * To publish a new explainer:
 *   1. Put the page in html/explainers/, e.g. html/explainers/gpus.html (styles in css/, scripts in js/)
 *   2. Put a 16:9 thumbnail in images/thumbs/ (SVG or PNG)
 *   3. Add an entry to the END of `articles` below. The newest date is shown as "Latest";
 *      if two share a date, the one added later wins.
 *   4. Add any new companies to `companies` (the id is what you use in `chain`).
 *
 * `chain` drives the company map: each step lists the companies the explainer covers at that step.
 * A company that appears in several explainers links them together on the map.
 * `margins` is optional: what each company keeps per dollar, as reported in that explainer.
 * Paths (href, thumb) are relative to the html/ folder.
 *
 * `related` (below the articles) feeds the connections map (the Map view of html/all.html): pairs of explainers on
 * linked topics that don't link to each other in the text, each with a one-line reason. Links written
 * in the text and companies shared through `chain` are found automatically by scripts/build-graph.js.
 */
window.BOTTLENECK = {
  articles: [
    {
      id: "smile",
      href: "explainers/smile.html",
      title: "Who Keeps the Money? The Smile Curve of AI Chips",
      short: "Who keeps the money?",
      kicker: "Investigation",
      topic: "Semiconductors",
      category: "Chips & hardware",
      date: "2026-11-18",
      readMins: 12,
      dek: "The world will spend about $1.5 trillion on chips this year. I followed one AI chip through eight companies to see who actually keeps the money. The answer bends a thirty-year-old rule.",
      summary: "Eight companies, one chip, and why margin follows scarcity",
      thumb: "../images/thumbs/smile.svg",
      stats: [
        { big: "$1.51T", text: "Global chip sales forecast for 2026, up about 90% in a year." },
        { big: "66¢", text: "What TSMC keeps of each dollar, from the step that should earn least." },
        { big: "47→80¢", text: "SK hynix's operating margin, one year apart." },
        { big: "6¢", text: "Foxconn's cut for building over 40% of AI servers." }
      ],
      chain: [
        { step: "Chip design", companies: ["nvidia", "amd", "broadcom"] },
        { step: "EDA software", companies: ["synopsys", "cadence"] },
        { step: "Equipment", companies: ["asml", "amat", "lam", "tel", "kla"] },
        { step: "Wafer fab", companies: ["tsmc"] },
        { step: "Memory", companies: ["skhynix", "samsung", "micron"] },
        { step: "Packaging", companies: ["tsmc", "ase"] },
        { step: "Rack assembly", companies: ["foxconn", "quanta", "wistron"] },
        { step: "Software", companies: ["nvidia"] }
      ],
      margins: {
        nvidia: "75¢ gross",
        cadence: "88¢ non-GAAP gross",
        asml: "57¢ gross",
        tsmc: "66¢ gross",
        skhynix: "80¢ operating",
        ase: "22¢ gross",
        foxconn: "6¢ gross"
      }
    },
    {
      id: "gpu-unlock",
      href: "explainers/gpu-unlock.html",
      title: "Unlocked, and Still Out of Reach: The Hidden Compute in Gaming GPUs",
      short: "Unlocked, and still out of reach",
      kicker: "Explainer",
      topic: "GPUs",
      category: "Chips & hardware",
      date: "2026-11-18",
      readMins: 10,
      dek: "An open-source unlock nearly doubles the AI compute of RTX 30 and 40 graphics cards. Gamers get 0% more frames, and used prices keep climbing. Here's why the unlock helps the people who need it least.",
      summary: "A compute unlock, a used-card rush, and why gamers lose the bidding war",
      thumb: "../images/thumbs/gpu-unlock.svg",
      stats: [
        { big: "+65%", text: "RTX 3090 BF16 matrix compute after the unlock: 75 → 125 TFLOPS. The RTX 4090 roughly doubles." },
        { big: "0%", text: "Extra frames in games. The parts games use were never locked." },
        { big: "+29%", text: "Used RTX 3090 average in 90 days, to about S$2,100: above its launch price." },
        { big: "7%", text: "Gaming's share of Nvidia's US$215.9 billion fiscal-2026 revenue." }
      ],
      chain: [
        { step: "Chip design", companies: ["nvidia"] },
        { step: "Wafer fab", companies: ["tsmc", "samsung"] },
        { step: "Graphics boards", companies: ["asus", "msi"] }
      ],
      margins: {
        nvidia: "data centre US$193.7B vs gaming US$16.0B revenue, FY2026"
      }
    },
    {
      id: "stargate",
      href: "explainers/stargate.html",
      title: "The Gate That Didn't Open: How Stargate Shrank",
      short: "The gate that didn't open",
      kicker: "Explainer",
      topic: "AI infrastructure",
      category: "AI & capital",
      date: "2026-11-19",
      readMins: 13,
      dek: "A US$500 billion White House promise, a land grab across Texas, and a joint venture that barely started. How the biggest number in tech shrank.",
      summary: "A half-trillion pledge, a debt mismatch, and who ends up holding the buildings",
      thumb: "../images/thumbs/stargate.svg",
      stats: [
        { big: "US$500B", text: "Promised at the White House in January 2025, over four years." },
        { big: "~7 GW", text: "Planned across six US sites by September 2025. About 0.6 GW was running by September 2026, by one tracker's estimate." },
        { big: "3", text: "Stargate projects dropped, paused or handed to Microsoft in spring 2026." },
        { big: "198 bp", text: "Record cost of insuring Oracle's debt, July 2026: roughly four times a year earlier." }
      ],
      chain: [
        { step: "Funding", companies: ["softbank", "mgx"] },
        { step: "Data-centre build", companies: ["crusoe", "oracle", "nscale"] },
        { step: "Chips", companies: ["nvidia"] },
        { step: "Compute buyer", companies: ["openai", "microsoft"] }
      ]
    },
    {
      id: "glass-cloth",
      href: "explainers/glass-cloth.html",
      title: "The Cloth Inside the Chip: One Japanese Mill and AI's Quietest Shortage",
      short: "The cloth inside the chip",
      kicker: "Explainer",
      topic: "Advanced packaging",
      category: "Chips & hardware",
      date: "2026-11-19",
      readMins: 11,
      dek: "Under every advanced AI processor sits a sheet of woven glass. One Japanese company, founded as a silk spinner in 1918, reportedly makes about 90% of the best grade, and the queue for it is long.",
      summary: "A woven glass sheet, a 1918 textile firm, and a shortage nobody sees",
      thumb: "../images/thumbs/glass-cloth.svg",
      stats: [
        { big: "~90%", text: "Nittobo's estimated share of T-glass cloth, the grade that keeps big AI chip packages flat." },
        { big: "814→1,700", text: "Nvidia interposer area in mm², Hopper to Blackwell: +109%." },
        { big: "8–10→20+", text: "Weeks of lead time for the laminate the cloth goes into, as reported." },
        { big: "¥15B", text: "About US$94 million (S$121 million) for a new Fukushima building, targeting up to ~3× output." }
      ],
      chain: [
        { step: "Glass cloth", companies: ["nittobo", "nanya"] },
        { step: "Substrate and board laminates", companies: ["kingboard"] },
        { step: "Chip packaging", companies: ["tsmc"] },
        { step: "Chip design", companies: ["nvidia"] }
      ]
    },
    {
      id: "implants",
      href: "explainers/implants.html",
      title: "Chipped at Work: How Close Are Bosses to Putting Tech Inside You?",
      short: "Chipped at work",
      kicker: "Explainer",
      topic: "Neurotech and work",
      category: "Neurotech",
      date: "2026-11-19",
      readMins: 12,
      dek: "A Wisconsin company once threw a party to microchip its staff. Brain implants now let paralysed people move cursors by thought. How realistic is it that your boss asks you to get one?",
      summary: "Hand chips, brain implants, EEG caps, and the laws that got there first",
      thumb: "../images/thumbs/implants.svg",
      stats: [
        { big: "~80 / 250", text: "Staff at Three Square Market with a hand chip by 2018, a year after its 2017 chip party." },
        { big: "21", text: "People in Neuralink's trials, January 2026. No brain implant is approved for healthy people." },
        { big: "US$1–2", text: "Rough daily cost per worker of an EEG cap that scores fatigue at mines and in trucking." },
        { big: "13", text: "US states, including Washington in 2026, that ban employers from requiring an implant." }
      ],
      chain: [
        { step: "Brain implants", companies: ["neuralink", "synchron", "precision", "paradromics"] },
        { step: "Hand chips", companies: ["biohax", "walletmor"] },
        { step: "Wearable EEG", companies: ["smartcap"] },
        { step: "Workplace adopters", companies: ["threesquare"] }
      ]
    },
    {
      id: "anthropic-ipo",
      href: "explainers/anthropic-ipo.html",
      title: "Who Owns Anthropic? Inside the $1.5 Trillion IPO",
      short: "Who owns Anthropic?",
      kicker: "Explainer",
      topic: "AI and capital markets",
      category: "AI & capital",
      date: "2026-11-19",
      readMins: 13,
      dek: "Anthropic sold 980 million shares at $83 in the biggest IPO on record. Amazon and Google own over a quarter of it but can't vote. Seven co-founders hold one share with 50.1% of the votes.",
      summary: "The cap table, the voting structure, the price, and the lock-up calendar",
      thumb: "../images/thumbs/anthropic-ipo.svg",
      stats: [
        { big: "$81.3B", text: "Raised at $83 a share, the largest IPO on record, valuing Anthropic at about $1.5 trillion fully diluted." },
        { big: "28% / 0%", text: "Amazon and Google's combined stake, and their share of the votes." },
        { big: "50.1%", text: "Votes carried by a single Class F share held by the seven co-founders." },
        { big: "15.5B", text: "Locked-up shares that unlock in about 25 waves over the next year." }
      ],
      chain: [
        { step: "Strategic owners", companies: ["amazon", "google"] },
        { step: "IPO placement", companies: ["google", "nvidia", "amd", "broadcom", "micron", "microsoft", "tsmc"] },
        { step: "The issuer", companies: ["anthropic"] }
      ]
    },
    {
      id: "amd",
      href: "explainers/amd.html",
      title: "From a $2 Stock to the Trillion-Dollar Club: How AMD Came Back",
      short: "How AMD came back",
      kicker: "Explainer",
      topic: "Semiconductors",
      category: "Chips & hardware",
      date: "2026-11-19",
      readMins: 19,
      dek: "In July 2015 AMD closed at $1.62 and analysts wondered if it would survive. Under Lisa Su it passed Intel, won OpenAI as an AI-chip customer, and briefly topped $1 trillion in September 2026.",
      summary: "A $1.62 stock, the Zen bet, a $49B share swap, and the AI race",
      thumb: "../images/thumbs/amd.svg",
      stats: [
        { big: "$1.62", text: "AMD's lowest close, July 2015, nine months into Lisa Su's time as CEO. Its market value was under $2 billion." },
        { big: "46.2%", text: "AMD's share of x86 server-chip revenue in early 2026, up from 1–2% of units in 2018 (Mercury Research)." },
        { big: "$49B", text: "Closing value of the all-stock Xilinx deal (Feb 2022), up from about $35B when agreed in 2020." },
        { big: "$8.5B", text: "AMD's data-centre sales in July–September 2026, nearly two-thirds of revenue, after its value briefly passed $1 trillion." }
      ],
      chain: [
        { step: "Chip design", companies: ["amd", "nvidia", "intel"] },
        { step: "Foundry", companies: ["tsmc", "globalfoundries"] },
        { step: "AI customers", companies: ["openai", "microsoft", "meta", "oracle", "anthropic"] }
      ]
    },
    {
      id: "pi-clubs",
      href: "explainers/pi-clubs.html",
      title: "The Insurer Nobody Sees: Twelve Clubs Behind Every Big Ship",
      short: "The 12 clubs behind every big ship",
      kicker: "Explainer",
      topic: "Shipping insurance",
      category: "Market infrastructure",
      date: "2026-11-19",
      readMins: 11,
      dek: "Whenever a big ship hits something, a bill lands on a company you have almost certainly never heard of. Twelve mutual clubs insure about 90% of the world's ocean-going tonnage and share one tower of cover. In 2024 a Singapore-flagged ship pushed it to its last layer.",
      summary: "Twelve mutual clubs, one four-layer tower, and the Dali claim that reached the top",
      thumb: "../images/thumbs/pi-clubs.svg",
      stats: [
        { big: "~90%", text: "Share of the world's ocean-going tonnage covered for liability by the International Group's 12 clubs, by the clubs' own description." },
        { big: "$2.8bn+", text: "Reserved insured loss from the Dali hitting Baltimore's Key Bridge (2024), up from a first reserve of ~$1.5bn: the largest single marine loss on record (Howden Re)." },
        { big: "$3.1bn", text: "Approximate size of the clubs' shared tower of cover for the loss year (S$4.0 billion); raised to $3.35bn for 2026." },
        { big: "10 of 12", text: "International Group clubs with offices in Singapore, per the Group's chief executive (April 2024)." }
      ],
      chain: [
        { step: "Ship owner and manager", companies: ["synergy"] },
        { step: "P&I clubs", companies: ["britannia", "gard", "northstandard"] }
      ]
    },
    {
      id: "oil-window",
      href: "explainers/oil-window.html",
      title: "The Price Behind the Price: Who Sets the Number Oil Is Sold Against",
      short: "The price behind the price",
      kicker: "Explainer",
      topic: "Oil price benchmarks",
      category: "Market infrastructure",
      date: "2026-11-20",
      readMins: 12,
      dek: "Most of the world's exported crude oil is sold against a number that a news-and-data firm fixes once a day, from a thin slice of trades. One of those numbers, Dubai, has less and less Dubai in it. This month, Abu Dhabi moved its own crude onto it.",
      summary: "Dated Brent, Platts Dubai, the 16:30 window, and ADNOC's switch",
      thumb: "../images/thumbs/oil-window.svg",
      stats: [
        { big: "~78%", text: "Share of exported crude priced off Brent, directly or indirectly (Energy Intelligence via ICE). Other estimates: about two-thirds." },
        { big: "<700k", text: "Barrels a day from the five North Sea grades behind Dated Brent in early 2023, down from 850,000 in December 2020." },
        { big: "400k→60k", text: "Barrels a day of Dubai crude itself, early 1990s peak to a 2012 paper's latest figure. The benchmark kept the name." },
        { big: "1 Nov", text: "2026: ADNOC moved the pricing of all its crude grades onto Platts Dubai, away from its own Murban futures." }
      ],
      chain: [
        { step: "Price reporting", companies: ["platts"] },
        { step: "Benchmark futures", companies: ["ice"] },
        { step: "Traders in the window", companies: ["vitol", "bp", "shell"] },
        { step: "Producers pricing off it", companies: ["aramco", "adnoc"] }
      ]
    },
    {
      id: "cls",
      href: "explainers/cls.html",
      title: "The Bank Behind the Currency Market: How CLS Keeps FX Trades From Going Wrong",
      short: "The bank behind the currency market",
      kicker: "Explainer",
      topic: "FX settlement",
      category: "Market infrastructure",
      date: "2026-11-20",
      readMins: 11,
      dek: "More than US$14 trillion of currency trades come due every day, in two currencies across two clocks. One little-known New York bank, CLS, locks the two halves together for 18 currencies, Singapore's among them. Yet only about a third of the market settles that safely.",
      summary: "Herstatt risk, payment-versus-payment, and the $1.4tn a day with no safeguard",
      thumb: "../images/thumbs/cls.svg",
      stats: [
        { big: "$14tn+", text: "Gross FX obligations coming due on an average day in April 2025 (BIS)." },
        { big: "36%", text: "Share settled payment-versus-payment, the lock where both legs happen together or not at all (BIS)." },
        { big: "$1.4tn", text: "A day settled gross with no safeguard, about 10% of the total (BIS)." },
        { big: "18", text: "Currencies CLS settles, using an account at each currency's central bank. The Singapore dollar has been one since 2003 (CLS; Wikipedia)." }
      ],
      chain: [
        { step: "The settlement bank", companies: ["cls"] }
      ]
    },
    {
      id: "iodine",
      href: "explainers/iodine.html",
      title: "The Crystal Behind Your Scan and Your Screen: Who Controls the World's Iodine",
      short: "The crystal behind your scan and your screen",
      kicker: "Explainer",
      topic: "Iodine",
      category: "Commodities",
      date: "2026-11-21",
      readMins: 11,
      dek: "Iodine goes into CT-scan dye and the films inside LCD screens. About two-thirds of it comes from one Chilean desert, one company says it sells about 37% of the world's supply, and the price has more than tripled since 2017.",
      summary: "A hidden element, three source areas, and a price that rose 3.5 times",
      thumb: "../images/photos/iodine-humberstone.jpg",
      stats: [
        { big: "~2/3", text: "Share of world iodine produced in Chile, excluding the US (USGS, 2025)." },
        { big: "37%", text: "Share of global iodine sales SQM estimates for itself in 2024; five Chilean firms about 60% (SQM)." },
        { big: "37%", text: "Share of iodine demand going into X-ray contrast media; LCD and LED screens about 13% (SQM estimates)." },
        { big: "3.5x", text: "US import price, from US$19.55 a kilogram in 2017 to an estimated US$68 in 2025 (USGS)." }
      ],
      chain: [
        { step: "Chilean caliche producers", companies: ["sqm", "cosayach", "acfminera"] },
        { step: "Japanese brine producers", companies: ["ise", "godoshigen", "inpex"] }
      ]
    },
    {
      id: "bond-market",
      href: "explainers/bond-market.html",
      title: "One Seesaw, Two Fears: How the Fed Uses the Bond Market",
      short: "One seesaw, two fears",
      kicker: "Explainer",
      topic: "Central banking",
      category: "Market infrastructure",
      date: "2026-11-21",
      readMins: 10,
      dek: "The Fed aims for 2% inflation. Afraid of a slump in 2020, it pushed bond prices up and yields down; afraid of inflation in 2022–23, it did the reverse. One price-yield seesaw explains both.",
      summary: "The price-yield seesaw, QE and QT, and the 2020–2023 rate cycle",
      thumb: "../images/thumbs/bond-market.svg",
      stats: [
        { big: "0.52%", text: "Record-low 10-year US Treasury yield, 4 August 2020, after the Fed cut to near zero and bought bonds (US Treasury)." },
        { big: "9.1%", text: "US inflation in June 2022, the fastest since 1981 (Bureau of Labor Statistics)." },
        { big: "5.5%", text: "Top of the Fed's target range by July 2023, after eleven rate rises from March 2022 (Federal Reserve)." },
        { big: "4.98%", text: "10-year yield peak on 19 October 2023, as bond prices fell (US Treasury)." }
      ],
      // About public institutions (the Fed, the US Treasury), which are not private
      // companies, so this explainer contributes nothing to the company map.
      chain: []
    },
    {
      id: "govt-bonds",
      href: "explainers/govt-bonds.html",
      title: "Lending to Governments: US Treasuries vs Singapore's Bonds",
      short: "Lending to governments",
      kicker: "Explainer",
      topic: "Government debt",
      category: "Market infrastructure",
      date: "2026-11-22",
      readMins: 13,
      dek: "A bond is a loan you make to a government. The US borrows to spend and now pays more interest than it spends on defence. Singapore borrows more, relative to its economy, yet almost none of it funds spending. Two countries, two very different reasons to issue debt.",
      summary: "T-Bills, bonds and SSBs, and why the US and Singapore borrow for opposite reasons",
      thumb: "../images/thumbs/govt-bonds.svg",
      stats: [
        { big: "$963B", text: "US interest on the debt in the first ten months of fiscal 2026, more than the $763B spent on defence (CBO)." },
        { big: "$40.1T", text: "US public debt outstanding; the largest foreign holders are Japan, the UK and China (US Treasury)." },
        { big: "172%", text: "Singapore's government debt-to-GDP, yet about 99% is issued to build markets and reserves, not to fund spending." },
        { big: "S$500", text: "Minimum to buy a Singapore Savings Bond, which you can redeem any month with no penalty." }
      ],
      // About governments and their treasuries/central banks, not private
      // companies, so this explainer contributes nothing to the company map.
      chain: []
    },
    {
      id: "stablecoins",
      href: "explainers/stablecoins.html",
      title: "Keeping a Coin Worth a Dollar: How Stablecoins Hold (and Lose) Their Peg",
      short: "Keeping a coin worth $1",
      kicker: "Explainer",
      topic: "Crypto",
      category: "Crypto",
      date: "2026-11-23",
      readMins: 11,
      dek: "A stablecoin promises to be worth one dollar. Some hold that promise with cash in a bank, some with crypto locked in a contract, and some with nothing but code and confidence. The last kind wiped out about $40 billion in three days. Here's what keeps a dollar a dollar, and what breaks it.",
      summary: "Fiat-backed, crypto-backed and algorithmic coins, the Terra collapse, and Bitcoin, Ether and STRC",
      thumb: "../images/thumbs/stablecoins.svg",
      stats: [
        { big: "1:1", text: "What a fiat-backed coin like USDC promises: one dollar of cash or reserves for each token." },
        { big: "~$40B", text: "Value erased when the algorithmic stablecoin TerraUSD and its sister token LUNA collapsed in May 2022." },
        { big: "2x", text: "Rough collateral a crypto-backed coin like BOLD holds: lock ~$2,000 of ETH to borrow $1,000." },
        { big: "11.5%", text: "Advertised annual dividend on Strategy's STRC, paid while it uses proceeds to buy Bitcoin." }
      ],
      chain: [
        { step: "Fiat-backed stablecoins", companies: ["tether", "circle"] },
        { step: "Crypto-backed stablecoins", companies: ["liquity"] },
        { step: "Algorithmic stablecoins", companies: ["terraform"] },
        { step: "Bitcoin-treasury instruments", companies: ["strategy"] }
      ]
    },
    {
      id: "chip-share",
      href: "explainers/chip-share.html",
      title: "Three Companies, One Industry: AMD vs Intel vs Nvidia",
      short: "AMD vs Intel vs Nvidia",
      kicker: "Explainer",
      topic: "Semiconductors",
      category: "Chips & hardware",
      date: "2026-11-24",
      readMins: 10,
      dek: "Intel once owned the processor. Today the fight splits across different markets: server and PC chips, AI accelerators, gaming graphics and embedded. In each, the leader is different. Here is who holds what, and how it got that way.",
      summary: "Market share across data centre, client, gaming and embedded, and how the lead changed hands",
      thumb: "../images/thumbs/chip-share.svg",
      stats: [
        { big: "35.5%", text: "AMD's share of x86 server CPU units in Q3 2026, a record, up from 27.8% a year earlier (Mercury Research)." },
        { big: "~75–81%", text: "Nvidia's share of data-centre AI accelerator revenue; AMD about 5–7%, custom ASICs 12–15%." },
        { big: "~90%", text: "Nvidia's share of discrete desktop graphics-card shipments; AMD about 8%, Intel about 2% (Jon Peddie)." },
        { big: "0.8% → 35.5%", text: "AMD's share of x86 server CPUs shipped, end of 2017 to Q3 2026 (Mercury Research)." }
      ],
      chain: [
        { step: "Data centre: server CPUs & AI GPUs", companies: ["amd", "intel", "nvidia"] },
        { step: "Client PCs: desktop & laptop CPUs", companies: ["amd", "intel"] },
        { step: "Gaming: GPUs, consoles & handhelds", companies: ["amd", "intel", "nvidia"] },
        { step: "Embedded: FPGAs & adaptive SoCs", companies: ["amd"] }
      ]
    },
    {
      id: "derivatives",
      href: "explainers/derivatives.html",
      title: "Hedge or Bet? How Derivatives Work",
      short: "How derivatives work",
      kicker: "Explainer",
      topic: "Derivatives",
      category: "Market infrastructure",
      date: "2026-11-23",
      readMins: 15,
      dek: "A derivative is a contract whose value comes from something else: a price, a rate, an index. Farmers and airlines use them to lock in costs; speculators use them to bet with borrowed size, or to bet that a price will fall. In 2002 Warren Buffett called them \"financial weapons of mass destruction.\" Here is what they are, why they are useful, and how the same tools helped blow up LTCM, AIG and the 2008 crisis.",
      summary: "Futures, options and swaps, hedging versus speculation, and why Buffett warned about them",
      thumb: "../images/thumbs/derivatives.svg",
      stats: [
        { big: "3", text: "Main building blocks: futures (fix a price now for a trade later), options (the right but not the duty to trade), and swaps (exchange one cash-flow stream for another)." },
        { big: "2002", text: "Year Warren Buffett called derivatives \"financial weapons of mass destruction\" in Berkshire Hathaway's annual letter." },
        { big: "$3.6B", text: "Rescue arranged for the hedge fund Long-Term Capital Management in 1998 after its derivative bets unwound." },
        { big: "$182B", text: "US government support committed to insurer AIG in 2008, much of it tied to credit-default-swap guarantees it couldn't cover." }
      ],
      // A concept explainer about market infrastructure, not a company profile,
      // so it has no country link and contributes nothing to the company map.
      chain: []
    },
    {
      id: "japan-bubble",
      href: "explainers/japan-bubble.html",
      title: "The Biggest Bubble in History: Japan's Lost Decades",
      short: "Japan's lost decades",
      kicker: "Explainer",
      topic: "Asset bubbles",
      category: "Economic history",
      date: "2026-11-24",
      readMins: 22,
      dek: "By 1989 Japan was the world's second-largest economy, home to 32 of the 50 biggest companies, with land under Tokyo's Imperial Palace said to be worth more than all of California. Then the bubble burst. Here is how post-war Japan rose so fast, how a feedback loop between land and shares inflated the biggest asset bubble in history, and why the fall became two lost decades.",
      summary: "The post-war miracle, the Plaza Accord, the land-and-share feedback loop, the burst, zombie loans and QE",
      thumb: "../images/thumbs/japan-bubble.svg",
      stats: [
        { big: "38,915", text: "The Nikkei 225's peak, reached at the end of December 1989. One broker predicted it would hit 80,000 by 1995; instead it fell about 60% by 1992." },
        { big: "+5,000%", text: "Rise in Japanese land prices from 1956 to 1986, falling in only one of those years, on a myth that land could only go up." },
        { big: "360 → ~120", text: "Yen per US dollar: the post-war fixed rate, and roughly where it went after the 1985 Plaza Accord, which doubled the price of Japanese exports." },
        { big: "~0.8%", text: "Japan's average annual real growth across the two lost decades, down from around 10% a year during the post-war miracle." }
      ],
      // An economic-history explainer about one country, linked to Japan on the
      // country map. It profiles no single company, so it adds nothing to the
      // company map (companies like Sony and Toyota appear only as examples).
      chain: []
    },
    {
      id: "seigniorage",
      href: "explainers/seigniorage.html",
      title: "The Lord's Cut: How Seigniorage Lets Money-Makers Profit",
      short: "The profit in making money",
      kicker: "Explainer",
      topic: "Seigniorage",
      category: "Market infrastructure",
      date: "2026-11-23",
      readMins: 13,
      dek: "Make a dollar for a few cents and spend it at face value, and you keep the difference. That gap is seigniorage, the oldest profit in finance. Medieval lords took it by minting coins and quietly shaving the silver out of them. Today a government, a bank and a stablecoin issuer each take a version of it. Here is how the same trick has worked from the mint to the blockchain.",
      summary: "The profit from issuing money, from coin debasement to central banks, bank deposits, stablecoins and CBDCs",
      thumb: "../images/thumbs/seigniorage.svg",
      stats: [
        { big: "~9¢", text: "Rough cost to the US to print a $100 note; the issuer captures almost the entire $100 of face value as seigniorage (Federal Reserve)." },
        { big: "98% → 2%", text: "Silver content of the Roman denarius from Augustus to the late third century, as emperors debased the coin to fund spending." },
        { big: "$76B", text: "Profit the Federal Reserve remitted to the US Treasury in 2021, largely interest on the assets behind the money it issued." },
        { big: "~$13B", text: "Tether's reported 2024 profit, earned by holding US Treasuries against the USDT it issues and keeping the yield." }
      ],
      // A concept explainer about how money issuers profit, from minting to
      // stablecoins. Not a company or single-country profile: no country link,
      // and nothing added to the company map.
      chain: []
    },
    {
      id: "asian-crisis",
      href: "explainers/asian-crisis.html",
      title: "The Domino Year: How the 1997 Asian Financial Crisis Spread",
      short: "The 1997 Asian crisis",
      kicker: "Explainer",
      topic: "Financial crises",
      category: "Economic history",
      date: "2026-11-23",
      readMins: 15,
      dek: "In July 1997 Thailand ran out of dollars defending its currency and let the baht float. It fell, and the panic jumped from one Asian economy to the next: Indonesia, Malaysia, the Philippines, then South Korea, in months. The IMF arrived with the largest rescues in its history and conditions that still divide economists. Here is how the dominoes fell, and what the bailouts did.",
      summary: "The baht's collapse, the contagion across Asia, the record IMF bailouts and their conditions, and Malaysia's different path",
      thumb: "../images/thumbs/asian-crisis.svg",
      stats: [
        { big: "Jul 2 1997", text: "The day Thailand abandoned its dollar peg and let the baht float, after burning through reserves defending it. The crisis spread from there." },
        { big: "~80%", text: "How far Indonesia's rupiah fell against the dollar at the depth of the crisis, wiping out companies that had borrowed in dollars." },
        { big: "~$58B", text: "South Korea's IMF-led rescue in December 1997, the largest in the Fund's history to that point." },
        { big: "4 phases", text: "The IMF's own split of the contagion: the lead-up in Thailand, the first spillover, the deepening across the ASEAN-4, and the spread to Korea and beyond." }
      ],
      // A regional economic-history explainer. Linked on the country map to the
      // economies deeply involved; it profiles no single company, so it adds
      // nothing to the company map.
      chain: []
    },
    {
      id: "three-kingdoms",
      href: "explainers/three-kingdoms.html",
      title: "Three Kingdoms: How the Han Empire Broke Apart, 184–280",
      short: "The Three Kingdoms",
      kicker: "Explainer",
      topic: "Three Kingdoms",
      category: "History",
      date: "2026-11-23",
      readMins: 30,
      dek: "In 184 a religious rising shook the Han empire, and the generals who put it down never gave their armies back. For the next century they and their heirs fought over China until three states were left: Wei, Shu and Wu. A scrolling map of the borders, and one life followed through it: Cao Cao, Liu Bei, Sun Quan, Zhuge Liang, Guan Yu or Sima Yi.",
      summary: "A scrolling map of China from the Yellow Turbans to Jin's reunification, with six lives to follow through it",
      thumb: "../images/thumbs/three-kingdoms.svg",
      stats: [
        { big: "184", text: "The Yellow Turban rising. The generals raised to crush it outlasted the Han dynasty itself." },
        { big: "208", text: "Red Cliffs, where Sun Quan and Liu Bei burned Cao Cao's fleet and kept China divided for another 72 years." },
        { big: "3", text: "Emperors at once by 229: Wei in the north, Shu in the west and Wu in the south-east." },
        { big: "280", text: "The year Jin, the dynasty of Sima Yi's family, reunited China. None of the three founders' houses won." }
      ],
      // A history explainer about China. Linked on the country map to China;
      // it profiles no company, so it adds nothing to the company map.
      chain: []
    },
    {
      id: "inference",
      href: "explainers/inference.html",
      title: "What Happens When You Press Send: Inside an AI Answer",
      short: "Inside an AI answer",
      kicker: "Explainer",
      topic: "AI infrastructure",
      category: "Chips & hardware",
      date: "2026-11-24",
      readMins: 18,
      dek: "Every chatbot reply is a short trip through a data centre: tokenised, routed, batched, read in one burst and written one token at a time. Follow one message along that path, see why mixture-of-experts models change the arithmetic, and why Groq and Taalas bet on opposite chips to make it faster.",
      summary: "Prefill and decode, dense versus mixture-of-experts, and three places to keep a model's weights",
      thumb: "../images/thumbs/inference.svg",
      stats: [
        { big: "70 GB", text: "Read from memory for every token a 70-billion-weight model writes, at one byte per weight." },
        { big: "37B of 671B", text: "Weights DeepSeek-V3 actually uses per token: the memory of a giant, the arithmetic of a mid-sized model." },
        { big: "230 MB", text: "On-chip memory in Groq's first-generation chip, so its 2023 Llama 2 70B demo reportedly used 576 chips." },
        { big: "~17,000", text: "Tokens a second Taalas claims for one user on its HC1, a chip with one model built into it (testers measured 15,000–16,000)." }
      ],
      chain: [
        { step: "Model makers", companies: ["meta", "mistral", "deepseek"] },
        { step: "GPUs with HBM", companies: ["nvidia", "amd"] },
        { step: "Memory-first inference chips", companies: ["groq", "taalas"] }
      ]
    },
    {
      id: "forex",
      href: "explainers/forex.html",
      title: "The $9.6 Trillion Market: How Forex Works",
      short: "How the forex market works",
      kicker: "Explainer",
      topic: "Foreign exchange",
      category: "Market infrastructure",
      date: "2026-11-24",
      readMins: 14,
      dek: "Every day about $9.6 trillion of currencies changes hands, more than any other market. Most of it is banks and funds you never see; a sliver is people at home trading with borrowed money. Here is who trades forex, how to read a currency pair, why leverage pulls traders in, and what happens when a currency breaks.",
      summary: "Who trades currencies, how pairs, pips and leverage work, broken pegs from 1992 to 2015, and reading retail sentiment",
      thumb: "../images/thumbs/forex.svg",
      stats: [
        { big: "$9.6T", text: "Average daily foreign-exchange turnover in April 2025, up 28% in three years (BIS Triennial Survey)." },
        { big: "89%", text: "Share of all currency trades with the US dollar on one side, the market's vehicle currency (BIS, 2025)." },
        { big: "11.8%", text: "Singapore's share of global forex turnover in 2025, up from 9.5% in 2022; London leads with 38%." },
        { big: "74–89%", text: "Share of retail accounts that typically lost money trading leveraged products, as found by EU regulator ESMA in 2018." }
      ],
      // A market explainer, not a company or country profile: no company chain.
      chain: []
    },
    {
      id: "risk-ladder",
      href: "explainers/risk-ladder.html",
      title: "The Saver's Ladder: From Fixed Deposits to Stocks",
      short: "Where savings can go",
      kicker: "Explainer",
      topic: "Saving and investing",
      category: "Personal finance",
      date: "2026-11-25",
      readMins: 12,
      dek: "A fixed deposit, a Singapore Savings Bond, a corporate bond, an ETF and a single stock are all places to park the same dollar. Each step up offers more expected return and asks you to accept more ways to lose. Here is what you own on each rung, who promises what, and what 125 years of history say about the climb.",
      summary: "Cash, fixed deposits, SSBs and T-bills, corporate bonds, ETFs and stocks: return, risk and liquidity on each rung",
      thumb: "../images/thumbs/risk-ladder.svg",
      stats: [
        { big: "S$100k", text: "Deposit insurance per depositor per bank in Singapore since April 2024, up from S$75,000 (SDIC)." },
        { big: "5.2%", text: "Annual return above inflation on world stocks, 1900–2024, against 1.7% for bonds and 0.5% for bills (Dimson, Marsh and Staunton)." },
        { big: "4%", text: "Share of US stocks that produced all of the market's net gain over Treasury bills, 1926–2016 (Bessembinder)." },
        { big: "34,000", text: "Mostly retail investors holding about S$900 million of Hyflux perpetuals and preference shares when it collapsed in 2018." }
      ],
      // A personal-finance concept explainer: no company chain or country link.
      chain: []
    },
    {
      id: "index-weights",
      href: "explainers/index-weights.html",
      title: "Who Gets the Biggest Slice? How Stock Indexes Weight Companies",
      short: "How indexes weight companies",
      kicker: "Explainer",
      topic: "Stock indexes",
      category: "Market infrastructure",
      date: "2026-11-25",
      readMins: 10,
      dek: "The S&P 500, the Dow and an equal-weight fund can hold the same companies in very different amounts, because each uses a different rule for how much each company counts. Here are the three rules, what they do to your money, and why a stock split can change a company's place in the Dow.",
      summary: "Market-cap, equal and price weighting: how the S&P 500, the Dow and the Nikkei decide how much each company counts",
      thumb: "../images/thumbs/index-weights.svg",
      stats: [
        { big: "40%", text: "Share of the S&P 500 in its ten largest companies in 2025, a level S&P says was last seen in the mid-1960s." },
        { big: "0.2%", text: "Weight of each company in the S&P 500 Equal Weight Index at every quarterly rebalance." },
        { big: "~6 pts", text: "How far the Dow moves for every $1 change in any member's share price, whatever the company's size." },
        { big: "10%+", text: "Fast Retailing's weight in the price-weighted Nikkei 225 before Nikkei began capping it." }
      ],
      // A market-structure explainer, paired with buybacks: no company chain.
      chain: []
    },
    {
      id: "buybacks",
      href: "explainers/buybacks.html",
      title: "Shrinking the Pie: How Stock Buybacks Work",
      short: "How stock buybacks work",
      kicker: "Explainer",
      topic: "Stock buybacks",
      category: "Market infrastructure",
      date: "2026-11-25",
      readMins: 11,
      dek: "When a company buys back its own shares, it isn't placing one giant order. It buys slowly, through a broker, only from people who choose to sell, under rules that cap how much it can buy each day, and it can stop whenever it likes.",
      summary: "How companies buy back shares, the SEC rule that paces them, blackout windows, and why a buyback is a plan, not a promise",
      thumb: "../images/thumbs/buybacks.svg",
      stats: [
        { big: "$942.5B", text: "S&P 500 buybacks in 2024, a calendar-year record (S&P Dow Jones Indices)." },
        { big: "$110B", text: "Apple's 2024 buyback authorisation, the largest in US history." },
        { big: "25%", text: "Share of average daily trading volume a company can buy each day under the SEC's Rule 10b-18 safe harbour." },
        { big: "80%+", text: "S&P 500 companies estimated to be in a buyback blackout in April 2024 (Deutsche Bank)." }
      ],
      // A market-structure explainer, paired with index-weights: no company chain.
      chain: []
    },
    {
      id: "valuation",
      href: "explainers/valuation.html",
      title: "What Is a Company Worth? Reading P/E, EV and EBITDA",
      short: "What is a company worth?",
      kicker: "Explainer",
      topic: "Valuation",
      category: "Personal finance",
      date: "2026-11-25",
      readMins: 14,
      dek: "A share price on its own says almost nothing. Valuation ratios turn a price into a comparison: what you pay for each dollar of sales, profit or cash. Here is what each common ratio measures, when to use which, and where the numbers come from.",
      summary: "Market cap, enterprise value, P/E, forward P/E, PEG, EV/Revenue and EV/EBITDA, and the reports the numbers come from",
      thumb: "../images/thumbs/valuation.svg",
      stats: [
        { big: "22×", text: "The S&P 500's price against forecast earnings at the end of 2025, above its 10-year average of about 18.5 (FactSet)." },
        { big: "15.7×", text: "US semiconductor companies' enterprise value against revenue, January 2026 (Damodaran)." },
        { big: "$65B", text: "Enterprise value of a $50B company with $20B of debt and $5B of cash: the takeover price." },
        { big: "PEG 1", text: "A P/E of 40 with 40% expected growth: often read as fairly valued despite the high P/E." }
      ],
      // A personal-finance concept explainer: no company chain or country link.
      chain: []
    },
    {
      id: "schacht",
      href: "explainers/schacht.html",
      title: "The Dark Wizard: How Hjalmar Schacht Paid for Hitler's Rearmament",
      short: "The dark wizard",
      kicker: "Explainer",
      topic: "Germany, 1914–1970",
      category: "Economic history",
      date: "2026-11-25",
      readMins: 16,
      dek: "In 1933 six million Germans were out of work. By 1939 unemployment had all but vanished and Hitler was parading a new army, built by a country short of gold, oil and rubber. Much of the financing was engineered by one central banker, Hjalmar Schacht. Here is how the tricks worked, what they hid, and what they cost.",
      summary: "Weimar hyperinflation and austerity, the hidden Mefo bills, and the controls that paid for Nazi rearmament",
      thumb: "../images/thumbs/schacht.svg",
      stats: [
        { big: "~6M", text: "Registered unemployed in Germany at the 1932–33 peak, about 30% of the workforce." },
        { big: "4.2T", text: "Paper marks to the US dollar at the height of the 1923 hyperinflation." },
        { big: "12bn RM", text: "Mefo bills outstanding by 1938: rearmament financed through a shell company, off the budget." },
        { big: "941M RM", text: "Collected through the Reich Flight Tax, mostly from Jewish Germans forced to emigrate." }
      ],
      // An economic-history explainer about one country; profiles no company.
      chain: []
    },
    {
      id: "chart-reading",
      href: "explainers/chart-reading.html",
      title: "Reading the Squiggles: How Traders Read a Price Chart",
      short: "Reading the squiggles",
      kicker: "Explainer",
      topic: "Technical analysis",
      category: "Personal finance",
      date: "2026-11-25",
      readMins: 16,
      dek: "Candlesticks, Point and Figure, Kagi and Renko charts, golden and death crosses, RSI, MACD and a dozen other momentum studies: what technical analysts look at, how each tool is built, and what the evidence says about whether any of it works.",
      summary: "Four chart types, moving-average crosses, RSI, MACD and fifteen momentum studies, and the evidence on whether they work",
      thumb: "../images/thumbs/chart-reading.svg",
      stats: [
        { big: "50 / 200", text: "The moving averages behind the golden cross (50-day rises above the 200-day) and the death cross (it falls below)." },
        { big: "70 / 30", text: "The RSI levels conventionally read as overbought and oversold." },
        { big: "1897–1986", text: "The Dow history on which simple moving-average rules beat cash in a famous 1992 study; later work found the edge faded after costs." },
        { big: "15", text: "Common momentum studies, grouped into oscillators, moving-average tools, money-flow indicators and bands." }
      ],
      // A personal-finance concept explainer: no company chain or country link.
      chain: []
    },
    {
      id: "chu-han",
      href: "explainers/chu-han.html",
      title: "Chu and Han: From the First Emperor’s Death to Empress Lü’s, 210–180 BC",
      short: "Chu and Han",
      kicker: "Explainer",
      topic: "Chu–Han Contention",
      category: "History",
      date: "2026-11-26",
      readMins: 30,
      dek: "In 210 BC the First Emperor of Qin died on the road, and his empire outlived him by three years. Then came the war between Xiang Yu and Liu Bang, the purge of the generals who won it, and fifteen years of Empress Lü. A scrolling map, year by year, and one life followed through it: Liu Bang, Lü Zhi, Zhang Liang, Han Xin, Xiang Yu or Fan Zeng.",
      summary: "A scrolling map of China from the fall of Qin through the Chu–Han war to Empress Lü's death, with six lives to follow",
      thumb: "../images/thumbs/chu-han.svg",
      stats: [
        { big: "3 years", text: "From the First Emperor's death in 210 BC to the surrender of Qin to Liu Bang." },
        { big: "18", text: "Kingdoms Xiang Yu carved the empire into in 206 BC. They were at war within months." },
        { big: "7 of 8", text: "Kings outside the Liu family who were dead, exiled or in revolt within seven years of Han's founding." },
        { big: "15 years", text: "Empress Lü's time in power, 195–180 BC. Her clan was wiped out within two months of her death." }
      ],
      // A history explainer about China. It profiles no company, so it adds nothing to the company map.
      chain: []
    },
    {
      id: "anthropic-story",
      href: "explainers/anthropic-story.html",
      title: "The Safety Lab That Became a Juggernaut: The Anthropic Story",
      short: "The Anthropic story",
      kicker: "Explainer",
      topic: "Anthropic",
      category: "AI & capital",
      date: "2026-11-27",
      readMins: 19,
      dek: "In late 2020 seven researchers walked out of OpenAI. Six years later the company they founded is worth about $1.5 trillion and has fought the Pentagon in court. How Anthropic got there, where the accounts of its rise disagree, and the strongest case its critics make.",
      summary: "From the OpenAI split to the IPO: Constitutional AI, FTX, Claude Code, the Pentagon standoff, and the critics' case",
      thumb: "../images/thumbs/anthropic-story.svg",
      stats: [
        { big: "7", text: "Former OpenAI staff who founded Anthropic in 2021, led by siblings Dario and Daniela Amodei." },
        { big: "$2.5B", text: "Claude Code's annualised revenue by February 2026, about a year after its preview." },
        { big: "$974M", text: "Anthropic's first quarterly operating profit, in Q2 2026, per its IPO filing." },
        { big: "$1.5T", text: "Fully diluted value at the $83 IPO price in November 2026." }
      ],
      chain: [
        { step: "Where the founders came from", companies: ["openai"] },
        { step: "Cloud investors", companies: ["amazon", "google"] },
        { step: "Defence partner", companies: ["palantir"] },
        { step: "Accused of distillation", companies: ["deepseek", "moonshot", "minimax"] },
        { step: "The company", companies: ["anthropic"] }
      ]
    },
    {
      id: "short-selling",
      href: "explainers/short-selling.html",
      title: "Betting on a Fall: How Short Selling Works",
      short: "How short selling works",
      kicker: "Explainer",
      topic: "Short selling",
      category: "Market infrastructure",
      date: "2026-11-28",
      readMins: 15,
      dek: "Most investors make money when prices rise. Short sellers borrow shares, sell them, and hope to buy them back cheaper. They're blamed when markets fall and, now and then, they're the first to spot a fraud. How shorting works, who lends the shares, how to read the numbers, and why a crowded short can blow up.",
      summary: "Borrow, sell, buy back: lopsided risk, securities lending, days to cover, the VW and GameStop squeezes, activist shorts and bans",
      thumb: "../images/thumbs/short-selling.svg",
      stats: [
        { big: "100%", text: "The most a short seller can make, if the company goes to zero. The possible loss has no ceiling." },
        { big: "€1,000+", text: "Volkswagen's share price on 28 October 2008, up from €211 the Friday before, as short sellers scrambled to buy." },
        { big: "53%", text: "Melvin Capital's loss in January 2021, when GameStop's shares were squeezed." },
        { big: "799", text: "Financial companies whose shares the SEC barred from short selling in September 2008." }
      ],
      // A concept explainer about markets, not a company profile, so it has no chain.
      chain: []
    },
    {
      id: "bank-run",
      href: "explainers/bank-run.html",
      title: "The Rumour That Emptied a Bank: How Bank Runs Work",
      short: "How bank runs work",
      kicker: "Explainer",
      topic: "Bank runs",
      category: "Market infrastructure",
      date: "2026-11-28",
      readMins: 16,
      dek: "In December 1973 a schoolgirl's joke on a Japanese train sent thousands of people to queue outside a healthy bank. How banks lend out most of what you deposit, why a cash shortage can turn into a collapse, and the tools governments use to keep the queues away.",
      summary: "Fractional-reserve banking, liquidity versus solvency, Toyokawa, Northern Rock, SVB and Credit Suisse, and deposit insurance",
      thumb: "../images/thumbs/bank-run.svg",
      stats: [
        { big: "5 days", text: "From a joke on a train to queues outside Toyokawa Shinkin Bank in December 1973. Nothing was wrong with the bank." },
        { big: "$42B", text: "Deposits withdrawn from Silicon Valley Bank on 9 March 2023, the day before it was closed." },
        { big: "9,000", text: "US banks that suspended operations in the panics of 1930 to 1933, before deposit insurance." },
        { big: "S$100K", text: "Singapore's deposit insurance cover per depositor per bank, from April 2024." }
      ],
      // A mechanism explainer with no single geography, so no chain and no country.
      chain: []
    },
    {
      id: "greece-crisis",
      href: "explainers/greece-crisis.html",
      title: "The Debt That Nearly Broke the Euro: Greece's Crisis",
      short: "Greece's debt crisis",
      kicker: "Explainer",
      topic: "Greece",
      category: "Economic history",
      date: "2026-11-28",
      readMins: 17,
      dek: "In 2001 Greece squeezed into the euro. Eight years later a new government admitted the budget figures had been wrong. How Greece got in, what it hid, why three bailouts and years of austerity left its debt higher than before, and what the crisis says about sharing a currency.",
      summary: "Euro entry, the Goldman swaps, the 2009 reveal, three bailouts and austerity, the 2015 showdown, and the lessons",
      thumb: "../images/thumbs/greece-crisis.svg",
      stats: [
        { big: "15.4%", text: "Greece's 2009 budget deficit as a share of GDP on Eurostat's revised figures. The outgoing government had forecast 3.7%." },
        { big: "−27%", text: "Fall in Greece's real GDP from 2008 to 2013." },
        { big: "27.8%", text: "Greek unemployment in 2013, and 59% among under-25s." },
        { big: "€107B", text: "Debt written off by private bondholders in 2012, in the largest restructuring of government bonds held by private investors." }
      ],
      chain: []
    },
    {
      id: "enron",
      href: "explainers/enron.html",
      title: "Ask Why: The Rise and Fall of Enron",
      short: "The fall of Enron",
      kicker: "Explainer",
      topic: "Enron",
      category: "Economic history",
      date: "2026-11-28",
      readMins: 18,
      dek: "For six years running, Fortune named Enron America's most innovative company. In 2001 it went bankrupt and took its auditor down with it. How a pipeline company turned into a trading house, booked profits it hadn't earned, hid losses in its finance chief's partnerships, and fell apart when people finally asked.",
      summary: "Mark-to-market accounting, Fastow's partnerships, California, the last year of 2001, and what happened to Lay, Skilling, Fastow and Andersen",
      thumb: "../images/thumbs/enron.svg",
      stats: [
        { big: "$101B", text: "Revenue Enron reported for 2000, seventh in the Fortune 500, swollen by counting the full value of its trades." },
        { big: "$586M", text: "Profits Enron erased from its 1997–2000 results when it restated them on 8 November 2001." },
        { big: "$63.4B", text: "Assets at Enron's bankruptcy on 2 December 2001, then the largest in US history." },
        { big: "24 yrs", text: "Jeffrey Skilling's original prison sentence, cut to 14 in 2013. He was released in 2019." }
      ],
      chain: [
        { step: "The company", companies: ["enron"] },
        { step: "Its auditor", companies: ["andersen"] }
      ]
    },
    {
      id: "bond-pricing",
      href: "explainers/bond-pricing.html",
      title: "What's a Bond Worth? How Bond Prices and Yields Work",
      short: "How bonds are priced",
      kicker: "Explainer",
      topic: "Bonds",
      category: "Market infrastructure",
      date: "2026-11-28",
      readMins: 18,
      dek: "A bond is a promise to pay fixed amounts on fixed dates. Working out what that promise is worth today explains why prices fall when rates rise, why a risk-free Treasury can lose you money, why a 9% corporate bond may not return 9%, and why some bonds swing far more than others.",
      summary: "Coupons, yield to maturity, premium and discount, pull to par, selling early, forward rates, credit risk and duration, with a calculator for each",
      thumb: "../images/thumbs/bond-pricing.svg",
      stats: [
        { big: "6 mo", text: "How often US Treasury notes and bonds pay their coupon: half the annual rate, twice a year." },
        { big: "~10%", text: "Approximate fall in a bond with a duration of 10 if yields rise by one percentage point." },
        { big: "38¢", text: "Average recovery per dollar on senior unsecured corporate bonds in 2009, against about 49¢ over 1987–2008 (Moody's)." },
        { big: "$100", text: "Where every bond's price ends up at maturity, whatever it started at: the pull to par." }
      ],
      // A concept explainer about markets, not a company profile, so it has no chain.
      chain: []
    },
    {
      id: "strange-etfs",
      href: "explainers/strange-etfs.html",
      title: "An ETF for Every Theory: The Strangest Funds",
      short: "The strangest ETFs",
      kicker: "Explainer",
      topic: "ETFs",
      category: "Personal finance",
      date: "2026-11-28",
      readMins: 17,
      dek: "ETFs began as a cheap way to own the whole market. Now there's one for almost any idea: copying Congress, backing a party, betting against a fund manager or a TV stock-picker, or trading fear itself. What's inside them, and the boring fund they're all up against.",
      summary: "VOO and VWRA, NANC and GOP, DEMZ, SARK, the Inverse Cramer ETF and VIX products, with calculators for fees, domicile, daily resets and futures roll",
      thumb: "../images/thumbs/strange-etfs.svg",
      stats: [
        { big: "0.03%", text: "VOO's yearly fee: $3 on every $10,000. The congressional-trading funds charge about 0.74%." },
        { big: "30% vs 15%", text: "US tax on dividends for a Singapore investor in a US-domiciled fund, against the treaty rate an Irish-domiciled fund pays." },
        { big: "−15%", text: "The Inverse Cramer ETF's return before it closed in February 2024, while the S&P 500 rose about 25%." },
        { big: "90%+", text: "XIV's loss in a single day, 5 February 2018, when the VIX had its biggest one-day jump on record." }
      ],
      // A concept explainer about markets, not a company profile, so it has no chain.
      chain: []
    },
    {
      id: "open-vs-closed",
      href: "explainers/open-vs-closed.html",
      title: "Open Weights, Closed Doors: Open vs Closed AI Models",
      short: "Open vs closed AI",
      kicker: "Explainer",
      topic: "AI models",
      category: "Chips & hardware",
      date: "2026-11-28",
      readMins: 11,
      dek: "Some AI labs sell answers through a locked API; others publish the model's weights for anyone to download, and many now do both. Yet almost none of those \"open\" models are open source in the way Linux is. What separates them, and when running your own beats renting.",
      summary: "Closed APIs vs open weights vs OSAID 1.0, the Elo capability gap, a rent-vs-self-host calculator, and who holds the kill switch",
      thumb: "../images/thumbs/open-vs-closed.svg",
      stats: [
        { big: "0.5% → 3.4%", text: "The Arena-leaderboard lead of the top closed model over the top open-weight one: 7 points in August 2024, 49 points by March 2026." },
        { big: "700M", text: "Monthly active user cap in Meta's Llama licence—one reason open weights are not true open source." },
        { big: "4 tiers", text: "Closed API, gated open weights, permissive weights, and OSI-compliant open source." },
        { big: "24/7 GPUs", text: "Why self-hosting costs more at low volume, beats a closed API only once traffic fills the chips, and rarely beats a hosted open-weight API." }
      ],
      chain: [
        { step: "Closed frontier APIs", companies: ["openai", "anthropic", "google"] },
        { step: "Open-weight labs", companies: ["meta", "deepseek", "alibaba", "mistral"] }
      ]
    },
    {
      id: "degree-pay",
      href: "explainers/degree-pay.html",
      title: "What a Degree Pays: NUS, NTU and SMU",
      short: "Degree pay in Singapore",
      kicker: "Explainer",
      topic: "Universities",
      category: "Personal finance",
      date: "2026-11-30",
      readMins: 11,
      dek: "Every year Singapore's universities ask their new graduates whether they found full-time work and what it pays. Put all 82 programmes from NUS, NTU and SMU on one map and you can see which degrees lead to work, which lead to pay, and which lead to neither.",
      summary: "The 2025 Graduate Employment Survey for 82 NUS, NTU and SMU programmes: an employment-versus-pay bubble map, same degree across schools, and a sortable table",
      thumb: "../images/thumbs/degree-pay.svg",
      stats: [
        { big: "S$6,400", text: "Median starting pay for NUS Computer Science, against S$6,000 at SMU and S$5,500 at NTU." },
        { big: "~90%", text: "Accountancy graduates in full-time permanent work, at a median of about S$4,350–4,375." },
        { big: "4.5%", text: "NUS Music graduates in full-time permanent jobs, though 73% were working in some form." },
        { big: "38%", text: "Share of estimated respondents in the top-right corner: at least 75.8% hired and S$4,600 a month." }
      ],
      // A survey explainer about graduates, not a company profile, so it has no chain.
      chain: []
    },
    {
      id: "warren-buffett",
      href: "explainers/warren-buffett.html",
      title: "The Long Game: Warren Buffett, Event by Event",
      short: "Warren Buffett's timeline",
      kicker: "Explainer",
      topic: "Investing",
      category: "Economic history",
      date: "2026-12-04",
      readMins: 22,
      dek: "From a first stock bought at 11 to a $1 trillion conglomerate: the life of Warren Buffett told one dated event at a time, with what a dollar in Berkshire Hathaway became at each step.",
      summary: "A scrollytelling timeline of Warren Buffett's life and career, from Omaha in 1930 to his death in December 2026, tracking $1 in Berkshire against the S&P 500 and the eleven habits behind the record",
      thumb: "../images/thumbs/warren-buffett.svg",
      stats: [
        { big: "19.7%", text: "Berkshire's compound annual gain in market value per share, 1965–2025, against 10.5% for the S&P 500 with dividends." },
        { big: "$61,000", text: "Roughly what $1 in Berkshire at the end of 1964 had become by the end of 2025; the same dollar in the S&P 500 became about $462." },
        { big: "$25M", text: "What Blue Chip Stamps, later merged into Berkshire, paid for See's Candies in 1972: Munger's case for buying wonderful businesses at fair prices." },
        { big: "96", text: "Buffett's age when he died on 1 December 2026, eleven months after Greg Abel took over as chief executive." }
      ],
      chain: [
        { step: "Holding company", companies: ["berkshire"] }
      ]
    },
    {
      id: "indonesia-rupiah",
      href: "explainers/indonesia-rupiah.html",
      title: "Counting the Zeros: Indonesia's Money and Power, 1945–2026",
      short: "Indonesia's rupiah",
      kicker: "Explainer",
      topic: "Currencies",
      category: "Economic history",
      date: "2026-12-02",
      readMins: 29,
      dek: "Indonesia has cut its banknotes in half, struck three zeros off them and watched them lose four-fifths of their value in a year. Eighty years of its economy and politics, from Sukarno's printing presses and Suharto's cronies to the 1998 collapse and the rupiah's new lows under Prabowo, told through its currency.",
      summary: "A scrollytelling history of the rupiah: the 1950 scissors, the 1959 purge, the 1965 redenomination, the New Order and KKN, the 1997–98 crisis and May riots, and the 2025–26 slide and MSCI's threat to drop Indonesia's stock market, with inflation and the exchange rate drawn as you scroll",
      thumb: "../images/thumbs/indonesia-rupiah.svg",
      stats: [
        { big: "1,000 → 1", text: "The redenomination of 13 December 1965, which struck three zeros off the rupiah and did not stop inflation." },
        { big: "1,136%", text: "Consumer price inflation in 1966 on the World Bank's annual measure, before Suharto's economists brought it near 15% by 1969." },
        { big: "2,400 → 16,800", text: "Rupiah per US dollar in July 1997 and at the crisis low of June 1998. The economy shrank 13.1% that year." },
        { big: "≈18,400", text: "Rupiah per dollar on 1 December 2026, past the 1998 low, though inflation is under 3% and growth about 5%." }
      ],
      // A country and currency history, not a company profile, so it has no chain.
      chain: []
    },
    {
      id: "halal",
      href: "explainers/halal.html",
      title: "More Than No Pork: How Food Becomes Halal, and Stays That Way",
      short: "How food becomes halal",
      kicker: "Explainer",
      topic: "Halal food",
      category: "Food & standards",
      date: "2026-12-03",
      readMins: 12,
      dek: "\u201CNo pork, no lard\u201D is where many people think halal ends. It is barely the beginning. Halal is a chain of conditions that runs from how an animal is killed, through every additive and shared fryer, to the certificate on the box. This explains how food is made halal, why avoiding pork is not enough, and how Muslims in places with no trusted certifier hold the line anyway.",
      summary: "The slaughter, the hidden ingredients and cross-contamination, certification, and keeping halal where no certifier exists",
      thumb: "../images/thumbs/halal.svg",
      stats: [
        { big: "5+", text: "Conditions for lawful slaughter (dhabihah): a permitted animal, alive and healthy, a Muslim (or, per many scholars, People of the Book) slaughterer, God\u2019s name invoked, a swift cut of the throat vessels with a sharp blade, and the blood drained." },
        { big: "60\u201380%", text: "Share of commercial gelatin derived from pigs, which is why \u201Cpork-free\u201D sweets, capsules and desserts are often still not halal." },
        { big: "3", text: "Ways halal status breaks after slaughter: haram ingredients, cross-contamination on shared equipment, and alcohol or najis in processing." },
        { big: "Check, ask, decide", text: "The practical rule many Muslims use where no trusted certifier exists: read the label, ask the maker, and avoid what stays doubtful." }
      ],
      // A concept/process explainer about a food standard, spanning many
      // countries. Not a company or single-country profile: no country link,
      // nothing added to the company map.
      chain: []
    },
    {
      id: "george-soros",
      href: "explainers/george-soros.html",
      title: "The Speculator and the Philosopher: George Soros, Event by Event",
      short: "George Soros's timeline",
      kicker: "Explainer",
      topic: "Investing",
      category: "Economic history",
      date: "2026-12-04",
      readMins: 20,
      dek: "He survived Nazi-occupied Budapest, studied philosophy under Karl Popper, then built one of the greatest records in finance by betting that markets are driven by human error, not reason. The life of George Soros told one dated event at a time, from the Quantum Fund to breaking the Bank of England to giving away $32 billion.",
      summary: "A scrollytelling timeline of George Soros's life, from 1930s Budapest through the Quantum Fund, Black Wednesday and the Asian crisis to the Open Society Foundations, with his theory of reflexivity and the method behind the trades",
      thumb: "../images/thumbs/george-soros.svg",
      stats: [
        { big: "~30%", text: "The Quantum Fund's average annual return from 1970 to 2000, one of the best long-run records in investing (commonly cited figure)." },
        { big: "$1bn", text: "Profit his fund is estimated to have made shorting the pound on Black Wednesday, 16 September 1992, the day he \u201Cbroke the Bank of England\u201D." },
        { big: "$32bn", text: "What Soros has given to the Open Society Foundations since 1984, among the largest philanthropic commitments in history." },
        { big: "1930\u2013", text: "Born in Budapest on 12 August 1930; he survived the Nazi occupation as a teenager and handed his foundations to his son Alexander in 2023." }
      ],
      // A scrollytelling biography of one investor. Not a company profile: no
      // company chain. His life spans Hungary, the UK and the US, so no single
      // country link.
      chain: []
    },
    {
      id: "ukraine-war-economy",
      href: "explainers/ukraine-war-economy.html",
      title: "The Borrowed War: Russia and Ukraine's Economies, 2022\u20132026",
      short: "The Russia\u2013Ukraine war economy",
      kicker: "Explainer",
      topic: "Russia and Ukraine",
      category: "War economics",
      date: "2026-12-02",
      readMins: 26,
      dek: "Nearly five years after Russia's full-scale invasion, the front line has barely moved since 2022 and both economies have been bent around the war. Where the fighting stands, what it costs, who pays, and why the cheapest weapon on the battlefield is a drone.",
      summary: "The war event by event from 1991 to 2026 on a pinned front-line map, following any of nine players; Russia's war boom and slowdown, Ukraine's foreign money, frozen reserves, inflation, drones, and who else is in the war",
      thumb: "../images/thumbs/ukraine-war-economy.svg",
      stats: [
        { big: "~19%", text: "Share of Ukraine held by Russia in November 2026, Crimea included, down from about 27% at the peak of its advance in March 2022." },
        { big: "\u221228.8%", text: "Fall in Ukraine's real GDP in 2022. Russia's economy shrank 1.2% that year, then grew about 4% a year in 2023 and 2024." },
        { big: "7.5%", text: "Share of Russia's GDP spent on the military in 2025, by SIPRI's estimate. Ukraine spent 40% of its GDP." },
        { big: "\u20ac90bn", text: "EU loan to Ukraine for 2026\u201327, which Ukraine repays only if Russia pays reparations." }
      ],
      // A war between two countries, not a company profile: no company chain.
      chain: []
    },
    {
      id: "taiwan-seats",
      href: "explainers/taiwan-seats.html",
      title: "Taiwan, Seat by Seat: A Map of Who Won and Why (in Chinese)",
      short: "Taiwan, seat by seat",
      kicker: "Explainer",
      topic: "Taiwan elections",
      category: "History",
      date: "2026-12-03",
      readMins: 5,
      dek: "This page is in Chinese. A map of every district legislator, mayor, presidential vote, council and township head in Taiwan, plus the 31 recall votes of 2025. Open a seat to see who won each time, what the winner stood for, and whether any source explains the result. Each explanation is graded: tested with data, an analyst's or reporter's view, or the politicians' own account.",
      summary: "An interactive map in Chinese: every result, and how good the evidence is for why each side won or lost",
      thumb: "../images/thumbs/taiwan-seats.svg",
      stats: [
        { big: "519", text: "Places to open on the map, across five kinds of election." },
        { big: "51", text: "Contests with a sourced reason for the result, out of 1,456 shown." },
        { big: "6", text: "Contests where polls, surveys or vote data test the reason given." },
        { big: "1,114", text: "Votes that decided the Kaohsiung mayor's race in 2006." }
      ],
      // A history explainer about Taiwan's elections. It profiles no company.
      chain: []
    },
    {
      id: "western-jin",
      href: "explainers/western-jin.html",
      title: "Western Jin: How China Was United and Lost Again, 265–318",
      short: "Western Jin",
      kicker: "Explainer",
      topic: "Western Jin",
      category: "History",
      date: "2026-12-08",
      readMins: 25,
      dek: "In 280 the Sima family reunited China. Thirty-six years later their dynasty had lost the north. A scrolling map of the War of the Eight Princes and the rise of the northern peoples, with fourteen lives to follow through it, all eight princes among them.",
      summary: "A scrolling map of Jin from the conquest of Wu to the fall of Chang'an, with fourteen lives to follow through it, the eight princes among them",
      thumb: "../images/thumbs/western-jin.svg",
      stats: [
        { big: "280", text: "Jin conquers Wu, and China has one ruler for the first time since the Yellow Turbans." },
        { big: "8", text: "Princes of the Sima family who fought each other for the emperor between 291 and 306. None survived it for long." },
        { big: "311", text: "Liu Yuan's Han state takes Luoyang and captures the emperor; Chang'an follows in 316." },
        { big: "589", text: "When China was next reunited, after almost three centuries of north and south." }
      ],
      // A history explainer about China, the companion to three-kingdoms. It profiles no company.
      chain: []
    },
    {
      id: "card-abroad",
      href: "explainers/card-abroad.html",
      title: "Swiping Abroad: What a Singapore Card Really Costs in the US",
      short: "Swiping abroad",
      kicker: "Explainer",
      topic: "Personal finance",
      category: "Personal finance",
      date: "2026-12-08",
      readMins: 10,
      dek: "Buy something in America with a Singapore card and somebody has to turn your Singapore dollars into US dollars. Who does it decides what you pay: about 3.25% on most bank cards, often far more if you press \u201CPay in SGD\u201D, and close to nothing on a no-fee card or a currency wallet.",
      summary: "Where the money goes when you spend US dollars on a Singapore card: bank fees, the pay-in-SGD trap, Trust, YouTrip and bank currency wallets, cash, and a calculator",
      thumb: "../images/thumbs/card-abroad.svg",
      stats: [
        { big: "3.25%", text: "What most Singapore bank cards add to a foreign-currency purchase: 1% from Visa or Mastercard, 2.25% for the bank." },
        { big: "7.6%", text: "Average markup for paying in your home currency, in one study of 1,500 card transactions." },
        { big: "0%", text: "The foreign-transaction fee on Trust cards, YouTrip and DBS or UOB currency wallets." },
        { big: "2.95%", text: "Net cost of US spending on the DBS Live Fresh Student Card: a 3.25% fee, 0.3% back." }
      ],
      // A consumer-payments explainer for Singapore card holders. It compares card products but
      // profiles no company, so nothing is added to the company map.
      chain: []
    },
    {
      id: "china-capacity",
      href: "explainers/china-capacity.html",
      title: "The Machine That Built Too Much: China's Economy, Event by Event",
      short: "China's overcapacity",
      kicker: "Explainer",
      topic: "China's economy",
      category: "Economic history",
      date: "2026-12-08",
      readMins: 24,
      dek: "For thirty years the same system turned China from one of the world's poorest countries into its biggest manufacturer. Since 2008 it has kept building, and now it builds more than its own people buy. China's economy from 1978 to 2026, one event at a time, with a toy island of car factories as a guide.",
      summary: "A scrollytelling timeline of China's economy from reform and opening to the 2020s price wars, with an island model of why the growth machine now overbuilds",
      thumb: "../images/thumbs/china-capacity.svg",
      stats: [
        { big: "2.8%\u21920.7%", text: "China's yearly productivity growth in the decade before 2008 and from 2009 to 2018, by one World Bank estimate." },
        { big: "46%", text: "Investment's share of China's GDP in 2010\u201311, its highest on record. Households got about 35%." },
        { big: "\u221221.6%", text: "Fall in property development investment in January\u2013October 2026." },
        { big: "66.2%", text: "How much of its capacity China's car industry used in the third quarter of 2026." }
      ],
      // A history of China's economy and the research on its overcapacity. Profiles no company.
      chain: []
    },
    {
      id: "chip-direction",
      href: "explainers/chip-direction.html",
      title: "Where the Semiconductor Industry Is Heading",
      short: "Where chips are heading",
      kicker: "Explainer",
      topic: "Semiconductors",
      category: "Chips & hardware",
      date: "2026-12-10",
      readMins: 30,
      dek: "From standalone processors to AI factories, custom silicon, advanced packaging and full-stack computing platforms. How CPUs, GPUs, accelerators, memory, packaging, networking and software fit together, and where the moats and bottlenecks are forming.",
      summary: "An interactive framework: the value chain, six chip types compared, five strategies, AMD's portfolio, CUDA vs ROCm, a battleground matrix and three scenarios",
      thumb: "../images/thumbs/chip-direction.svg",
      stats: [
        { big: "$107.6bn", text: "NVIDIA's data-centre revenue in the quarter to 25 October 2026 (company-reported)." },
        { big: "72.5%", text: "TSMC's share of top-10 foundry revenue in Q2 2026 (TrendForce)." },
        { big: "50 / 33 / 18%", text: "HBM shares of SK hynix, Samsung and Micron in Q2 2026 (Counterpoint)." },
        { big: "64.5%", text: "Intel's share of x86 server CPUs shipped in Q3 2026, against AMD's 35.5% (Mercury Research, units)." }
      ],
      chain: [
        { step: "Wafers", companies: ["shinetsu", "sumco"] },
        { step: "Equipment", companies: ["asml", "amat", "lam", "tel", "kla"] },
        { step: "EDA and IP", companies: ["synopsys", "cadence", "arm"] },
        { step: "Chip design", companies: ["nvidia", "amd", "intel", "broadcom", "qualcomm", "apple"] },
        { step: "Foundry", companies: ["tsmc", "samsung", "intel", "globalfoundries"] },
        { step: "Memory", companies: ["skhynix", "samsung", "micron"] },
        { step: "Packaging and test", companies: ["tsmc", "ase", "amkor", "advantest"] },
        { step: "Servers and networking", companies: ["supermicro", "dell", "hpe", "arista", "broadcom"] },
        { step: "Cloud", companies: ["amazon", "microsoft", "google", "oracle", "coreweave"] }
      ]
    },
    {
      id: "psych-effects",
      href: "explainers/psych-effects.html",
      title: "Thirteen Famous Psychology Effects, and How Well They Hold Up",
      short: "Famous effects, tested",
      kicker: "Explainer",
      topic: "Psychology",
      category: "Psychology",
      date: "2026-12-11",
      readMins: 17,
      dek: "The spotlight effect, Dunning\u2013Kruger, Milgram\u2019s shocks, the Peter Principle. Everyone has heard of them. Here is each idea, the study it came from, and how well it held up when other researchers went back and checked.",
      summary: "Thirteen well-known psychology effects rated by the evidence: four hold up, two are narrower than their fame, three are contested and four are thinly tested, plus the MKUltra scandal and the ethics rules it helped bring about",
      thumb: "../images/thumbs/psych-effects.svg",
      stats: [
        { big: "36%", text: "Share of 100 repeated psychology experiments that found a significant result in 2015, against 97% of the originals." },
        { big: "26 of 40", text: "Volunteers who went to 450 volts in Milgram\u2019s best-known version. In others, about one in five did." },
        { big: "4.26/5", text: "How accurate students rated a \u201Cpersonal\u201D profile that every one of them had been given." },
        { big: "12th\u219262nd", text: "Where the weakest Dunning\u2013Kruger students scored, and where they placed themselves." }
      ],
      // A psychology reader's guide. It profiles no company, so nothing is added to the company map.
      chain: []
    },
    {
      id: "roman-empire",
      href: "explainers/roman-empire.html",
      title: "The Roman Empire: How It Was Built and How the West Was Lost, 44 BC\u2013AD 476",
      short: "The Roman Empire",
      kicker: "Explainer",
      topic: "Roman Empire",
      category: "History",
      date: "2026-12-11",
      readMins: 21,
      dek: "In 44 BC a republic that already ruled the Mediterranean killed the man who had made himself its master. His heir turned it into an empire that lasted five centuries in the west and a thousand more years in the east. A scrolling map of the borders, and one life followed through it: Augustus, Hadrian, Marcus Aurelius, Zenobia, Constantine or Galla Placidia.",
      summary: "A scrolling map of Rome from the Ides of March to the last western emperor, with six lives to follow through it",
      thumb: "../images/thumbs/roman-empire.svg",
      stats: [
        { big: "27 BC", text: "Octavian becomes Augustus. Every office of the republic carried on, and he held the ones that mattered." },
        { big: "117", text: "The empire at its largest, under Trajan. His successor Hadrian gave the newest conquests back at once." },
        { big: "260", text: "An emperor taken prisoner by Persia, and the empire split three ways until 274." },
        { big: "476", text: "The last western emperor pensioned off. The eastern empire lasted until 1453." }
      ],
      // A history explainer about Rome. Linked on the country map to Italy;
      // it profiles no company, so it adds nothing to the company map.
      chain: []
    }
  ],

  related: [
    ["roman-empire", "three-kingdoms", "Two empires in pieces at once: Rome\u2019s third-century crisis came while China was split three ways"],
    ["psych-effects", "degree-pay", "The Peter Principle: promotions reward the job you have, not the one you get"],
    ["psych-effects", "card-abroad", "Weber\u2013Fechner: a fee in percent is easy to miss on a large purchase"],
    ["chip-direction", "smile", "Where value is moving in chips, and who keeps the money at each step"],
    ["china-capacity", "seigniorage", "What happens to prices when new money goes to producers rather than to buyers"],
    ["card-abroad", "forex", "The exchange rate a traveller pays is the forex market's price plus whoever converts the money"],
    ["indonesia-rupiah", "seigniorage", "Sukarno paid for his deficits by printing money until prices rose 1,136% a year"],
    ["indonesia-rupiah", "forex", "How a floating rupiah is priced against the dollar"],
    ["indonesia-rupiah", "index-weights", "MSCI has proposed dropping Indonesia from the emerging-market indexes that index funds copy"],
    ["indonesia-rupiah", "bank-run", "Closing 16 banks without deposit insurance set off runs across Indonesia in 1997"],
    ["warren-buffett", "index-weights", "Buffett told his trustees to put 90% of his widow's money in an S&P 500 index fund"],
    ["warren-buffett", "valuation", "Buying a business for less than it is worth was the whole of his method"],
    ["warren-buffett", "derivatives", "The 2002 letter that called derivatives financial weapons of mass destruction"],
    ["degree-pay", "risk-ladder", "What to do with a first salary once it starts arriving"],
    ["open-vs-closed", "gpu-unlock", "Running open weights yourself means renting or buying GPUs"],
    ["strange-etfs", "index-weights", "VOO is the plain S&P 500 fund every other ETF here must beat"],
    ["strange-etfs", "short-selling", "SARK bets against ARK's fund using swaps rather than short selling"],
    ["strange-etfs", "derivatives", "VIX products hold futures, not the index, and pay to roll them"],
    ["bond-pricing", "bond-market", "The maths behind the price-yield seesaw"],
    ["bond-pricing", "govt-bonds", "Pricing the Treasuries and Singapore bonds the other piece describes"],
    ["bond-pricing", "risk-ladder", "Credit spreads put a number on the risk of lending to companies"],
    ["enron", "short-selling", "Short sellers and a Fortune reporter questioned Enron months before it fell"],
    ["enron", "derivatives", "Enron's trading arm was in effect a giant dealer in forward contracts"],
    ["greece-crisis", "bank-run", "Greek banks lost 27% of their deposits in the first half of 2015"],
    ["greece-crisis", "derivatives", "Goldman's currency swaps trimmed the debt Greece reported on joining the euro"],
    ["greece-crisis", "govt-bonds", "What happens when a government can no longer borrow"],
    ["bank-run", "risk-ladder", "Deposit insurance is what makes the bottom rung of the ladder safe"],
    ["bank-run", "bond-market", "Rising rates cut the value of the bonds SVB held, and its depositors ran"],
    ["derivatives", "short-selling", "Two ways to bet on a fall: put options and futures, or borrowed shares"],
    ["forex", "cls", "CLS settles a large share of the currency market's trades"],
    ["derivatives", "forex", "Currency forwards and swaps are the biggest derivatives market"],
    ["derivatives", "oil-window", "Oil futures and swaps settle against benchmark prices"],
    ["pi-clubs", "oil-window", "The tankers carrying benchmark-priced oil need P&I cover"],
    ["stablecoins", "govt-bonds", "Dollar stablecoins hold much of their reserves in US Treasury bills"],
    ["bond-market", "govt-bonds", "The same government bonds, seen from the Fed and from the borrower"],
    ["index-weights", "chip-share", "Nvidia's weight in the S&P 500 and its place in the Dow"],
    ["buybacks", "anthropic-ipo", "Issuing shares and buying them back: the two ends of a company's share count"],
    ["iodine", "glass-cloth", "Single-supplier materials that technology quietly depends on"],
    ["inference", "stargate", "The data centres that run every AI answer"],
    ["ukraine-war-economy", "pi-clubs", "Russia's shadow fleet carries its oil without Western insurance"],
    ["ukraine-war-economy", "oil-window", "Russian crude sold at a discount to the benchmarks after sanctions"],
    ["ukraine-war-economy", "greece-crisis", "Ukraine's debt passed 100% of GDP, Greece's level when its crisis began"]
  ],

  companies: {
    nvidia:   { name: "Nvidia",            hq: "US",           sector: "Chip design" },
    amd:      { name: "AMD",               hq: "US",           sector: "Chip design" },
    broadcom: { name: "Broadcom",          hq: "US",           sector: "Chip design" },
    synopsys: { name: "Synopsys",          hq: "US",           sector: "EDA software" },
    cadence:  { name: "Cadence",           hq: "US",           sector: "EDA software" },
    asml:     { name: "ASML",              hq: "Netherlands",  sector: "Chipmaking equipment" },
    amat:     { name: "Applied Materials", hq: "US",           sector: "Chipmaking equipment" },
    lam:      { name: "Lam Research",      hq: "US",           sector: "Chipmaking equipment" },
    tel:      { name: "Tokyo Electron",    hq: "Japan",        sector: "Chipmaking equipment" },
    kla:      { name: "KLA",               hq: "US",           sector: "Chipmaking equipment" },
    tsmc:     { name: "TSMC",              hq: "Taiwan",       sector: "Foundry" },
    skhynix:  { name: "SK hynix",          hq: "South Korea",  sector: "Memory" },
    samsung:  { name: "Samsung",           hq: "South Korea",  sector: "Memory" },
    micron:   { name: "Micron",            hq: "US",           sector: "Memory" },
    ase:      { name: "ASE",               hq: "Taiwan",       sector: "Packaging" },
    foxconn:  { name: "Foxconn",           hq: "Taiwan",       sector: "Server & board assembly" },
    quanta:   { name: "Quanta",            hq: "Taiwan",       sector: "Server & board assembly" },
    wistron:  { name: "Wistron",           hq: "Taiwan",       sector: "Server & board assembly" },
    asus:     { name: "ASUS",              hq: "Taiwan",       sector: "Server & board assembly" },
    msi:      { name: "MSI",               hq: "Taiwan",       sector: "Server & board assembly" },
    openai:   { name: "OpenAI",            hq: "US",           sector: "AI labs" },
    oracle:   { name: "Oracle",            hq: "US",           sector: "Cloud & data centres" },
    softbank: { name: "SoftBank",          hq: "Japan",        sector: "Investors" },
    mgx:      { name: "MGX",               hq: "UAE",          sector: "Investors" },
    crusoe:   { name: "Crusoe",            hq: "US",           sector: "Cloud & data centres" },
    nscale:   { name: "Nscale",            hq: "UK",           sector: "Cloud & data centres" },
    microsoft:{ name: "Microsoft",         hq: "US",           sector: "Cloud & data centres" },
    nittobo:  { name: "Nittobo",           hq: "Japan",        sector: "Materials" },
    nanya:    { name: "Nan Ya Plastics",   hq: "Taiwan",       sector: "Materials" },
    kingboard:{ name: "Kingboard",         hq: "Hong Kong",    sector: "Materials" },
    neuralink:{ name: "Neuralink",         hq: "US",           sector: "Brain & body implants" },
    synchron: { name: "Synchron",          hq: "US",           sector: "Brain & body implants" },
    precision:{ name: "Precision Neuroscience", hq: "US",      sector: "Brain & body implants" },
    paradromics:{ name: "Paradromics",     hq: "US",           sector: "Brain & body implants" },
    biohax:   { name: "BioHax",            hq: "Sweden",       sector: "Brain & body implants" },
    walletmor:{ name: "Walletmor",         hq: "Poland",       sector: "Brain & body implants" },
    smartcap: { name: "SmartCap",          hq: "Australia",    sector: "Wearables" },
    threesquare:{ name: "Three Square Market", hq: "US",       sector: "Wearables" },
    anthropic:{ name: "Anthropic",         hq: "US",           sector: "AI labs" },
    intel:    { name: "Intel",             hq: "US",           sector: "Chip design" },
    globalfoundries:{ name: "GlobalFoundries", hq: "US",       sector: "Foundry" },
    meta:     { name: "Meta",              hq: "US",           sector: "Cloud & data centres" },
    amazon:   { name: "Amazon",            hq: "US",           sector: "Cloud & data centres" },
    google:   { name: "Google",            hq: "US",           sector: "Cloud & data centres" },
    synergy:  { name: "Synergy Marine",    hq: "Singapore",    sector: "Shipping" },
    britannia:{ name: "Britannia P&I Club", hq: "UK",          sector: "Shipping insurance" },
    gard:     { name: "Gard",              hq: "Norway",       sector: "Shipping insurance" },
    northstandard:{ name: "NorthStandard", hq: "UK",           sector: "Shipping insurance" },
    platts:   { name: "S&P Global Platts", hq: "US",           sector: "Price reporting" },
    ice:      { name: "ICE",               hq: "US",           sector: "Exchanges" },
    vitol:    { name: "Vitol",             hq: "Switzerland",  sector: "Oil trading" },
    bp:       { name: "BP",                hq: "UK",           sector: "Oil trading" },
    shell:    { name: "Shell",             hq: "UK",           sector: "Oil trading" },
    aramco:   { name: "Saudi Aramco",      hq: "Saudi Arabia", sector: "Oil producers" },
    adnoc:    { name: "ADNOC",             hq: "UAE",          sector: "Oil producers" },
    cls:      { name: "CLS Bank",          hq: "US",           sector: "FX settlement" },
    tether:   { name: "Tether",            hq: "British Virgin Islands", sector: "Stablecoin issuers" },
    circle:   { name: "Circle",            hq: "US",           sector: "Stablecoin issuers" },
    liquity:  { name: "Liquity (BOLD)",    hq: "Switzerland",  sector: "Stablecoin issuers" },
    terraform:{ name: "Terraform Labs",    hq: "South Korea",  sector: "Stablecoin issuers" },
    strategy: { name: "Strategy",          hq: "US",           sector: "Bitcoin treasuries" },
    sqm:      { name: "SQM",               hq: "Chile",        sector: "Iodine producers" },
    cosayach: { name: "Cosayach",          hq: "Chile",        sector: "Iodine producers" },
    acfminera:{ name: "ACF Minera",        hq: "Chile",        sector: "Iodine producers" },
    ise:      { name: "Ise Chemicals",     hq: "Japan",        sector: "Iodine producers" },
    godoshigen:{ name: "Godo Shigen",      hq: "Japan",        sector: "Iodine producers" },
    inpex:    { name: "INPEX",             hq: "Japan",        sector: "Iodine producers" },
    mistral:  { name: "Mistral AI",        hq: "France",       sector: "AI labs" },
    deepseek: { name: "DeepSeek",          hq: "China",        sector: "AI labs" },
    groq:     { name: "Groq",              hq: "US",           sector: "Chip design" },
    taalas:   { name: "Taalas",            hq: "Canada",       sector: "Chip design" },
    palantir: { name: "Palantir",          hq: "US",           sector: "Software & data" },
    moonshot: { name: "Moonshot AI",       hq: "China",        sector: "AI labs" },
    minimax:  { name: "MiniMax",           hq: "China",        sector: "AI labs" },
    enron:    { name: "Enron",             hq: "US",           sector: "Energy trading" },
    andersen: { name: "Arthur Andersen",   hq: "US",           sector: "Accounting" },
    alibaba:  { name: "Alibaba",           hq: "China",        sector: "AI labs" },
    berkshire: { name: "Berkshire Hathaway", hq: "US",          sector: "Conglomerates" },
    shinetsu: { name: "Shin-Etsu",         hq: "Japan",        sector: "Silicon wafers" },
    sumco:    { name: "SUMCO",             hq: "Japan",        sector: "Silicon wafers" },
    arm:      { name: "Arm",               hq: "UK",           sector: "Chip IP" },
    qualcomm: { name: "Qualcomm",          hq: "US",           sector: "Chip design" },
    apple:    { name: "Apple",             hq: "US",           sector: "Consumer electronics" },
    amkor:    { name: "Amkor",             hq: "US",           sector: "Packaging" },
    advantest: { name: "Advantest",        hq: "Japan",        sector: "Test equipment" },
    supermicro: { name: "Supermicro",      hq: "US",           sector: "Servers" },
    dell:     { name: "Dell",              hq: "US",           sector: "Servers" },
    hpe:      { name: "HPE",               hq: "US",           sector: "Servers" },
    arista:   { name: "Arista",            hq: "US",           sector: "Networking" },
    coreweave: { name: "CoreWeave",        hq: "US",           sector: "Cloud" }
  }
};
