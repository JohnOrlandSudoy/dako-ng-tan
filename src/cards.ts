export type Card = {
  word: string;
  forbidden: [string, string, string];
};

export const CARDS: Card[] = [
  { word: 'PANATA', forbidden: ['panalangin', 'kapilya', 'gabi'] },
  { word: 'GURO SA PNK', forbidden: ['nagtuturo', 'leksyon', 'bata'] },
  { word: 'ARKO NI NOE', forbidden: ['baha', 'hayop', 'barko'] },
  { word: 'DAVID AT GOLIATH', forbidden: ['higante', 'tirador', 'bato'] },
  { word: 'KALIHIM', forbidden: ['sulat', 'talaan', 'ulat'] },
  { word: 'MANG-AAWIT', forbidden: ['koro', 'himno', 'boses'] },
  { word: 'PAGDALAW', forbidden: ['bahay', 'bata', 'bisita'] },
  { word: 'MOISES', forbidden: ['dagat', 'tungkod', 'sampung utos'] },
  { word: 'DIAKONO / DIAKONESA', forbidden: ['likom', 'kapilya', 'pintuan'] },
  { word: 'SCAN', forbidden: ['seguridad', 'bantay', 'radyo'] },
  { word: 'PULONG', forbidden: ['miting', 'pag-uusap', 'agenda'] },
  { word: 'HANDOG', forbidden: ['pera', 'sobre', 'pagsamba'] },
  { word: 'TRIBUNA', forbidden: ['harap', 'ministro', 'nagsasalita'] },
  { word: 'DANIEL', forbidden: ['leon', 'yungib', 'panalangin'] },
  { word: 'JONAS', forbidden: ['isda', 'balyena', 'dagat'] },
  { word: 'ESTRELLA / ESTER', forbidden: ['reyna', 'hari', 'Hudyo'] },
  { word: 'TIMOTEO', forbidden: ['kabataan', 'Pablo', 'sulat'] },
  { word: 'LEKSYON', forbidden: ['aral', 'tanong', 'sagot'] },
  { word: 'AWIT NG PAGSAMBA', forbidden: ['kanta', 'himnario', 'organo'] },
];

/** Fisher–Yates shuffle (returns a new array). */
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
