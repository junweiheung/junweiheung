/* What Berkshire owned at each year-end, for the holdings panel in the pinned graphic of warren-buffett.html.
   Every figure is from that year's letter to shareholders (berkshirehathaway.com/letters), in $ millions.
   stocks: the five biggest holdings in the letter's table, by market value at year-end.
   businesses: the five biggest earners in the letter's table of earnings by business, on the basis given.
   Years whose letter has no such table leave the list out and say so in the note.
   float, cash: year-end figures where the letter states them. */
const BF_PRE = "pre-tax earnings, Berkshire's share";
const BF_NOBIZ = 'The letter gives no table of earnings by business that year.';
const BF_OWN = {
  1978: {
    stocks: [{ name: 'Washington Post', market: 43.4 }, { name: 'GEICO', market: 37.4 }, { name: 'SAFECO', market: 26.5 }, { name: 'Interpublic', market: 19.0 }, { name: 'Kaiser Aluminum', market: 18.7 }],
    businesses: [{ name: "See's Candies", earnings: 7.0 }, { name: 'Illinois National Bank', earnings: 4.7 }, { name: 'Mutual Savings', earnings: 4.6 }, { name: 'Insurance underwriting', earnings: 3.0 }, { name: 'Textiles', earnings: 2.9 }],
    basis: BF_PRE,
    note: 'GEICO includes its preferred shares.'
  },
  1982: {
    stocks: [{ name: "GEICO", market: 309.6 }, { name: "R.J. Reynolds", market: 158.7 }, { name: "Washington Post", market: 103.2 }, { name: "General Foods", market: 83.7 }, { name: "Time Inc.", market: 79.8 }],
    businesses: [{ name: "See's Candies", earnings: 14.2 }, { name: "Wesco (parent)", earnings: 2.9 }, { name: "Blue Chip Stamps", earnings: 2.5 }, { name: "Associated Retail Stores", earnings: 0.9 }, { name: "Precision Steel", earnings: 0.5 }],
    basis: BF_PRE
  },
  1983: {
    stocks: [{ name: 'GEICO', market: 398.2 }, { name: 'R.J. Reynolds', market: 341.3 }, { name: 'General Foods', market: 228.7 }, { name: 'Washington Post', market: 136.9 }, { name: 'Time Inc.', market: 56.9 }],
    businesses: [{ name: "See's Candies", earnings: 24.5 }, { name: 'Buffalo News', earnings: 16.5 }, { name: 'Wesco (parent)', earnings: 4.8 }, { name: 'Nebraska Furniture Mart', earnings: 3.0 }, { name: 'Precision Steel', earnings: 2.1 }],
    basis: BF_PRE
  },
  1985: {
    stocks: [{ name: 'GEICO', market: 596.0 }, { name: 'Washington Post', market: 205.2 }, { name: 'Capital Cities/ABC', market: 109.0 }, { name: 'Beatrice', market: 108.1 }, { name: 'Affiliated Publications', market: 55.7 }],
    businesses: [{ name: 'Buffalo News', earnings: 29.9 }, { name: "See's Candies", earnings: 29.0 }, { name: 'Nebraska Furniture Mart', earnings: 12.7 }, { name: 'Wesco', earnings: 9.5 }, { name: 'Blue Chip Stamps', earnings: 5.8 }],
    basis: 'pre-tax earnings'
  },
  1989: {
    stocks: [{ name: 'Coca-Cola', market: 1804 }, { name: 'Capital Cities/ABC', market: 1692 }, { name: 'GEICO', market: 1045 }, { name: 'Washington Post', market: 486 }, { name: 'Freddie Mac', market: 161.1 }],
    businesses: [{ name: 'Buffalo News', earnings: 46.0 }, { name: "See's Candies", earnings: 34.2 }, { name: 'Scott Fetzer Manufacturing', earnings: 33.2 }, { name: 'Kirby', earnings: 26.1 }, { name: 'World Book', earnings: 25.6 }],
    basis: 'pre-tax earnings'
  },
  1991: {
    stocks: [{ name: 'Coca-Cola', market: 3748 }, { name: 'GEICO', market: 1363 }, { name: 'Gillette', market: 1347 }, { name: 'Capital Cities/ABC', market: 1301 }, { name: 'Freddie Mac', market: 343.1 }],
    businesses: [{ name: "See's Candies", earnings: 42.4 }, { name: 'Buffalo News', earnings: 37.1 }, { name: 'Kirby', earnings: 35.7 }, { name: 'Scott Fetzer Manufacturing', earnings: 26.1 }, { name: 'World Book', earnings: 22.5 }],
    basis: 'pre-tax earnings'
  },
  1993: {
    stocks: [{ name: "Coca-Cola", market: 4168 }, { name: "GEICO", market: 1760 }, { name: "Gillette", market: 1431 }, { name: "Capital Cities/ABC", market: 1239 }, { name: "Wells Fargo", market: 879 }],
    businesses: [{ name: "Buffalo News", earnings: 51.0 }, { name: "Shoe companies", earnings: 44.0 }, { name: "See's Candies", earnings: 41.2 }, { name: "Kirby", earnings: 39.1 }, { name: "Scott Fetzer Manufacturing", earnings: 38.2 }],
    basis: 'pre-tax earnings'
  },
  1996: {
    stocks: [{ name: 'Coca-Cola', market: 10525 }, { name: 'Gillette', market: 3732 }, { name: 'American Express', market: 2794 }, { name: 'Wells Fargo', market: 1967 }, { name: 'Freddie Mac', market: 1773 }],
    businesses: [{ name: 'Insurance underwriting', earnings: 222.1 }, { name: 'Shoe group', earnings: 61.6 }, { name: 'Kirby', earnings: 58.5 }, { name: "See's Candies", earnings: 51.9 }, { name: 'Scott Fetzer Manufacturing', earnings: 50.6 }],
    basis: 'pre-tax earnings',
    note: 'The letter gives only the year\'s average insurance float: $6.7bn. Insurance investment income is left out of the earnings list.'
  },
  1998: {
    stocks: [{ name: 'Coca-Cola', market: 13400 }, { name: 'American Express', market: 5180 }, { name: 'Gillette', market: 4590 }, { name: 'Freddie Mac', market: 3885 }, { name: 'Wells Fargo', market: 2540 }],
    businesses: [{ name: 'GEICO underwriting', earnings: 269 }, { name: 'Finance and leasing', earnings: 205 }, { name: 'Flight services', earnings: 181 }, { name: 'Super-cat reinsurance', earnings: 154 }, { name: 'Scott Fetzer', earnings: 137 }],
    basis: 'pre-tax earnings',
    float: 22762, cash: 15000,
    note: 'Cash is "more than $15 billion". General Re joined at the very end of the year. Insurance investment income is left out of the earnings list.'
  },
  1999: {
    stocks: [{ name: 'Coca-Cola', market: 11650 }, { name: 'American Express', market: 8402 }, { name: 'Gillette', market: 3954 }, { name: 'Freddie Mac', market: 2803 }, { name: 'Wells Fargo', market: 2391 }],
    businesses: [{ name: 'Flight services', earnings: 225 }, { name: 'Scott Fetzer', earnings: 147 }, { name: 'Finance and leasing', earnings: 125 }, { name: 'Home furnishings', earnings: 79 }, { name: "See's Candies", earnings: 74 }],
    basis: 'pre-tax earnings',
    float: 25298,
    note: 'Reinsurance underwriting lost $1.4bn that year, so insurance is missing from the earners. Insurance investment income is left out too.'
  },
  2002: {
    stocks: [{ name: 'Coca-Cola', market: 8768 }, { name: 'American Express', market: 5359 }, { name: 'Gillette', market: 2915 }, { name: 'Wells Fargo', market: 2497 }, { name: 'Washington Post', market: 1275 }],
    businesses: [{ name: 'Finance and leasing', earnings: 1016 }, { name: 'MidAmerican Energy (80%)', earnings: 613 }, { name: 'Reinsurance underwriting', earnings: 534 }, { name: 'Building products', earnings: 516 }, { name: 'Shaw Industries', earnings: 424 }],
    basis: 'pre-tax earnings',
    float: 41224,
    note: 'Insurance investment income is left out of the earnings list.'
  },
  2006: {
    stocks: [{ name: 'Coca-Cola', market: 9650 }, { name: 'American Express', market: 9198 }, { name: 'Wells Fargo', market: 7758 }, { name: 'Procter & Gamble', market: 6427 }, { name: "Moody's", market: 3315 }],
    float: 50887,
    note: BF_NOBIZ
  },
  2008: {
    stocks: [{ name: 'Coca-Cola', market: 9054 }, { name: 'Wells Fargo', market: 8973 }, { name: 'Procter & Gamble', market: 5684 }, { name: 'ConocoPhillips', market: 4398 }, { name: 'Kraft', market: 3498 }],
    float: 58488,
    note: BF_NOBIZ
  },
  2009: {
    stocks: [{ name: 'Coca-Cola', market: 11400 }, { name: 'Wells Fargo', market: 9021 }, { name: 'American Express', market: 6143 }, { name: 'Procter & Gamble', market: 5040 }, { name: 'Kraft', market: 3541 }],
    float: 61911, cash: 30600,
    note: 'The cash includes $8bn set aside for the BNSF purchase. ' + BF_NOBIZ
  },
  2010: {
    stocks: [{ name: 'Coca-Cola', market: 13154 }, { name: 'Wells Fargo', market: 11123 }, { name: 'American Express', market: 6507 }, { name: 'Procter & Gamble', market: 4657 }, { name: 'Kraft', market: 3063 }],
    float: 65832, cash: 38000,
    note: BF_NOBIZ
  },
  2013: {
    stocks: [{ name: 'Wells Fargo', market: 21950 }, { name: 'Coca-Cola', market: 16524 }, { name: 'American Express', market: 13756 }, { name: 'IBM', market: 12778 }, { name: 'Walmart', market: 4470 }],
    float: 77240,
    note: BF_NOBIZ
  },
  2016: {
    stocks: [{ name: 'Wells Fargo', market: 27555 }, { name: 'Coca-Cola', market: 16584 }, { name: 'IBM', market: 13484 }, { name: 'American Express', market: 11231 }, { name: 'Apple', market: 7093 }],
    float: 91577, cash: 86000,
    note: 'Kraft Heinz ($28.4bn) is left out: Berkshire accounts for it as a part-owned company, not a stock. ' + BF_NOBIZ
  },
  2020: {
    stocks: [{ name: 'Apple', market: 120424 }, { name: 'Bank of America', market: 31306 }, { name: 'Coca-Cola', market: 21936 }, { name: 'American Express', market: 18331 }, { name: 'Verizon', market: 8620 }],
    float: 138000,
    note: 'Kraft Heinz is left out, as in other years. ' + BF_NOBIZ
  },
  2021: {
    stocks: [{ name: 'Apple', market: 161155 }, { name: 'Bank of America', market: 45952 }, { name: 'American Express', market: 24804 }, { name: 'Coca-Cola', market: 23684 }, { name: "Moody's", market: 9636 }],
    float: 147000, cash: 144000,
    note: 'The letter puts BNSF\'s after-tax earnings at about $6bn and Berkshire Hathaway Energy\'s at about $4bn, but gives no full table by business.'
  },
  2023: {
    businesses: [{ name: 'Other businesses', earnings: 14937 }, { name: 'Insurance underwriting', earnings: 5428 }, { name: 'BNSF railway', earnings: 5087 }, { name: 'Berkshire Hathaway Energy', earnings: 2331 }],
    basis: 'after-tax operating earnings',
    note: 'The letter gives no table of stock holdings that year. Insurance investment income is left out of the earnings list.'
  },
  2024: {
    businesses: [{ name: 'Other controlled businesses', earnings: 13072 }, { name: 'Insurance underwriting', earnings: 9020 }, { name: 'BNSF railway', earnings: 5031 }, { name: 'Berkshire Hathaway Energy', earnings: 3730 }, { name: 'Part-owned businesses', earnings: 1519 }],
    basis: 'after-tax operating earnings',
    float: 171000,
    note: 'The letter gives no table of stock holdings; it puts them at $272bn in all. Insurance investment income is left out of the earnings list.'
  },
  2025: {
    stocks: [{ name: 'Apple', market: 61962 }, { name: 'American Express', market: 56088 }, { name: 'Coca-Cola', market: 27964 }, { name: "Moody's", market: 12603 }, { name: 'Mitsubishi', market: 9207 }],
    float: 176000, cash: 370000,
    note: 'The letter lists only these holdings, so Mitsubishi is fifth among those shown; the five Japanese trading houses total $35.4bn. Cash is "more than $370 billion". ' + BF_NOBIZ
  }
};
