import {
  aaoComputerUsage,
  aoaComputerVision,
  glanceAwayGuidePath,
  studyJohnson,
  studyTalens,
  type GlanceAwayGuide,
} from '@/content/glanceawayGuides';

/** German version of the 20-20-20 timer guide; hreflang pairs it with the English page. */
export const glanceAwayTimerGuideDe: GlanceAwayGuide = {
  slug: '20-20-20-regel-timer',
  locale: 'de',
  path: '/de/apps/glanceaway/20-20-20-regel-timer/',
  alternatePath: glanceAwayGuidePath('20-20-20-rule-timer'),
  navLabel: '20-20-20-Timer',
  title: '20-20-20-Regel Timer: Kostenlose Augenpause-Erinnerung online',
  description:
    'Kostenloser 20-20-20-Timer im Browser: 20 Minuten arbeiten, dann 20 Sekunden lang 6 Meter weit wegschauen. Mit Ton, Benachrichtigung, Countdown im Tab und auf Wunsch längeren Pausen.',
  eyebrow: '20-20-20-Regel Timer',
  headline: 'Der kostenlose 20-20-20-Timer, der dir sagt, wann du wegschauen sollst.',
  intro:
    'Die 20-20-20-Regel: Schau alle 20 Minuten 20 Sekunden lang auf etwas, das etwa 6 Meter (20 Fuß) entfernt ist. Drück auf Start und arbeite weiter. Der Timer meldet sich mit einem Ton, wenn es Zeit ist, und zählt die 20 Sekunden für dich mit.',
  primaryKeyword: '20-20-20-Regel Timer',
  secondaryKeywords: [
    '20-20-20 Regel',
    '20 20 20 Regel Augen',
    'Augenpause Timer',
    'Bildschirmpause Erinnerung',
    'Augen entspannen Bildschirm',
    '20-20-20 Timer online',
  ],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-28',
  campaign: 'seo_timer_de',
  hasTimer: true,
  sections: [
    {
      heading: 'Was ist die 20-20-20-Regel?',
      paragraphs: [
        'Schau nach jeweils 20 Minuten am Bildschirm mindestens 20 Sekunden lang auf etwas, das etwa 20 Fuß, also rund 6 Meter, entfernt ist. Die American Optometric Association empfiehlt die Regel gegen müde Augen am Bildschirm.',
        'Beim Blick auf den nahen Bildschirm arbeiten die Muskeln, die deine Augen scharf stellen, ununterbrochen. Der Blick in die Ferne lässt sie kurz entspannen. Außerdem blinzelt man dabei wieder öfter, was vor dem Bildschirm deutlich seltener passiert.',
      ],
    },
    {
      heading: 'Funktioniert die 20-20-20-Regel?',
      paragraphs: [
        'Die Studienlage ist dünner, als die Bekanntheit der Regel vermuten lässt. In einer Studie von 2023 bekamen 29 Menschen mit Augenbeschwerden am Computer zwei Wochen lang 20-20-20-Erinnerungen auf ihren Laptop. Ihre Beschwerden und trockene Augen gingen zurück, kamen aber innerhalb einer Woche nach dem Ende der Erinnerungen wieder.',
        'In einer zweiten Studie von 2023 lasen 30 junge Erwachsene 40 Minuten auf einem Tablet, mit 20 Sekunden Pause alle 5, 10 oder 20 Minuten oder ganz ohne Pause. Die Pausen machten bei den Beschwerden keinen messbaren Unterschied.',
        'Meine Einschätzung: Nimm die Regel als einfache Gedächtnisstütze für regelmäßige Pausen, nicht als Heilmittel. Wenn dir 20 Sekunden zu kurz vorkommen, stell 1 oder 5 Minuten Pause ein. Und wenn deine Augen dauerhaft Probleme machen, geh zum Augenarzt. Dieser Timer ist eine Gewohnheitshilfe und ersetzt keinen ärztlichen Rat.',
      ],
    },
    {
      heading: 'So nutzt du den 20-20-20-Timer',
      howTo: true,
      steps: [
        {
          title: 'Timer starten und weiterarbeiten',
          text: 'Wähle 20, 30, 45 oder 60 Minuten und eine Pause von 20 Sekunden, 1 Minute oder 5 Minuten. Dann drück auf Start. Lass den Tab offen; im Tab-Titel läuft der Countdown mit, so siehst du die Zeit, ohne das Fenster zu wechseln.',
        },
        {
          title: 'Wegschauen, wenn der Ton kommt',
          text: 'Such dir etwas weit Entferntes: ein Fenster, das Ende eines Flurs, einen Baum draußen. Lass den Blick dort ruhen, bis die Pause vorbei ist.',
        },
        {
          title: 'Den Rest des Tages wiederholen',
          text: 'Nach jeder Pause startet der nächste Block von selbst, und der Timer zählt deine Pausen von heute mit. Die Gewohnheit hilft nur, wenn sie sich wiederholt.',
        },
      ],
    },
    {
      heading: 'Warum ein Browser-Timer nur die halbe Lösung ist',
      paragraphs: [
        'Ein Browser-Tab funktioniert, solange du am Computer sitzt und der Tab offen ist. Er kommt nicht mit aufs Handy, hört auf, wenn du den Browser schließt, und einen Ton überhört man leicht, wenn man gerade mitten in etwas steckt.',
        'Deshalb habe ich GlanceAway gebaut. Die App hält den 20-20-20-Rhythmus auf iPhone und Mac, auch wenn der Browser zu ist. Auf dem Mac zeigt sie eine ruhige Vollbild-Pause, damit du wirklich wegschaust, wartet während Videocalls und zeigt dir an deiner Serie, ob die Gewohnheit hält. Wer erst vergleichen will: hier sind [die besten 20-20-20-Apps im Vergleich (auf Englisch)](/apps/glanceaway/20-20-20-rule-app/).',
      ],
    },
    {
      heading: 'Tipps, damit die 20 Sekunden etwas bringen',
      bullets: [
        'Schau so weit weg, wie es geht. Ein Fenster ist besser als die Wand hinter dem Monitor.',
        'Blinzle in der Pause ein paar Mal langsam.',
        'Steh bei jeder zweiten oder dritten Pause kurz auf. Nacken und Rücken danken es dir.',
        'Wenn dir 20 Minuten anfangs zu oft sind, stell den Timer auf 30 oder 45 Minuten und arbeite dich herunter. Eine Pause, die du wirklich machst, ist besser als ein perfekter Plan, den du überspringst.',
      ],
    },
  ],
  midCta: {
    afterSection: 3,
    title: 'Derselbe Timer auf iPhone und Mac.',
    text: 'GlanceAway erinnert dich auch, wenn dieser Tab geschlossen ist, und zeigt auf dem Mac eine Vollbild-Pause, die man kaum übersehen kann.',
  },
  cta: {
    title: 'Lass iPhone und Mac die Zeit im Blick behalten.',
    text: 'GlanceAway erinnert dich im Hintergrund auf iPhone und Mac an deine 20-20-20-Pausen, auch wenn der Browser zu ist, mit Vollbild-Pausen auf dem Mac und einer Statistik, die deine Serie zeigt.',
  },
  faq: [
    {
      question: 'Was ist die 20-20-20-Regel?',
      answer:
        'Eine einfache Faustregel für die Arbeit am Bildschirm: Alle 20 Minuten schaust du 20 Sekunden lang auf etwas, das etwa 20 Fuß (rund 6 Meter) entfernt ist. So bekommen die Augenmuskeln, die nah scharf stellen, regelmäßig eine kurze Pause.',
    },
    {
      question: 'Funktioniert die 20-20-20-Regel wirklich?',
      answer:
        'Als Erinnerung an regelmäßige Pausen ist sie nützlich, die Studienlage ist aber gemischt. In einer Studie gingen Augenbeschwerden mit Erinnerungen zurück und kamen ohne sie wieder, eine andere fand keinen messbaren Effekt von 20-Sekunden-Pausen. Bei anhaltenden Beschwerden hilft ein Besuch beim Augenarzt mehr als jede Regel.',
    },
    {
      question: 'Wie weit sind 20 Fuß?',
      answer:
        '20 Fuß sind gut 6 Meter. Die genaue Entfernung ist nicht entscheidend: Es geht darum, weit genug wegzuschauen, dass die Augen nicht mehr auf Nähe scharf stellen. Ein Blick aus dem Fenster ist ideal.',
    },
    {
      question: 'Läuft der Timer im Hintergrund weiter?',
      answer:
        'Am Computer ja, solange der Tab offen bleibt und der Computer wach ist. Der Timer rechnet mit der Uhrzeit statt mitzuzählen, läuft also auch in einem Hintergrund-Tab genau weiter, zeigt den Countdown im Tab-Titel und kann dich per Benachrichtigung erinnern, wenn du sie einschaltest. Handys pausieren Webseiten beim App-Wechsel; dort lässt du die Seite offen oder nutzt eine App.',
    },
    {
      question: 'Mache ich die 20-20-20-Regel mit oder ohne Brille?',
      answer:
        'Behalte die Brille auf, mit der du in der Ferne scharf siehst. Wenn du eine Lese- oder Bildschirmbrille trägst, die die Ferne verschwimmen lässt, schau darüber hinweg oder nimm sie für die 20 Sekunden ab.',
    },
    {
      question: 'Gibt es einen 20-20-20-Timer als App für iPhone und Mac?',
      answer:
        'Ja. GlanceAway ist ein Augenpausen-Timer für iPhone und Mac, der auf der 20-20-20-Regel aufbaut und dich auch erinnert, wenn der Browser zu ist. Die kostenlose Version umfasst 3 Pausen am Tag, Premium hebt die Grenze auf.',
    },
  ],
  sources: [aoaComputerVision, aaoComputerUsage, studyTalens, studyJohnson],
};
