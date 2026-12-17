---
slug: "disponibilite"
title: "Biais de disponibilité"
originalName: "Availability bias"
family: "too-much-information"
number: 2
tags: ["mémoire", "probabilité", "médias"]
difficulty: "medium"
sources:
  wikipedia: "https://fr.wikipedia.org/wiki/Heuristique_de_disponibilit%C3%A9"
  papers:
    - title: "Votre cerveau vous joue des tours — Albert Moukheiber, 2019"
      urls:
        - label: "FNAC"
          url: "https://www.fnac.com/a13192747/Albert-Moukheiber-Votre-cerveau-vous-joue-des-tours"
        - label: "Amazon"
          url: "https://www.amazon.fr/Votre-cerveau-vous-joue-tours/dp/2370732601"
    - title: "Availability: A Heuristic for Judging Frequency and Probability — Tversky & Kahneman, 1973"
      urls:
        - label: "DOI"
          url: "https://doi.org/10.1016/0010-0285(73)90033-9"
  videos:
    - title: "Les biais cognitifs — ScienceÉtonnante"
      url: "https://www.youtube.com/watch?v=oFEOoEqW3bE"
      lang: "fr"
relatedBiases: ["anchoring", "survivorship", "gamblers-fallacy"]
situation:
  type: "choice"
  scenario: "Après avoir vu plusieurs reportages sur des accidents d'avion, vous devez prendre un vol. Que ressentez-vous ?"
  choices:
    - label: "L'avion est dangereux, je préfère prendre la voiture"
      bias: true
    - label: "Les reportages ne changent pas les statistiques, l'avion reste le transport le plus sûr"
      bias: false
  reveal: "Les reportages rendent les accidents d'avion très 'disponibles' dans votre mémoire, vous faisant surestimer leur fréquence. En réalité, le risque en voiture est bien plus élevé."
quiz:
  questions:
    - question: "Le biais de disponibilité nous fait..."
      level: easy
      choices:
        - "Surestimer la probabilité d'événements faciles à se rappeler"
        - "Oublier les événements récents"
        - "Sous-estimer tous les risques"
      correct: 0
      explanation: "Plus un événement est facile à se rappeler (médiatisé, spectaculaire, récent), plus on surestime sa probabilité."
    - question: "Pourquoi les gens surestiment-ils le risque d'attaque de requin ?"
      level: medium
      choices:
        - "Parce que les médias en parlent beaucoup"
        - "Parce que c'est statistiquement fréquent"
        - "Parce qu'ils vivent près de la mer"
      correct: 0
      explanation: "Les attaques de requin sont extrêmement rares mais très médiatisées. Leur disponibilité mentale est disproportionnée par rapport au risque réel."
    - question: "Que s'est-il passé sur les routes américaines après le 11 septembre 2001, selon l'étude de Gigerenzer (2004) ?"
      level: hard
      choices:
        - "Environ 1 600 morts supplémentaires dans l'année suivante, car beaucoup ont délaissé l'avion pour la voiture"
        - "Le nombre de morts sur la route a baissé, car les gens ont moins voyagé"
        - "Rien de notable : le trafic routier n'a pas changé"
      correct: 0
      explanation: "Le trafic aérien a chuté d'environ 20 % et beaucoup d'Américains ont pris la voiture, bien plus dangereuse : Gigerenzer estime à environ 1 600 le nombre de morts supplémentaires sur la route en un an, soit plus que le nombre de passagers des avions détournés."
---

## Définition

Le biais de disponibilité est la tendance à évaluer la probabilité d'un événement en fonction de la facilité avec laquelle des exemples nous viennent à l'esprit.

## Mécanisme

Notre cerveau utilise un raccourci : si quelque chose est facile à se rappeler, c'est que ça doit être fréquent. Les événements spectaculaires, récents ou émotionnellement marquants sont plus "disponibles" en mémoire, ce qui fausse notre estimation de leur probabilité réelle.

## Exemples

- Après un crash aérien médiatisé, les réservations de vols baissent alors que le risque n'a pas changé.
- On surestime le nombre de morts par attaque terroriste et on sous-estime ceux par maladie cardiovasculaire.
- Un manager qui a vécu un échec récent avec un freelance refusera d'en embaucher un autre, même si l'expérience est statistiquement rare.

## Le saviez-vous ?

Après les attentats du 11 septembre 2001 aux États-Unis, le trafic aérien a chuté de 20%. Des millions d'Américains ont préféré prendre la voiture plutôt que l'avion. Le psychologue allemand Gerd Gigerenzer, directeur au Max Planck Institute de Berlin, a étudié les conséquences de ce report. Dans son étude publiée dans [*Dread Risk, September 11, and Fatal Traffic Accidents*](https://doi.org/10.1111/j.0956-7976.2004.00668.x) (Psychological Science, 2004), il a estimé qu'environ 1 600 Américains supplémentaires sont morts dans des accidents de la route dans l'année qui a suivi le 11 septembre — soit plus que le nombre de passagers des avions détournés. Le biais de disponibilité avait rendu l'avion terrifiant et la voiture rassurante, alors que les statistiques disaient l'inverse.
