# Age Calculator

A professional, responsive, and feature-rich Age Calculator web application built with HTML, CSS, and vanilla JavaScript. Perfect for portfolio showcase and internship submissions.

![Age Calculator Preview](https://img.shields.io/badge/Status-Completed-green) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## ✨ Features

### Core Functionality
- **Exact Age Calculation**: Years, Months, and Days
- **Total Days Lived**: Shows total number of days since birth
- **Next Birthday Countdown**: Days, hours, and minutes until next birthday
- **Day of Birth**: Displays the day of the week you were born on
- **Leap Year Handling**: Correctly handles leap years and month differences
- **Future Date Prevention**: Prevents selecting dates in the future

### User Interface
- **Modern Design**: Clean, centered card layout with gradient background
- **Responsive**: Works perfectly on mobile, tablet, and desktop
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Animations**: Smooth number count-up animations for results

### Extra Features
- **localStorage**: Saves your last entered date of birth
- **Auto-Restore**: Remembers and restores your last entry on page reload
- **Theme Persistence**: Remembers your theme preference

### Accessibility
- **ARIA Labels**: Proper accessibility attributes
- **Keyboard Navigation**: Fully keyboard accessible
- **High Contrast Support**: Respects system contrast preferences
- **Reduced Motion**: Respects user motion preferences

## 📁 Project Structure

```
CodeAlpha_AgeCalculator/
├── index.html          # Main HTML structure
├── style.css          # All styling and animations
├── script.js          # JavaScript logic
├── README.md          # Project documentation
└── TODO.md            # Project task list
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server required - works directly in the browser

### Installation

1. **Clone or Download the Repository**
   
```
bash
   git clone <repository-url>
   cd CodeAlpha_AgeCalculator
   
```

2. **Open in Browser**
   - Double-click `index.html` to open in your default browser
   - OR use a code editor with live server (VS Code Live Server, etc.)

### Usage

1. Enter your date of birth in the date picker
2. Click "Calculate Age" button
3. View your exact age in years, months, and days
4. See additional information:
   - Day of birth (e.g., Monday, Tuesday)
   - Total days lived
   - Next birthday date
   - Countdown to next birthday
5. Use the moon/sun icon to toggle dark/light mode
6. Use the Reset button to clear all fields

## 🎨 Customization

### Changing Colors

In `style.css`, modify the CSS variables:

```
css
:root {
    --primary-color: #6366f1;    /* Main accent color */
    --secondary-color: #f43f5e;   /* Secondary accent */
    --background-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Adding New Features

The JavaScript is organized into modular functions:
- `calculateAge()` - Core age calculation
- `calculateTotalDays()` - Total days lived
- `calculateNextBirthday()` - Birthday countdown
- `validateDOB()` - Input validation
- `displayResults()` - Result display

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic HTML structure
- **CSS3**: Modern CSS with variables, Flexbox, Grid
- **JavaScript (ES6+)**: Vanilla JavaScript with modern features
- **Font Awesome 6.4**: Icons
- **Google Fonts**: Poppins font family

### Key Technical Features
- CSS Variables for theming
- CSS Grid and Flexbox for layout
- CSS Animations and Transitions
- localStorage API for persistence
- Match Media API for theme detection
- requestAnimationFrame for smooth animations
- Semantic HTML with ARIA attributes

## 📋 Requirements Fulfilled

✅ Modern, clean, responsive design  
✅ Centered card layout with gradient background  
✅ Mobile-friendly and desktop-friendly UI  
✅ Date picker input with future date prevention  
✅ Empty input validation with error messages  
✅ Calculate exact age (Years, Months, Days)  
✅ Leap year and month length handling  
✅ Animated result display  
✅ Calculate and Reset buttons  
✅ Hover and active button effects  
✅ User-friendly error messages  
✅ Total days lived display  
✅ Next birthday countdown  
✅ Day of birth (day name)  
✅ Dark/Light mode toggle  
✅ localStorage for last DOB  
✅ Auto-restore on page reload  
✅ Keyboard-friendly inputs  
✅ ARIA labels and roles  
✅ High contrast mode support  
✅ Smooth transitions  
✅ Separate files (HTML, CSS, JS)  
✅ Well-commented code  
✅ Vanilla JavaScript only  
✅ Cross-browser compatible  

## 🤝 Contributing

Feel free to fork this project and add your own features. If you find any issues, please create a pull request or open an issue.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Created as a portfolio project for internship submissions and career showcase.

---

**Made with ❤️ for portfolio showcase**
