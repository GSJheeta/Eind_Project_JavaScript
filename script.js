function rollDie() {
  return Math.floor(Math.random() * 6) + 1;
}

const diceElements = document.querySelectorAll(".die");
for (let i = 0; i < diceElements.length; i++) {
  diceElements[i].addEventListener("click", lockDiceElement);
}

let lockedDice = [false, false, false, false, false];
let dices = [0, 0, 0, 0, 0];
let rollCount = 0;
const maxRollsPerTurn = 3;
let isNextTurn = false;

let scores = {
  ones: null,
  twos: null,
  threes: null,
  fours: null,
  fives: null,
  sixes: null,
  "3 of a kind": null,
  "4 of a kind": null,
  "full house": null,
  yahtzee: null,
  "grand total": null,
};

function lockDiceElement() {
  const index = this.id.substring(this.id.length - 1) - 1;
  lockedDice[index] = !lockedDice[index];
  updateUIDices();
}

function rollDice() {
  const rollButton = document.getElementById("roll-button");

  if (isNextTurn) {
    startNewTurn();
    return;
  }

  if (rollCount < maxRollsPerTurn) {
    for (let i = 0; i < 5; i++) {
      if (!lockedDice[i]) {
        dices[i] = rollDie();
      }
    }
    rollCount++;

    updateUIDices();
    updateRollButton();
  }

  if (rollCount >= maxRollsPerTurn) {
    endTurn();
  }
}

function endTurn() {
  const rollButton = document.getElementById("roll-button");
  rollButton.textContent = "Volgende beurt";
  isNextTurn = true;
  rollButton.disabled = false;
}

function startNewTurn() {
  rollCount = 0;
  lockedDice = [false, false, false, false, false];
  dices = [0, 0, 0, 0, 0];
  isNextTurn = false;

  updateUIDices();
  updateRollButton();
}

function updateUIDices() {
  for (let i = 0; i < 5; i++) {
    const diceElement = document.getElementById(`die${i + 1}`);
    diceElement.textContent = dices[i];
    if (lockedDice[i]) {
      diceElement.style = "border: 5px solid black";
    } else {
      diceElement.style = "border: 1px solid black";
    }
  }
}

function updateRollButton() {
  const rollButton = document.getElementById("roll-button");

  if (isNextTurn) {
    rollButton.textContent = "Volgende beurt";
    rollButton.disabled = false;
  } else if (rollCount < maxRollsPerTurn) {
    rollButton.textContent = "Rol dobbelstenen";
    rollButton.disabled = false;
  } else {
    rollButton.textContent = "Beurt beëindigd";
    rollButton.disabled = true;
  }
}

document.getElementById("roll-button").addEventListener("click", rollDice);

function calculateScore(category) {
  let score = 0;

  switch (category) {
    case "ones":
      score = dices.filter((die) => die === 1).length;
      break;
    case "twos":
      score = dices.filter((die) => die === 2).length * 2;
      break;
    case "threes":
      score = dices.filter((die) => die === 3).length * 3;
      break;
    case "fours":
      score = dices.filter((die) => die === 4).length * 4;
      break;
    case "fives":
      score = dices.filter((die) => die === 5).length * 5;
      break;
    case "sixes":
      score = dices.filter((die) => die === 6).length * 6;
      break;
    case "3 of a kind":
      score = calculateOfAKind(3);
      break;
    case "4 of a kind":
      score = calculateOfAKind(4);
      break;
    case "full house":
      score = calculateFullHouse();
      break;
    case "yahtzee":
      score = calculateYahtzee();
      break;
  }

  scores[category] = score;
  updateScoreboard();
}

function calculateOfAKind(n) {
  const diceCounts = countDiceOccurrences();
  for (let die in diceCounts) {
    if (diceCounts[die] >= n) {
      return n * die;
    }
  }
  return 0;
}

function calculateFullHouse() {
  const diceCounts = countDiceOccurrences();
  const values = Object.values(diceCounts);
  if (values.includes(3) && values.includes(2)) {
    return 25;
  }
  return 0;
}

function calculateYahtzee() {
  const firstDie = dices[0];
  if (dices.every((die) => die === firstDie)) {
    return 50;
  }
  return 0;
}

function countDiceOccurrences() {
  const diceCounts = {};
  dices.forEach((die) => {
    diceCounts[die] = (diceCounts[die] || 0) + 1;
  });
  return diceCounts;
}

function updateScoreboard() {
  for (let category in scores) {
    const scoreElement = document.getElementById(category);
    scoreElement.textContent =
      scores[category] !== null ? scores[category] : "-";
  }

  const grandTotal = Object.values(scores)
    .filter((score) => score !== null)
    .reduce((total, score) => total + score, 0);
  scores["grand total"] = grandTotal;
  document.getElementById("grand total").textContent = grandTotal;
}

const categories = document.querySelectorAll("td");
categories.forEach((category) => {
  category.addEventListener("click", function () {
    const categoryName = this.id;
    if (scores[categoryName] === null) {
      calculateScore(categoryName);
    }
  });
});
