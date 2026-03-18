import { Unit } from './types';

export const UNITS: Unit[] = [
  {
    id: 'avoir',
    title: 'Le verbe "avoir"',
    description: 'Das wichtigste Verb, um Besitz auszudrücken.',
    grammar: [
      {
        title: 'Konjugation von avoir',
        content: 'Das Verb "avoir" (haben) ist unregelmäßig. Du musst es auswendig lernen!',
        examples: [
          { fr: "J'ai un chat.", de: "Ich habe eine Katze." },
          { fr: "Tu as faim ?", de: "Hast du Hunger?" },
          { fr: "Il a treize ans.", de: "Er ist dreizehn Jahre alt." },
        ],
      },
    ],
    exercises: [
      { id: 'a1', type: 'dropdown', question: "J'___ un frère.", options: ['ai', 'as', 'a', 'avons'], correctAnswer: 'ai', hint: 'Bei "Je" endet das Verb auf "i".' },
      { id: 'a2', type: 'dropdown', question: "Tu ___ quel âge ?", options: ['ai', 'as', 'a', 'avez'], correctAnswer: 'as', hint: 'Bei "Tu" endet das Verb fast immer auf "s".' },
      { id: 'a3', type: 'dropdown', question: "Elle ___ un chien.", options: ['ai', 'as', 'a', 'ont'], correctAnswer: 'a', hint: 'Die 3. Person Singular ist ganz kurz.' },
      { id: 'a4', type: 'dropdown', question: "Nous ___ faim.", options: ['avons', 'avez', 'ont', 'as'], correctAnswer: 'avons' },
      { id: 'a5', type: 'dropdown', question: "Vous ___ un stylo ?", options: ['avons', 'avez', 'ont', 'ai'], correctAnswer: 'avez' },
      { id: 'a6', type: 'dropdown', question: "Ils ___ des amis.", options: ['ont', 'avons', 'avez', 'a'], correctAnswer: 'ont' },
      { id: 'a7', type: 'dropdown', question: "Marc ___ une sœur.", options: ['a', 'as', 'ai', 'ont'], correctAnswer: 'a' },
      { id: 'a8', type: 'dropdown', question: "Marie et Léo ___ un chat.", options: ['ont', 'a', 'as', 'avons'], correctAnswer: 'ont' },
      { id: 'a9', type: 'dropdown', question: "On ___ de la chance.", options: ['a', 'as', 'ai', 'ont'], correctAnswer: 'a' },
      { id: 'a10', type: 'dropdown', question: "Elles ___ des devoirs.", options: ['ont', 'a', 'as', 'avez'], correctAnswer: 'ont' },
    ],
  },
  {
    id: 'questions',
    title: 'Qui, Est-ce que & Qu\'est-ce que',
    description: 'Lerne, wie man gezielt Fragen stellt.',
    grammar: [
      {
        title: 'Qui (Wer)',
        content: 'Benutze "qui", wenn du nach einer Person fragst.',
        examples: [
          { fr: "Qui est-ce ?", de: "Wer ist das?" },
          { fr: "Qui a faim ?", de: "Wer hat Hunger?" },
        ],
      },
      {
        title: 'Est-ce que vs. Qu\'est-ce que',
        content: '"Est-ce que" leitet eine Ja/Nein-Frage ein. "Qu\'est-ce que" fragt nach einer Sache (Was).',
        examples: [
          { fr: "Est-ce que tu aimes le chocolat ?", de: "Magst du Schokolade?" },
          { fr: "Qu'est-ce que tu manges ?", de: "Was isst du?" },
        ],
      },
    ],
    exercises: [
      { id: 'q1', type: 'dropdown', question: "___ est ton meilleur ami ?", options: ['qui', 'que', 'quoi', 'où'], correctAnswer: 'qui' },
      { id: 'q2', type: 'dropdown', question: "___ tu fais ce soir ?", options: ["qu'est-ce que", "est-ce que", "qui", "où"], correctAnswer: "qu'est-ce que" },
      { id: 'q3', type: 'dropdown', question: "___ tu as un chat ?", options: ["est-ce que", "qu'est-ce que", "qui", "quel"], correctAnswer: "est-ce que" },
      { id: 'q4', type: 'dropdown', question: "___ regarde la télé ?", options: ['qui', 'que', 'quoi', 'est-ce que'], correctAnswer: 'qui' },
      { id: 'q5', type: 'dropdown', question: "___ c'est ?", options: ["qu'est-ce que", "est-ce que", "qui", "où"], correctAnswer: "qu'est-ce que" },
      { id: 'q6', type: 'dropdown', question: "___ tu veux manger ?", options: ["qu'est-ce que", "est-ce que", "qui", "quel"], correctAnswer: "qu'est-ce que" },
      { id: 'q7', type: 'dropdown', question: "___ habite ici ?", options: ['qui', 'que', 'est-ce que', 'où'], correctAnswer: 'qui' },
      { id: 'q8', type: 'dropdown', question: "___ tu vas au cinéma ?", options: ["est-ce que", "qu'est-ce que", "qui", "quel"], correctAnswer: "est-ce que" },
      { id: 'q9', type: 'dropdown', question: "___ est sur la table ?", options: ["qu'est-ce qui", "qui", "est-ce que", "qu'est-ce que"], correctAnswer: "qu'est-ce qui" },
      { id: 'q10', type: 'dropdown', question: "___ tu aimes le français ?", options: ["est-ce que", "qu'est-ce que", "qui", "où"], correctAnswer: "est-ce que" },
    ],
  },
  {
    id: 'possessifs',
    title: 'Les Possessifs',
    description: 'Mein, dein, sein... lerne die Begleiter.',
    grammar: [
      {
        title: 'Possessivbegleiter',
        content: 'Die Begleiter richten sich nach dem Geschlecht des Nomens, das besessen wird.',
        examples: [
          { fr: "mon père, ma mère, mes parents", de: "mein Vater, meine Mutter, meine Eltern" },
          { fr: "ton frère, ta sœur, tes amis", de: "dein Bruder, deine Schwester, deine Freunde" },
        ],
      },
    ],
    exercises: [
      { id: 'p1', type: 'dropdown', question: "C'est ___ livre (m.).", options: ['mon', 'ma', 'mes', 'ta'], correctAnswer: 'mon' },
      { id: 'p2', type: 'dropdown', question: "Où est ___ trousse (f.) ?", options: ['ton', 'ta', 'tes', 'mon'], correctAnswer: 'ta' },
      { id: 'p3', type: 'dropdown', question: "Ce sont ___ stylos (pl.).", options: ['mes', 'mon', 'ma', 'ta'], correctAnswer: 'mes' },
      { id: 'p4', type: 'dropdown', question: "Il aime ___ sœur (f.).", options: ['sa', 'son', 'ses', 'ma'], correctAnswer: 'sa' },
      { id: 'p5', type: 'dropdown', question: "Elle cherche ___ sac (m.).", options: ['son', 'sa', 'ses', 'ta'], correctAnswer: 'son' },
      { id: 'p6', type: 'dropdown', question: "Nous aimons ___ école (f.).", options: ['notre', 'nos', 'votre', 'leur'], correctAnswer: 'notre' },
      { id: 'p7', type: 'dropdown', question: "Vous avez ___ clés (pl.) ?", options: ['vos', 'votre', 'notre', 'leur'], correctAnswer: 'vos' },
      { id: 'p8', type: 'dropdown', question: "Ils mangent ___ pommes (pl.).", options: ['leurs', 'leur', 'ses', 'nos'], correctAnswer: 'leurs' },
      { id: 'p9', type: 'dropdown', question: "C'est ___ amie (f., beginnt mit Vokal).", options: ['mon', 'ma', 'mes', 'ta'], correctAnswer: 'mon', hint: 'Vor Vokalen benutzt man immer die männliche Form!' },
      { id: 'p10', type: 'dropdown', question: "Où sont ___ devoirs (pl.) ?", options: ['tes', 'ta', 'ton', 'ma'], correctAnswer: 'tes' },
    ],
  },
  {
    id: 'imperatif',
    title: 'L\'Impératif',
    description: 'Befehle und Aufforderungen geben.',
    grammar: [
      {
        title: 'Die Formen',
        content: 'Der Imperativ hat nur drei Formen: Tu, Nous und Vous. Das Personalpronomen fällt weg.',
        examples: [
          { fr: "Regarde !", de: "Schau!" },
          { fr: "Écoutons !", de: "Hören wir zu!" },
          { fr: "Allez-y !", de: "Geht hin!" },
        ],
      },
    ],
    exercises: [
      { id: 'i1', type: 'dropdown', question: "___ (regarder, tu) la télé !", options: ['regarde', 'regardes', 'regardons', 'regardez'], correctAnswer: 'regarde', hint: 'Bei -er Verben fällt das "s" in der tu-Form weg!' },
      { id: 'i2', type: 'dropdown', question: "___ (écouter, vous) le prof !", options: ['écoutez', 'écoute', 'écoutons', 'écoutes'], correctAnswer: 'écoutez' },
      { id: 'i3', type: 'dropdown', question: "___ (manger, nous) eine pizza !", options: ['mangeons', 'mange', 'manges', 'mangez'], correctAnswer: 'mangeons' },
      { id: 'i4', type: 'dropdown', question: "___ (finir, tu) tes devoirs !", options: ['finis', 'fini', 'finissons', 'finissez'], correctAnswer: 'finis' },
      { id: 'i5', type: 'dropdown', question: "___ (aller, tu) au lit !", options: ['va', 'vas', 'allons', 'allez'], correctAnswer: 'va' },
      { id: 'i6', type: 'dropdown', question: "___ (faire, vous) attention !", options: ['faites', 'fais', 'faisons', 'font'], correctAnswer: 'faites' },
      { id: 'i7', type: 'dropdown', question: "___ (parler, tu) plus fort !", options: ['parle', 'parles', 'parlons', 'parlez'], correctAnswer: 'parle' },
      { id: 'i8', type: 'dropdown', question: "___ (être, tu) sage !", options: ['sois', 'es', 'soyez', 'soyons'], correctAnswer: 'sois' },
      { id: 'i9', type: 'dropdown', question: "___ (avoir, vous) du courage !", options: ['ayez', 'avez', 'aie', 'ayons'], correctAnswer: 'ayez' },
      { id: 'i10', type: 'dropdown', question: "___ (venir, nous) ici !", options: ['venons', 'viens', 'venez', 'viennent'], correctAnswer: 'venons' },
    ],
  },
  {
    id: 'articles',
    title: 'Les Articles',
    description: 'Bestimmte und unbestimmte Artikel im Französischen.',
    grammar: [
      {
        title: 'Unbestimmte Artikel',
        content: 'Ein, eine, mehrere: un (männlich), une (weiblich), des (Plural).',
        examples: [
          { fr: "un garçon", de: "ein Junge" },
          { fr: "une fille", de: "ein Mädchen" },
          { fr: "des amis", de: "Freunde" },
        ],
      },
      {
        title: 'Bestimmte Artikel',
        content: 'Der, die, das: le (m), la (w), l’ (vor Vokal), les (Plural).',
        examples: [
          { fr: "le livre", de: "das Buch" },
          { fr: "la table", de: "der Tisch" },
          { fr: "l'école", de: "die Schule" },
          { fr: "les enfants", de: "die Kinder" },
        ],
      },
    ],
    exercises: [
      { id: 'art1', type: 'dropdown', question: "C'est ___ garçon.", options: ['un', 'une', 'des', 'le'], correctAnswer: 'un' },
      { id: 'art2', type: 'dropdown', question: "C'est ___ fille.", options: ['un', 'une', 'des', 'la'], correctAnswer: 'une' },
      { id: 'art3', type: 'dropdown', question: "Ce sont ___ enfants.", options: ['un', 'une', 'des', 'les'], correctAnswer: 'des' },
      { id: 'art4', type: 'dropdown', question: "___ livre est bleu.", options: ['le', 'la', 'les', 'un'], correctAnswer: 'le' },
      { id: 'art5', type: 'dropdown', question: "___ pomme est rouge.", options: ['le', 'la', 'les', 'une'], correctAnswer: 'la' },
      { id: 'art6', type: 'dropdown', question: "___ école est grande.", options: ["l'", "le", "la", "les"], correctAnswer: "l'" },
      { id: 'art7', type: 'dropdown', question: "___ stylos sind noir.", options: ['les', 'le', 'la', 'des'], correctAnswer: 'les' },
      { id: 'art8', type: 'dropdown', question: "J'ai ___ idée.", options: ['une', 'un', 'des', 'la'], correctAnswer: 'une' },
      { id: 'art9', type: 'dropdown', question: "Tu as ___ stylo ?", options: ['un', 'une', 'des', 'le'], correctAnswer: 'un' },
      { id: 'art10', type: 'dropdown', question: "Voilà ___ amis de Marc.", options: ['les', 'le', 'la', 'un'], correctAnswer: 'les' },
    ],
  },
];
