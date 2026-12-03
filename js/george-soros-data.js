/* Milestones for the pinned money track in george-soros.html.
   Unlike Berkshire, the Quantum Fund never published a clean public year-by-year
   return table, so this file does NOT invent one. Instead it lists documented
   dollar milestones from Soros's career, each tied to a source in the article.
   `v` is an approximate dollar figure (in millions) for the scale; `kind` labels
   what the figure is (capital, fund size, profit, giving), since they are not all
   the same thing. These anchor a stepped milestone line, not a compounding curve. */
const GS_MILESTONES = [
  { t: 1969.0, v: 4, kind: 'capital', label: 'Double Eagle Fund', note: 'Soros starts the Double Eagle Fund with about $4 million.' },
  { t: 1973.0, v: 12, kind: 'fund', label: 'Quantum Fund founded', note: 'He and Jim Rogers launch what becomes the Quantum Fund, about $12 million.' },
  { t: 1981.0, v: 400, kind: 'fund', label: 'Quantum ~$400m', note: 'By the early 1980s the fund has grown to roughly $400 million.' },
  { t: 1992.72, v: 1000, kind: 'profit', label: 'Breaking the pound', note: 'The fund makes about $1 billion in a single bet against sterling on Black Wednesday.' },
  { t: 1998.0, v: 22000, kind: 'fund', label: 'Quantum near its peak', note: 'By the late 1990s Quantum manages on the order of $20 billion-plus at its height.' },
  { t: 2011.0, v: 24500, kind: 'fund', label: 'Family office', note: 'Soros returns outside money and converts to a family office managing about $24.5 billion.' },
  { t: 2017.0, v: 18000, kind: 'giving', label: 'Transfers to Open Society', note: 'He transfers around $18 billion to the Open Society Foundations, most of his fortune.' },
  { t: 2023.45, v: 25000, kind: 'giving', label: 'Handover to Alexander', note: 'He hands control of his roughly $25 billion empire, including the foundations, to his son Alexander.' }
];

/* The method tags shown in the pinned "how he did it" tracker and on the cards.
   Each id matches the data-l tags on the .gs-lesson callouts in the HTML. */
const GS_METHOD = [
  ['reflexivity', 'Reflexivity'],
  ['boombust', 'Boom and bust'],
  ['macro', 'Big macro bets'],
  ['asymmetry', 'Asymmetric risk'],
  ['conviction', 'Bet big on conviction'],
  ['fallible', 'Admit you are wrong'],
  ['pain', 'Listen to the pain'],
  ['philosophy', 'A philosopher first']
];
