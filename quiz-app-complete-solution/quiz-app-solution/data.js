// SHARED DATA - Quiz Questions
// This data is shared across play.js and edit.js

let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry!",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets",
    choiceD: "I don't know!",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
  {
    title: "Which HTML tag is used for the largest heading?",
    choiceA: "<heading>",
    choiceB: "<h6>",
    choiceC: "<h1>",
    choiceD: "<head>",
    correct: "C",
  },
  {
    title: "What is the correct syntax for referring to an external script?",
    choiceA: "<script src='xxx.js'>",
    choiceB: "<script href='xxx.js'>",
    choiceC: "<script name='xxx.js'>",
    choiceD: "<script file='xxx.js'>",
    correct: "A",
  },
];

// Function to save questions to localStorage
function saveQuestions() {
  localStorage.setItem('quizQuestions', JSON.stringify(questions));
}

// Function to load questions from localStorage
function loadQuestions() {
  const stored = localStorage.getItem('quizQuestions');
  if (stored) {
    questions = JSON.parse(stored);
  }
}

// Load questions when the script loads
loadQuestions();
