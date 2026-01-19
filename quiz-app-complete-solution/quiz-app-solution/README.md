# Quiz App - Complete Solution

This is a complete implementation of the Quiz App practice assignment with all requirements fulfilled.

## Features Implemented

### Player View (play.html)
- ✅ Start quiz functionality
- ✅ Answer multiple questions
- ✅ Navigate through questions
- ✅ Final score display with emojis
- ✅ Progress bar showing quiz completion
- ✅ Responsive design

### Editor View (edit.html)
- ✅ View all quiz questions
- ✅ Edit existing questions
- ✅ Add new questions
- ✅ Delete questions
- ✅ Dialog for editing/adding questions
- ✅ Visual indicator for correct answers

### Navigation
- ✅ Menu bar to switch between Play and Edit views
- ✅ Active menu item highlighting
- ✅ Consistent navigation across all pages

### Technical Implementation
- ✅ Separation of concerns (data, view, logic)
- ✅ State management using JavaScript variables
- ✅ Data persistence using localStorage
- ✅ Clean, modular code structure
- ✅ Responsive CSS design

## File Structure

```
quiz-app-solution/
├── index.html          # Home page with menu
├── play.html           # Quiz player view
├── edit.html           # Quiz editor view
├── data.js             # Shared quiz data
├── play.js             # Player logic
├── edit.js             # Editor logic
├── style.css           # All styles
└── README.md           # This file
```

## How to Use

### Running the App
1. Open `index.html` in a web browser
2. Choose "Play" to take the quiz or "Edit" to manage questions

### Playing the Quiz
1. Click "Play" from the menu
2. Click "Start Quiz" button
3. Select answers by clicking on the choice buttons
4. Watch the progress bar advance
5. View your final score with emoji feedback
6. Click "Play Again" to restart

### Editing Questions
1. Click "Edit" from the menu
2. View all existing questions with correct answers highlighted in green
3. Click "Edit" on any question to modify it
4. Click "Add New Question" to create a new question
5. Click "Delete" to remove a question (with confirmation)
6. Use the dialog to:
   - Enter question text
   - Set all four choices (A, B, C, D)
   - Select the correct answer from dropdown
   - Save or cancel changes

## Score Emoji System

| Score Range | Emoji |
|-------------|-------|
| < 20%       | 😢    |
| 20-40%      | 😕    |
| 40-60%      | 😐    |
| 60-80%      | 😊    |
| > 80%       | 🎉    |

## Key Concepts Demonstrated

### Separation of Concerns
- **Data Layer** (`data.js`): Manages quiz questions
- **View Layer** (HTML files): Presentation structure
- **Logic Layer** (JS files): Business logic and interactions

### State Management
- `runningQuestionIndex`: Tracks current question
- `score`: Tracks player's score
- `editingIndex`: Tracks which question is being edited

### CRUD Operations
- **Create**: Add new questions
- **Read**: Display questions in player and editor
- **Update**: Edit existing questions
- **Delete**: Remove questions

### Data Persistence
- Questions are saved to `localStorage`
- Data persists across page refreshes
- Shared between play and edit views

## Bonus Features Implemented
✅ Progress bar showing quiz completion percentage
✅ Correct answer selection in dialog dropdown
✅ Professional styling with gradients and animations
✅ Responsive design for mobile devices
✅ Hover effects and smooth transitions

## Browser Compatibility
Works in all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Submission Instructions
1. Push this code to your GitHub repository
2. Submit the GitHub URL to MS Teams assignment
3. Ensure all files are included in the repository

## Notes
- All TODOs from the original starter code have been completed
- Code follows best practices for readability and maintainability
- Functions are well-organized and properly named
- CSS uses modern techniques (flexbox, grid, gradients)
- No external libraries required - vanilla JavaScript only

## Author
Completed as part of W1 Practice Assignment - Quiz App

## License
Educational use only
