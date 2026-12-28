import type { SiteLocale } from '@/lib/siteLocale';

export const dartsScorerPaths = {
  en: '/apps/darts-scorekeeper/online-scorer/',
  de: '/de/darts-zaehler/',
} as const;

export const dartsScorerUpdatedAt = '2026-12-28';

export const dartsAppStoreUrl = 'https://apps.apple.com/app/id6773748563';

export type DartsScorerLabels = {
  players: string;
  player: string;
  addPlayer: string;
  removePlayer: string;
  startScore: string;
  finish: string;
  doubleOut: string;
  straightOut: string;
  legs: string;
  firstTo: string;
  start: string;
  leg: string;
  toThrow: string;
  average: string;
  best: string;
  finishHint: string;
  enter: string;
  undo: string;
  clear: string;
  newMatch: string;
  confirmNew: string;
  rematch: string;
  bust: string;
  legWon: string;
  matchWon: string;
  impossible: string;
  visitScore: string;
};

type DartsScorerContent = {
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  intro: string;
  labels: DartsScorerLabels;
  sections: { heading: string; paragraphs?: string[]; bullets?: string[] }[];
  tableHeading: string;
  tableIntro: string;
  appHeading: string;
  appText: string;
  appButton: string;
  appDetails: string;
  faqHeading: string;
  faq: { question: string; answer: string }[];
  otherLanguage: string;
  apps: string;
  imprint: string;
  privacy: string;
};

export const dartsScorerContent: Record<SiteLocale, DartsScorerContent> = {
  en: {
    title: 'Darts Scorer Online: Free 501 & 301 Scoreboard',
    description:
      'Free online darts scorer for 301, 501 and 701. Enter each visit, get checkout hints, busts and averages worked out for you. No sign-up, for 1 to 4 players.',
    eyebrow: 'Free darts scorer online',
    headline: 'Darts scorer. Just start throwing.',
    intro: 'Pick your game, enter each visit, and the scoreboard does the maths: busts, legs, averages and checkouts.',
    labels: {
      players: 'Players',
      player: 'Player',
      addPlayer: 'Add player',
      removePlayer: 'Remove',
      startScore: 'Game',
      finish: 'Finish',
      doubleOut: 'Double out',
      straightOut: 'Straight out',
      legs: 'Legs',
      firstTo: 'First to',
      start: 'Start match',
      leg: 'Leg',
      toThrow: 'to throw',
      average: 'Average',
      best: 'Best',
      finishHint: 'Finish',
      enter: 'Enter',
      undo: 'Undo',
      clear: 'Delete',
      newMatch: 'New match',
      confirmNew: 'End this match?',
      rematch: 'Play again',
      bust: 'Bust',
      legWon: 'wins the leg',
      matchWon: 'wins the match',
      impossible: 'Three darts cannot score that.',
      visitScore: 'Score of this visit',
    },
    sections: [
      {
        heading: 'How to use the darts scorer',
        bullets: [
          'Choose 301, 501 or 701, one to four players, and how many legs win the match.',
          'After three darts, type the total of the visit or tap a common score such as 60, 100 or 140.',
          'Typed the wrong number? Undo takes back one visit at a time, even across legs.',
          'The match is saved in this browser only. Reload the page and carry on where you stopped.',
        ],
      },
      {
        heading: 'How 501 is scored',
        paragraphs: [
          'Each player starts on 501 and subtracts the total of every visit, which is three darts. The first player to reach exactly zero wins the leg. With double out, the last dart has to land in a double or in the bullseye, which counts as double 25.',
          'You bust when you score more than you have left, when you land on exactly 1 in a double-out game, or when you reach zero without a double. The visit then counts as zero and you go back to the score you had before it.',
        ],
      },
    ],
    tableHeading: 'Darts checkout chart: 170 to 2',
    tableIntro:
      'One common route for every finish with a double out. T is a treble, D a double, S a single. 169, 168, 166, 165, 163, 162 and 159 cannot be finished with three darts.',
    appHeading: 'Playing away from the computer?',
    appText:
      'Darts Scorekeeper is my iPhone app for the same job: 301 and 501, two to four players, checkout hints, undo and match statistics. No account, no ads.',
    appButton: 'Get Darts Scorekeeper',
    appDetails: 'See the app',
    faqHeading: 'Questions about the scorer',
    faq: [
      {
        question: 'Is the online darts scorer free?',
        answer: 'Yes. It runs in your browser, without an account and without a download.',
      },
      {
        question: 'Can I play darts scoring alone?',
        answer: 'Yes. Remove the second player and use it as a practice counter. It keeps your average per visit and your best visit.',
      },
      {
        question: 'What is the highest checkout in darts?',
        answer: '170: treble 20, treble 20, bullseye. It is the highest score you can finish with three darts in a double-out game.',
      },
      {
        question: 'Does it work on a phone or tablet?',
        answer: 'Yes. The keypad is made for thumbs, and a tablet or laptop next to the board works well as a scoreboard.',
      },
    ],
    otherLanguage: 'Deutsch',
    apps: 'Apps',
    imprint: 'Imprint',
    privacy: 'Privacy',
  },
  de: {
    title: 'Darts Zähler online: kostenlos 501 und 301 zählen',
    description:
      'Kostenloser Darts Zähler im Browser für 301, 501 und 701. Aufnahme eintippen, der Rest wird gerechnet: Checkout-Vorschläge, Überworfen, Schnitt. Ohne Anmeldung.',
    eyebrow: 'Kostenloser Darts Zähler online',
    headline: 'Darts Zähler. Einfach loswerfen.',
    intro: 'Spiel wählen, jede Aufnahme eintippen, fertig. Überworfen, Legs, Schnitt und Checkout rechnet der Zähler.',
    labels: {
      players: 'Spieler',
      player: 'Spieler',
      addPlayer: 'Spieler dazu',
      removePlayer: 'Entfernen',
      startScore: 'Spiel',
      finish: 'Ende',
      doubleOut: 'Double Out',
      straightOut: 'Single Out',
      legs: 'Legs',
      firstTo: 'Sieg bei',
      start: 'Spiel starten',
      leg: 'Leg',
      toThrow: 'wirft',
      average: 'Schnitt',
      best: 'Beste',
      finishHint: 'Checkout',
      enter: 'Eintragen',
      undo: 'Zurück',
      clear: 'Löschen',
      newMatch: 'Neues Spiel',
      confirmNew: 'Dieses Spiel beenden?',
      rematch: 'Nochmal spielen',
      bust: 'Überworfen',
      legWon: 'gewinnt das Leg',
      matchWon: 'gewinnt das Spiel',
      impossible: 'Das geht mit drei Darts nicht.',
      visitScore: 'Punkte dieser Aufnahme',
    },
    sections: [
      {
        heading: 'So funktioniert der Darts Zähler',
        bullets: [
          '301, 501 oder 701 wählen, dazu ein bis vier Spieler und wie viele Legs zum Sieg nötig sind.',
          'Nach drei Darts die Summe der Aufnahme eintippen oder einen häufigen Wert wie 60, 100 oder 140 antippen.',
          'Vertippt? „Zurück“ nimmt immer eine Aufnahme zurück, auch über das Leg hinaus.',
          'Das Spiel wird nur in diesem Browser gespeichert. Nach dem Neuladen geht es an derselben Stelle weiter.',
        ],
      },
      {
        heading: 'So wird 501 gezählt',
        paragraphs: [
          'Jeder startet bei 501 und zieht die Punkte jeder Aufnahme ab, also von drei Darts. Wer zuerst genau auf null kommt, gewinnt das Leg. Bei Double Out muss der letzte Dart in ein Doppelfeld oder ins Bullseye, das als Doppel 25 zählt.',
          'Überworfen hast du, wenn du mehr Punkte wirfst, als übrig sind, wenn bei Double Out genau 1 übrig bleibt oder wenn du ohne Doppel auf null kommst. Die Aufnahme zählt dann null, und du stehst wieder auf dem Rest davor.',
        ],
      },
    ],
    tableHeading: 'Checkout-Tabelle: 170 bis 2',
    tableIntro:
      'Ein gängiger Weg für jeden Rest bei Double Out. T steht für Triple, D für Doppel, S für ein einfaches Feld. 169, 168, 166, 165, 163, 162 und 159 lassen sich mit drei Darts nicht ausmachen.',
    appHeading: 'Lieber auf dem iPhone zählen?',
    appText:
      'Darts Scorekeeper ist meine iPhone-App dafür: 301 und 501, zwei bis vier Spieler, Checkout-Vorschläge, Rückgängig und Statistik. Ohne Konto, ohne Werbung. Die App ist auf Englisch.',
    appButton: 'Darts Scorekeeper laden',
    appDetails: 'App ansehen',
    faqHeading: 'Fragen zum Darts Zähler',
    faq: [
      {
        question: 'Ist der Darts Zähler kostenlos?',
        answer: 'Ja. Er läuft im Browser, ohne Anmeldung und ohne Download.',
      },
      {
        question: 'Kann ich auch allein zählen?',
        answer: 'Ja. Entferne den zweiten Spieler und nutze ihn zum Training. Schnitt je Aufnahme und beste Aufnahme laufen mit.',
      },
      {
        question: 'Was ist das höchste Finish beim Darts?',
        answer: '170: Triple 20, Triple 20, Bullseye. Mehr lässt sich bei Double Out mit drei Darts nicht ausmachen.',
      },
      {
        question: 'Funktioniert der Zähler auf Handy und Tablet?',
        answer: 'Ja. Die Tasten sind für den Daumen gemacht, und ein Tablet oder Laptop neben der Scheibe taugt gut als Anzeige.',
      },
    ],
    otherLanguage: 'English',
    apps: 'Apps',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
  },
};
