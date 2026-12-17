---
slug: "survivant"
title: "Biais du survivant"
originalName: "Survivorship bias"
family: "too-much-information"
number: 4
tags: ["statistique", "succès", "sélection"]
difficulty: "easy"
sources:
  wikipedia: "https://fr.wikipedia.org/wiki/Biais_du_survivant"
  papers:
    - title: "L'art de penser clairement — Rolf Dobelli, 2013"
      urls:
        - label: "Babelio"
          url: "https://www.babelio.com/livres/Dobelli-Lart-de-penser-clairement/500595"
    - title: "A Method of Estimating Plane Vulnerability Based on Damage of Survivors — Abraham Wald, 1943"
      urls:
        - label: "PDF"
          url: "https://people.ucsc.edu/~msmangel/Wald.pdf"
  videos:
    - title: "Le biais du survivant — Fouloscopie"
      url: "https://www.youtube.com/watch?v=dOCaCeBz0Xk"
      lang: "fr"
relatedBiases: ["anchoring", "confirmation"]
situation:
  type: "choice"
  scenario: "Un entrepreneur célèbre raconte qu'il a quitté l'école à 16 ans pour créer sa startup. Il conseille aux jeunes de faire pareil. Qu'en pensez-vous ?"
  choices:
    - label: "Il a réussi sans diplôme, c'est la preuve que l'école n'est pas nécessaire"
      bias: true
    - label: "On n'entend que ceux qui ont réussi, pas les milliers qui ont échoué"
      bias: false
  reveal: "Vous ne voyez que le survivant. Pour chaque entrepreneur qui réussit sans diplôme, des milliers échouent dans l'anonymat. C'est le biais du survivant."
quiz:
  questions:
    - question: "Le biais du survivant consiste à..."
      level: easy
      choices:
        - "Ne prendre en compte que les cas de réussite et ignorer les échecs"
        - "Survivre à une situation dangereuse"
        - "Croire que seuls les plus forts réussissent"
      correct: 0
      explanation: "Ce biais nous fait tirer des conclusions à partir des 'survivants' visibles, en oubliant tous ceux qui n'ont pas survécu au processus."
    - question: "Pourquoi les bâtiments anciens paraissent-ils souvent mieux construits que les récents ?"
      level: medium
      choices:
        - "Parce que les plus fragiles ont disparu : nous ne voyons que les survivants"
        - "Parce que les anciens maîtres d'œuvre étaient tous plus compétents"
        - "Parce que les bâtiments récents vieillissent plus vite"
      correct: 0
      explanation: "Les constructions fragiles se sont effondrées ou ont été démolies depuis longtemps : il ne reste que les plus solides, ce qui donne l'impression que « tout était mieux construit avant »."
    - question: "Selon Abraham Wald, où fallait-il renforcer les bombardiers de la Seconde Guerre mondiale ?"
      level: hard
      choices:
        - "Là où les avions revenus n'avaient pas d'impacts de balles"
        - "Là où les avions revenus avaient le plus d'impacts de balles"
        - "Partout, de façon uniforme"
      correct: 0
      explanation: "Les avions étudiés avaient survécu : leurs impacts montraient les zones qu'un avion pouvait subir sans tomber. Les zones intactes étaient celles qui, une fois touchées, empêchaient l'avion de revenir : c'est là qu'il fallait renforcer le blindage."
---

## Définition

Le biais du survivant est l'erreur logique qui consiste à se concentrer sur les cas qui ont "survécu" à un processus de sélection, en ignorant ceux qui ont échoué.

## Mécanisme

Nous ne voyons que les gagnants : les entreprises qui réussissent, les artistes célèbres, les traitements qui marchent. Les échecs sont invisibles parce qu'ils ne font pas la une. Cette vision déformée nous pousse à surestimer nos chances de succès et à tirer de mauvaises conclusions.

## Exemples

- Les livres de développement personnel ne parlent que des success stories, jamais des parcours identiques qui ont échoué.
- On croit que les bâtiments anciens étaient mieux construits, alors que seuls les plus solides ont survécu.
- Les fonds d'investissement affichent leurs performances en excluant les fonds qui ont fermé (mauvais résultats).

## Le saviez-vous ?

En 1943, le Statistical Research Group de l'université Columbia à New York était chargé par l'armée américaine d'optimiser le blindage des bombardiers. Les ingénieurs militaires avaient cartographié les impacts de balles sur les avions qui rentraient de mission au-dessus de l'Europe et proposaient de renforcer les zones les plus touchées. Le statisticien hongrois Abraham Wald a compris l'erreur : les avions qu'ils étudiaient étaient ceux qui avaient **survécu**. Les zones sans impacts étaient justement celles qui, une fois touchées, empêchaient l'avion de revenir. Il fallait renforcer les zones intactes. Son analyse, publiée dans le mémo [*A Method of Estimating Plane Vulnerability Based on Damage of Survivors*](https://en.wikipedia.org/wiki/Abraham_Wald#Survivorship_bias) (SRG, 1943), est devenue l'exemple le plus célèbre du biais du survivant.
