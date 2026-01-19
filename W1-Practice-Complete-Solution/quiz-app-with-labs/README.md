# W1 Practice - Complete Solution Package

This package contains complete solutions for all W1 Practice exercises including Labs 1.1-1.10 and the Quiz App project.

## 📦 Package Contents

### Labs (1.1 - 1.10)
Practice exercises covering JavaScript fundamentals:
- **Lab 1.1**: The Selector Check - Basic DOM selection and event handling
- **Lab 1.2**: Style Manipulation - Toggle colors dynamically
- **Lab 1.3**: Input Handling - Get and validate user input
- **Lab 1.4**: The Counter - Data-driven UI with render pattern
- **Lab 1.5**: The Light Switch - Boolean logic and state management
- **Lab 1.6**: Simple Object Rendering - Working with JavaScript objects
- **Lab 1.7**: Rendering a List - Static array rendering with loops
- **Lab 1.8**: Adding to a List - Dynamic list updates
- **Lab 1.9**: Smart List - Objects with conditional styling
- **Lab 1.10**: The Search Filter - Real-time array filtering

### Quiz App (Main Project)
Complete quiz application with:
- **Player Mode**: Take quizzes with progress tracking and score feedback
- **Editor Mode**: Manage questions (Add, Edit, Delete)
- **Navigation**: Menu system to switch between modes
- **Bonus Features**: Progress bar, emoji feedback, localStorage persistence

## 🗂️ File Structure

```
quiz-app-with-labs/
├── labs/
│   ├── index.html          # Labs navigation page
│   ├── lab1.1.html         # Selector Check
│   ├── lab1.2.html         # Style Manipulation
│   ├── lab1.3.html         # Input Handling
│   ├── lab1.4.html         # Counter
│   ├── lab1.5.html         # Light Switch
│   ├── lab1.6.html         # Object Rendering
│   ├── lab1.7.html         # Render List
│   ├── lab1.8.html         # Add to List
│   ├── lab1.9.html         # Smart List
│   └── lab1.10.html        # Search Filter
│
├── index.html              # Quiz App home page
├── play.html               # Quiz player view
├── edit.html               # Quiz editor view
├── data.js                 # Shared quiz data
├── play.js                 # Player logic
├── edit.js                 # Editor logic
├── style.css               # All styles
└── README.md               # This file
```

## 🚀 How to Use

### Getting Started
1. Extract the ZIP file
2. Open any HTML file in a web browser (Chrome, Firefox, Safari, or Edge)

### Accessing Labs
- Open `labs/index.html` for a complete overview and links to all labs
- Or open individual lab files directly (e.g., `labs/lab1.1.html`)

### Using the Quiz App
1. **Home**: Open `index.html` to see the main menu
2. **Play Quiz**: 
   - Click "Play" or open `play.html`
   - Click "Start Quiz" to begin
   - Select answers by clicking choice buttons
   - View your score at the end
3. **Edit Questions**:
   - Click "Edit" or open `edit.html`
   - Click "Edit" on any question to modify it
   - Click "Add New Question" to create new questions
   - Click "Delete" to remove questions

## 💡 Key Concepts Demonstrated

### Separation of Concerns
- **Data Layer**: JavaScript variables and objects store application state
- **View Layer**: HTML provides structure, CSS handles presentation
- **Logic Layer**: JavaScript functions handle business logic and interactions

### State Management Pattern
```javascript
// 1. Define data
let count = 0;

// 2. Create render function
function render() {
    domElement.textContent = count;
}

// 3. Update data and re-render
function increment() {
    count++;
    render();
}
```

### CRUD Operations (Quiz App)
- **Create**: Add new quiz questions
- **Read**: Display questions to players and in editor
- **Update**: Edit existing questions
- **Delete**: Remove questions from quiz

## 🎯 Lab Learning Objectives

Each lab builds on the previous one:

1. **Labs 1.1-1.3**: Basic DOM manipulation and events
2. **Labs 1.4-1.6**: Data-driven rendering with the render pattern
3. **Labs 1.7-1.8**: Working with arrays and dynamic lists
4. **Labs 1.9-1.10**: Advanced patterns with objects and filtering

## 🎮 Quiz App Features

### Player View
✅ Start screen with clear call-to-action
✅ Question display with 4 multiple-choice options
✅ Progress bar showing completion percentage
✅ Score calculation and display
✅ Emoji feedback based on score:
- 😢 < 20%
- 😕 20-40%
- 😐 40-60%
- 😊 60-80%
- 🎉 > 80%

### Editor View
✅ View all questions in card format
✅ Correct answers highlighted in green
✅ Edit dialog with form validation
✅ Add new questions with all fields required
✅ Delete questions with confirmation
✅ Dropdown selector for correct answer

### Technical Features
✅ localStorage for data persistence
✅ Responsive design for mobile devices
✅ Smooth animations and transitions
✅ Professional gradient styling
✅ Clean, commented code

## 📱 Browser Compatibility

Works in all modern browsers:
- Google Chrome
- Mozilla Firefox
- Safari
- Microsoft Edge

**Note**: localStorage works in all modern browsers but may not persist in private/incognito mode.

## 📝 Submission Guidelines

For MS Teams submission:
1. Upload this entire folder to your GitHub repository
2. Ensure all files are included
3. Submit the GitHub repository URL
4. Test that all links work in the repository

## 🔧 No Dependencies Required

This project uses:
- Pure vanilla JavaScript (no frameworks)
- Standard HTML5 and CSS3
- No external libraries
- No build process needed

Simply open the files in a browser and they work!

## 💻 Code Quality

All code follows best practices:
- Clear variable and function names
- Separation of concerns (data, view, logic)
- Comments explaining key concepts
- Consistent formatting and indentation
- DRY (Don't Repeat Yourself) principles

## 🎓 Educational Use

This solution is designed to help you:
1. Understand the concepts through working examples
2. See best practices in action
3. Learn the render pattern for state management
4. Practice CRUD operations
5. Build interactive web applications

## 📚 Further Learning

After completing these exercises, you can:
- Add more features to the quiz app (timer, categories, difficulty levels)
- Refactor labs to use modern JavaScript (arrow functions, destructuring)
- Add CSS animations and transitions
- Implement user authentication
- Connect to a backend API

## ⚠️ Important Notes

1. **Data Persistence**: Quiz questions are saved in localStorage. Clearing browser data will reset questions to defaults.
2. **Form Validation**: All forms include basic validation. Empty inputs are not allowed.
3. **Responsive Design**: All pages work on mobile, tablet, and desktop.

## 🤝 Support

If you encounter any issues:
1. Check that you're using a modern browser
2. Ensure JavaScript is enabled
3. Check the browser console for errors (F12)
4. Verify all files are in the correct directories

## 📄 License

Educational use only - Part of W1 Practice Assignment

---

**Created for**: W1 Practice - JavaScript Revision and Data to View
**Date**: January 2026
**Topics**: DOM Manipulation, State Management, CRUD Operations, Event Handling

Good luck with your practice! 🚀
