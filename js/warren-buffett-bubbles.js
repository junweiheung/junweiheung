/* Data for the "holding period vs what each $1 became" bubble chart on
   warren-buffett.html. Buffett's best-known deals, 1962 to 2026, with:
     name   short label
     buy    year the position was essentially built
     held   years held (to exit where sold, otherwise to 2026)
     cost   original cost, $ millions  -> sets the bubble size
     mult   what each $1 put in became (value / cost). 1 = broke even,
            below 1 = a loss, above 1 = a gain. The y-axis is this multiple
            on a log scale, so See's Candies sits with the giants and
            Dexter Shoe falls to the floor.
     kind   'win' | 'ok' | 'loss'  -> whether it made money (quadrant signal)
     sector 'consumer' | 'finance' | 'tech' | 'industrial' | 'media' | 'index'
            -> bubble colour
     off    true if the multiple is literally off the top of the chart
     note   source / caveat line
   Figures are from Berkshire's letters and filings where possible, otherwise
   from Fortune, CNBC, Reuters and Bloomberg. Several are estimates and the
   chart says so. Coca-Cola, American Express and Moody's are at end-2024
   values; Berkshire and the S&P 500 are 1965 to 2024, per share. */
const BF_BUBBLES = [
  /* ---- forever winners: held for decades, made a fortune ---- */
  { name: 'Berkshire itself', buy: 1965, held: 61, cost: 2000, mult: 55000, kind: 'win', sector: 'index', off: true,
    note: 'The company he built. Per-share value up about 55,000\u00d7 since 1965, roughly 19.9% a year. Literally off the top of this chart.' },
  { name: 'S&P 500, same 60 yrs', buy: 1965, held: 60, cost: 2000, mult: 391, kind: 'ok', sector: 'index',
    note: 'A dollar in the index over the same 1965\u20132024 run grew about 391\u00d7 \u2014 the benchmark he told everyone else to buy.' },
  { name: "See's Candies", buy: 1972, held: 53, cost: 25, mult: 54, kind: 'win', sector: 'consumer',
    note: 'Bought 1972 for $25m; had thrown off about $1.35bn in pre-tax profit by 2007 alone and kept earning. The deal that taught him to pay up for quality.' },
  { name: 'Washington Post', buy: 1973, held: 41, cost: 10.6, mult: 104, kind: 'win', sector: 'media',
    note: '$10.6m in 1973 became about $1.1bn before the stake was swapped out in 2014.' },
  { name: 'Coca-Cola', buy: 1988, held: 37, cost: 1300, mult: 19, kind: 'win', sector: 'consumer',
    note: '$1.3bn cost became about $24.9bn at end-2024. He has never sold a share.' },
  { name: 'American Express', buy: 1991, held: 34, cost: 1300, mult: 35, kind: 'win', sector: 'finance',
    note: '$1.3bn cost worth about $45bn at end-2024.' },
  { name: 'GEICO stake', buy: 1976, held: 20, cost: 46, mult: 50, kind: 'win', sector: 'finance',
    note: 'The original $46m stake grew to about $2.3bn before he bought the rest of the company in 1996.' },
  { name: "Moody's", buy: 2000, held: 25, cost: 248, mult: 47, kind: 'win', sector: 'finance',
    note: '$248m cost worth about $11.7bn at end-2024, from a spin-off he happened to be holding.' },
  { name: 'BYD', buy: 2008, held: 17, cost: 232, mult: 30, kind: 'win', sector: 'industrial',
    note: '$232m into the Chinese carmaker in 2008 became about $7bn before he began trimming.' },
  { name: 'Freddie Mac', buy: 1988, held: 12, cost: 72, mult: 39, kind: 'win', sector: 'finance',
    note: 'Bought cheap, sold out well before the 2008 crash for roughly $2.75bn of profit \u2014 one of his best-timed exits.' },

  /* ---- quick wins: held briefly, made money ---- */
  { name: 'Bank of America', buy: 2011, held: 14, cost: 5000, mult: 3.4, kind: 'win', sector: 'finance',
    note: '$5bn preferred stake bought in the 2011 panic, later worth about $17bn.' },
  { name: 'Goldman Sachs', buy: 2008, held: 5, cost: 5000, mult: 1.74, kind: 'win', sector: 'finance',
    note: '$5bn into Goldman at the depth of the 2008 crash; returned about $8.7bn.' },
  { name: 'PetroChina', buy: 2002, held: 5, cost: 488, mult: 8.2, kind: 'win', sector: 'industrial',
    note: '$488m in 2002\u201303, sold in 2007 for about $4bn when the price got ahead of itself.' },
  { name: 'Gillette', buy: 1989, held: 16, cost: 600, mult: 7.2, kind: 'win', sector: 'consumer',
    note: '$600m preferred-into-common became about $4.3bn before it merged into Procter & Gamble.' },
  { name: 'General Electric', buy: 2008, held: 3, cost: 3000, mult: 1.43, kind: 'win', sector: 'industrial',
    note: '$3bn crisis-era preferred at 10% a year, redeemed early for roughly $1.3bn of profit.' },
  { name: 'Dow Chemical', buy: 2009, held: 9, cost: 3000, mult: 2, kind: 'win', sector: 'industrial',
    note: '$3bn crisis-era preferred at 8.5% a year, converted out around $6bn.' },
  { name: 'Apple', buy: 2016, held: 9, cost: 31000, mult: 6, kind: 'win', sector: 'tech',
    note: 'About $31bn in from 2016, his biggest dollar winner at roughly 6\u00d7 before he sold most of it.' },
  { name: 'Japan trading houses', buy: 2020, held: 6, cost: 15400, mult: 2.3, kind: 'win', sector: 'industrial',
    note: '$15.4bn into the five houses from 2019; worth about $35.4bn and still held.' },
  { name: 'Burger King preferred', buy: 2014, held: 4, cost: 3000, mult: 1.3, kind: 'win', sector: 'consumer',
    note: 'Helped finance the Tim Hortons deal with a $3bn preferred paying 9% a year.' },
  { name: 'Heinz preferred', buy: 2013, held: 3, cost: 8000, mult: 1.25, kind: 'win', sector: 'consumer',
    note: '$8bn preferred paying 9% a year, redeemed early \u2014 the financing was the good part of Heinz.' },

  /* ---- mixed: roughly flat ---- */
  { name: 'IBM', buy: 2011, held: 7, cost: 10700, mult: 1.02, kind: 'ok', sector: 'tech',
    note: 'About $10.7bn from 2011, sold around 2018 roughly flat once dividends are counted. "I was wrong."' },
  { name: 'Activision Blizzard', buy: 2022, held: 1, cost: 5600, mult: 1.1, kind: 'ok', sector: 'tech',
    note: 'A short merger-arbitrage bet that the Microsoft takeover would close; it did, for a small gain.' },

  /* ---- quick mistakes: out fast, lost money ---- */
  { name: 'TSMC', buy: 2022, held: 0.25, cost: 4100, mult: 0.95, kind: 'loss', sector: 'tech',
    note: '$4.1bn into the chipmaker, then out within three months on worries about Taiwan risk \u2014 unusually fast for him.' },
  { name: 'Airlines', buy: 2016, held: 4, cost: 7000, mult: 0.75, kind: 'loss', sector: 'industrial',
    note: 'More than $7bn across four US airlines, all sold at a loss in the 2020 crash. "That was my mistake."' },
  { name: 'Tesco', buy: 2007, held: 7, cost: 2300, mult: 0.81, kind: 'loss', sector: 'consumer',
    note: '$2.3bn in the UK grocer, exited with a $444m loss. "I was in a state of suspended animation \u2014 embarrassed."' },

  /* ---- held and regretted: held long, lost money ---- */
  { name: 'ConocoPhillips', buy: 2008, held: 5, cost: 7000, mult: 0.63, kind: 'loss', sector: 'industrial',
    note: 'About $7bn bought near the oil peak in 2008; sold down for roughly $4.4bn. "Without urging from Charlie."' },
  { name: 'Paramount', buy: 2019, held: 5, cost: 2600, mult: 0.5, kind: 'loss', sector: 'media',
    note: 'Sold the whole position at a big loss in 2024. "That was 100% my decision."' },
  { name: 'Kraft Heinz', buy: 2015, held: 11, cost: 9800, mult: 0.8, kind: 'loss', sector: 'consumer',
    note: 'About $9.8bn stake, written down after the 2019 shock. "We overpaid."' },
  { name: 'Precision Castparts', buy: 2016, held: 10, cost: 32000, mult: 0.7, kind: 'loss', sector: 'industrial',
    note: '$32bn in 2016, with roughly $10bn written off in 2020 when aerospace demand collapsed. "I paid too much."' },
  { name: 'Dexter Shoe', buy: 1993, held: 8, cost: 433, mult: 0.001, kind: 'loss', sector: 'consumer', off: true,
    note: 'Paid $433m in Berkshire shares for a shoe business whose value went to zero. "The most gruesome" mistake he ever made.' },
  { name: 'The textile mill', buy: 1962, held: 23, cost: 14, mult: 0.001, kind: 'loss', sector: 'industrial', off: true,
    note: 'The dying Berkshire Hathaway textile business itself, shut in 1985. Buying it tied up capital for 20 years \u2014 "my $200 billion mistake".' }
];
