// DOM ELEMENTS
const dom_questionList = document.querySelector("#questionList");
const dom_addQuestionBtn = document.querySelector("#addQuestionBtn");
const dom_questionDialog = document.querySelector("#questionDialog");
const dom_questionForm = document.querySelector("#questionForm");
const dom_cancelBtn = document.querySelector("#cancelBtn");
const dom_dialogTitle = document.querySelector("#dialogTitle");

// Form inputs
const dom_questionTitle = document.querySelector("#questionTitle");
const dom_choiceA = document.querySelector("#choiceA");
const dom_choiceB = document.querySelector("#choiceB");
const dom_choiceC = document.querySelector("#choiceC");
const dom_choiceD = document.querySelector("#choiceD");
const dom_correctAnswer = document.querySelector("#correctAnswer");

// STATE
let editingIndex = -1; // -1 means adding new question, >=0 means editing existing

// EVENT LISTENERS
dom_addQuestionBtn.addEventListener("click", openAddDialog);
dom_cancelBtn.addEventListener("click", closeDialog);
dom_questionForm.addEventListener("submit", handleFormSubmit);

// FUNCTIONS

// Render all questions in the list
function renderQuestions() {
  dom_questionList.innerHTML = "";
  
  questions.forEach((question, index) => {
    const questionCard = document.createElement("div");
    questionCard.className = "question-card";
    
    questionCard.innerHTML = `
      <div class="question-header">
        <h3>Question ${index + 1}</h3>
        <div class="question-actions">
          <button class="btn-secondary btn-small" onclick="openEditDialog(${index})">Edit</button>
          <button class="btn-danger btn-small" onclick="deleteQuestion(${index})">Delete</button>
        </div>
      </div>
      <p class="question-text"><strong>Q:</strong> ${question.title}</p>
      <ul class="choices-list">
        <li class="${question.correct === 'A' ? 'correct-answer' : ''}">A: ${question.choiceA}</li>
        <li class="${question.correct === 'B' ? 'correct-answer' : ''}">B: ${question.choiceB}</li>
        <li class="${question.correct === 'C' ? 'correct-answer' : ''}">C: ${question.choiceC}</li>
        <li class="${question.correct === 'D' ? 'correct-answer' : ''}">D: ${question.choiceD}</li>
      </ul>
    `;
    
    dom_questionList.appendChild(questionCard);
  });
}

// Open dialog for adding new question
function openAddDialog() {
  editingIndex = -1;
  dom_dialogTitle.textContent = "Add New Question";
  clearForm();
  dom_questionDialog.style.display = "flex";
}

// Open dialog for editing existing question
function openEditDialog(index) {
  editingIndex = index;
  dom_dialogTitle.textContent = "Edit Question";
  
  const question = questions[index];
  dom_questionTitle.value = question.title;
  dom_choiceA.value = question.choiceA;
  dom_choiceB.value = question.choiceB;
  dom_choiceC.value = question.choiceC;
  dom_choiceD.value = question.choiceD;
  dom_correctAnswer.value = question.correct;
  
  dom_questionDialog.style.display = "flex";
}

// Close dialog
function closeDialog() {
  dom_questionDialog.style.display = "none";
  clearForm();
}

// Clear form inputs
function clearForm() {
  dom_questionTitle.value = "";
  dom_choiceA.value = "";
  dom_choiceB.value = "";
  dom_choiceC.value = "";
  dom_choiceD.value = "";
  dom_correctAnswer.value = "A";
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault();
  
  const questionData = {
    title: dom_questionTitle.value,
    choiceA: dom_choiceA.value,
    choiceB: dom_choiceB.value,
    choiceC: dom_choiceC.value,
    choiceD: dom_choiceD.value,
    correct: dom_correctAnswer.value,
  };
  
  if (editingIndex === -1) {
    // Adding new question
    questions.push(questionData);
  } else {
    // Editing existing question
    questions[editingIndex] = questionData;
  }
  
  // Save to localStorage
  saveQuestions();
  
  // Close dialog and refresh list
  closeDialog();
  renderQuestions();
}

// Delete a question
function deleteQuestion(index) {
  if (confirm("Are you sure you want to delete this question?")) {
    questions.splice(index, 1);
    saveQuestions();
    renderQuestions();
  }
}

// Initialize - render all questions
renderQuestions();
