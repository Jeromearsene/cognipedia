---
slug: "anchoring"
title: "Anchoring bias"
originalName: "Anchoring bias"
family: "too-much-information"
number: 1
tags: ["decision", "estimation", "negotiation"]
difficulty: "medium"
sources:
  wikipedia: "https://en.wikipedia.org/wiki/Anchoring_(cognitive_bias)"
  papers:
    - title: "Judgment under Uncertainty: Heuristics and Biases — Tversky & Kahneman, 1974"
      urls:
        - label: "DOI"
          url: "https://doi.org/10.1126/science.185.4157.1124"
  videos:
    - title: "The Anchoring Bias: Why The First Offer Matters — Sprouts"
      url: "https://www.youtube.com/watch?v=JLeyIdWv2Q8"
      lang: "en"
relatedBiases: ["framing-effect"]
situation:
  type: "choice"
  scenario: "A real estate agent first shows you a house priced at $500,000, then another at $320,000. How do you feel?"
  choices:
    - label: "$320,000 — that's a great deal!"
      bias: true
    - label: "I should check market prices before judging"
      bias: false
  reveal: "The $500,000 price served as an anchor: it made $320,000 seem attractive without you knowing the property's actual value."
quiz:
  questions:
    - question: "Anchoring bias is the tendency to..."
      level: easy
      choices:
        - "Rely too heavily on the first piece of information received when estimating or deciding"
        - "Always choose the cheapest option"
        - "Refuse to change your mind despite new evidence"
      correct: 0
      explanation: "The first value you encounter (the anchor), even an arbitrary one, becomes a starting point, and later adjustments stay insufficient."
    - question: "Which marketing technique exploits anchoring bias?"
      level: medium
      choices:
        - "Showing a crossed-out price before the real price"
        - "Offering free shipping"
        - "Giving a free sample"
      correct: 0
      explanation: "The crossed-out price serves as a high anchor, making the real price more attractive by comparison."
    - question: "What does the wheel-of-fortune experiment (Tversky and Kahneman, 1974) show?"
      level: hard
      choices:
        - "That a randomly drawn number, unrelated to the question, still influences the estimate"
        - "That people neutralize an anchor as soon as they know it is arbitrary"
        - "That only poorly educated people are anchored"
      correct: 0
      explanation: "Participants who saw 10 on the wheel estimated on average that 25% of UN members were African countries, versus 45% for those who saw 65: even a clearly arbitrary anchor weighs on judgment."
---

## Definition

Anchoring bias is the tendency to rely too heavily on the first piece of information encountered when making decisions.

## Mechanism

When estimating an unknown value, our brain looks for a reference point. The first value we encounter — even if arbitrary — heavily influences our final judgment.

## Examples

- A crossed-out price of $100 makes $60 seem like a great deal, even if the item is worth $40.
- In salary negotiations, the first number thrown out anchors the entire discussion.
- Restaurant menus place the most expensive dish at the top to make others seem "reasonable".

## Did you know?

In 1974, psychologists Amos Tversky and Daniel Kahneman conducted an experiment at the University of Oregon in the United States. They asked participants to estimate the percentage of African countries in the United Nations. Before answering, each person had to spin a rigged wheel of fortune that landed on either 10 or 65. The result: those who saw 10 estimated an average of 25%, while those who saw 65 estimated 45%. A completely arbitrary and unrelated number influenced their judgment. This experiment, published in [*Judgment under Uncertainty: Heuristics and Biases*](https://doi.org/10.1126/science.185.4157.1124) (Science, 1974), laid the foundations for anchoring bias research.
