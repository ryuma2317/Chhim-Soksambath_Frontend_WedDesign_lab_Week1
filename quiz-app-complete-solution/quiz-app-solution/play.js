// DOM ELEMENTS
const dom_start = document.querySelector("#start");
const dom_quiz = document.querySelector("#quiz");
const dom_scoreContainer = document.querySelector("#scoreContainer");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_scoreEmoji = document.querySelector("#scoreEmoji");
const dom_scoreText = document.querySelector("#scoreText");
const dom_startBtn = document.querySelector("#startBtn");
const dom_restartBtn = document.querySelector("#restartBtn");
const dom_progressBar = document.querySelector("#progress-bar");

// STATE DATA
let runningQuestionIndex = 0;
let score = 0;

// EVENT LISTENERS
dom_startBtn.addEventListener("click", onStart);
dom_restartBtn.addEventListener("click", resetQuiz);

// Add click listeners to choices
dom_choiceA.addEventListener("click", () => onPlayerSubmit("A"));
dom_choiceB.addEventListener("click", () => onPlayerSubmit("B"));
dom_choiceC.addEventListener("click", () => onPlayerSubmit("C"));
dom_choiceD.addEventListener("click", () => onPlayerSubmit("D"));

// HELPER FUNCTIONS

// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

// Start the quiz
function onStart() {
  runningQuestionIndex = 0;
  score = 0;
  hide(dom_start);
  show(dom_quiz);
  renderQuestion();
  updateProgressBar();
}

// Render the current question
function renderQuestion() {
  if (runningQuestionIndex >= questions.length) {
    renderScore();
    return;
  }

  const question = questions[runningQuestionIndex];
  
  dom_question.textContent = question.title;
  dom_choiceA.textContent = question.choiceA;
  dom_choiceB.textContent = question.choiceB;
  dom_choiceC.textContent = question.choiceC;
  dom_choiceD.textContent = question.choiceD;
}

// Handle player answer submission
function onPlayerSubmit(answer) {
  const question = questions[runningQuestionIndex];
  
  // Check if answer is correct
  if (answer === question.correct) {
    score++;
  }
  
  // Move to next question
  runningQuestionIndex++;
  
  // Update progress bar
  updateProgressBar();
  
  // Check if quiz is finished
  if (runningQuestionIndex >= questions.length) {
    renderScore();
  } else {
    renderQuestion();
  }
}

// Update progress bar
function updateProgressBar() {
  const progress = (runningQuestionIndex / questions.length) * 100;
  dom_progressBar.style.width = progress + "%";
}

// Render the final score
function renderScore() {
  hide(dom_quiz);
  show(dom_scoreContainer);
  
  // Calculate score percentage
  const scorePercent = (score / questions.length) * 100;
  
  // Choose emoji based on score
  let emoji = "";
  if (scorePercent < 20) {
    emoji = "😢";
  } else if (scorePercent < 40) {
    emoji = "😕";
  } else if (scorePercent < 60) {
    emoji = "😐";
  } else if (scorePercent < 80) {
    emoji = "😊";
  } else {
    emoji = "🎉";
  }
  
  dom_scoreEmoji.textContent = emoji;
  dom_scoreText.innerHTML = `
    <p>You scored <strong>${score}</strong> out of <strong>${questions.length}</strong></p>
    <p>That's <strong>${scorePercent.toFixed(0)}%</strong></p>
  `;
}

// Reset quiz to start screen
function resetQuiz() {
  hide(dom_scoreContainer);
  show(dom_start);
  runningQuestionIndex = 0;
  score = 0;
  dom_progressBar.style.width = "0%";
}

// Initialize - show start screen
hide(dom_quiz);
hide(dom_scoreContainer);
show(dom_start);
