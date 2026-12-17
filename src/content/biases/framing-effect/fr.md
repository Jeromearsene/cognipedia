---
slug: "effet-de-cadrage"
title: "Effet de cadrage"
originalName: "Framing effect"
family: "too-much-information"
number: 3
tags: ["décision", "communication", "perception"]
difficulty: "easy"
sources:
  wikipedia: "https://fr.wikipedia.org/wiki/Cadrage_(d%C3%A9cision)"
  papers:
    - title: "The Framing of Decisions and the Psychology of Choice — Tversky & Kahneman, 1981"
      urls:
        - label: "DOI"
          url: "https://doi.org/10.1126/science.7455683"
  videos:
    - title: "Biais cognitif : L'effet de cadrage — Mister Fanjo"
      url: "https://www.youtube.com/watch?v=2mVgP5dT5vQ"
      lang: "fr"
    - title: "Pensées de travers : le biais de cadrage — Foad Spirit"
      url: "https://www.youtube.com/watch?v=jRTbCTwzJgE"
      lang: "fr"
relatedBiases: ["anchoring", "loss-aversion"]
situation:
  type: "choice"
  scenario: "Au rayon boucherie, deux barquettes de viande hachée identiques sont proposées au même prix. L'une porte l'étiquette « 90 % de maigre », l'autre « 10 % de matières grasses ». Laquelle prenez-vous ?"
  choices:
    - label: "Celle qui affiche « 90 % de maigre » : elle a l'air plus saine"
      bias: true
    - label: "Aucune préférence : c'est exactement le même produit décrit de deux façons"
      bias: false
  reveal: "« 90 % de maigre » et « 10 % de matières grasses » disent strictement la même chose, pourtant la première formulation paraît plus appétissante. Une même information présentée sous un angle positif ou négatif change notre jugement : c'est l'effet de cadrage."
quiz:
  questions:
    - question: "L'effet de cadrage désigne le fait que..."
      level: easy
      choices:
        - "Notre décision change selon la façon dont une même information est présentée"
        - "Nous accordons trop d'importance à la première information reçue"
        - "Nous préférons les options qui nous sont déjà familières"
      correct: 0
      explanation: "Deux formulations logiquement équivalentes (gain ou perte, « survivants » ou « morts ») peuvent mener à des choix opposés, simplement parce que le cadre change notre perception."
    - question: "Comment se protéger de l'effet de cadrage ?"
      level: medium
      choices:
        - "Se fier à sa première impression"
        - "Reformuler l'information dans le cadre opposé (gain ↔ perte) et voir si le choix reste le même"
        - "Éviter de prendre des décisions chiffrées"
      correct: 1
      explanation: "Traduire la même situation dans l'autre cadre (« 90 % de maigre » devient « 10 % de gras ») permet de vérifier si c'est le fond ou la forme qui guide votre décision."
    - question: "Dans l'expérience de la « maladie asiatique » de Tversky et Kahneman, que se passe-t-il quand les options sont décrites en termes de morts plutôt que de vies sauvées ?"
      level: hard
      choices:
        - "Les participants gardent exactement les mêmes préférences"
        - "La plupart des participants préfèrent l'option risquée, alors qu'ils choisissaient l'option sûre quand on parlait de vies sauvées"
        - "Plus personne ne veut choisir"
      correct: 1
      explanation: "Avec le cadre « vies sauvées », 72 % choisissent l'option sûre ; avec le cadre « morts », 78 % choisissent l'option risquée, alors que les conséquences sont identiques. Face à un gain on évite le risque, face à une perte on est prêt à le prendre."
---

## Définition

L'effet de cadrage est la tendance à prendre des décisions différentes selon la manière dont une même information est présentée, par exemple en termes de gains ou de pertes, alors que le contenu objectif est identique.

## Mécanisme

Nous ne comparons pas des options dans l'absolu : nous les évaluons par rapport à un point de référence que le cadre nous suggère. Selon la théorie des perspectives, un résultat décrit comme un gain nous rend prudents, car nous préférons assurer ce que nous avons, tandis qu'un résultat décrit comme une perte nous rend prêts à prendre des risques pour l'éviter. Les mots, les pourcentages ou le point de départ choisis par celui qui présente l'information orientent donc notre jugement, souvent sans que nous nous en rendions compte.

## Exemples

- Un yaourt « 90 % sans matières grasses » paraît plus sain qu'un yaourt « contenant 10 % de matières grasses ».
- Un patient accepte plus volontiers une opération décrite comme ayant « 90 % de chances de succès » que « 10 % de risque de décès ».
- Un commerçant affiche un « rabais » pour un paiement comptant, plutôt qu'un « supplément » pour un paiement par carte : la même différence de prix est mieux acceptée.
- Un titre de presse annonce « le chômage baisse à 7 % » ou « 7 % de la population active toujours sans emploi », et le même chiffre paraît encourageant ou inquiétant.

## Le saviez-vous ?

En 1981, les psychologues Amos Tversky et Daniel Kahneman ont publié dans la revue Science [*The Framing of Decisions and the Psychology of Choice*](https://doi.org/10.1126/science.7455683). Ils y demandent à des étudiants de Stanford et de l'université de Colombie-Britannique d'imaginer que leur pays se prépare à affronter une maladie asiatique inhabituelle qui devrait tuer 600 personnes. Dans le premier groupe (152 personnes), le programme A sauve 200 personnes à coup sûr, tandis que le programme B offre une probabilité de un tiers de sauver les 600 personnes et deux tiers de n'en sauver aucune : 72 % choisissent A. Dans le second groupe (155 personnes), le programme C entraîne la mort certaine de 400 personnes, tandis que le programme D offre une probabilité de un tiers que personne ne meure et deux tiers que les 600 personnes meurent : 78 % choisissent D. Pourtant, A et C sont rigoureusement identiques, tout comme B et D : seule la formulation a changé.
