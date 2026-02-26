/**
 * Age Calculator - Professional JavaScript
 * Handles all calculation logic, interactivity, and localStorage
 */

// =====================================================
// DOM Elements
// =====================================================
const elements = {
    // Form elements
    ageForm: document.getElementById('age-form'),
    dobInput: document.getElementById('dob-input'),
    dobError: document.getElementById('dob-error'),
    calculateBtn: document.getElementById('calculate-btn'),
    resetBtn: document.getElementById('reset-btn'),
    
    // Result elements
    resultSection: document.getElementById('result-section'),
    yearsDisplay: document.getElementById('years'),
    monthsDisplay: document.getElementById('months'),
    daysDisplay: document.getElementById('days'),
    dayOfBirth: document.getElementById('day-of-birth'),
    totalDays: document.getElementById('total-days'),
    nextBirthday: document.getElementById('next-birthday'),
    birthdayCountdown: document.getElementById('birthday-countdown'),
    
    // Theme toggle
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    themeIcon: document.getElementById('theme-toggle-btn').querySelector('i')
};

// =====================================================
// Constants
// =====================================================
const STORAGE_KEY = 'ageCalculator_lastDOB';
const THEME_KEY = 'ageCalculator_theme';

// Day names
const DAY_NAMES = [
    'Sunday', 'Monday', 'Tuesday', 'Wednesday', 
    'Thursday', 'Friday', 'Saturday'
];

// Month names
const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

// =====================================================
// Utility Functions
// =====================================================

/**
 * Check if a year is a leap year
 * @param {number} year - Year to check
 * @returns {boolean} True if leap year
 */
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

/**
 * Get number of days in a month
 * @param {number} month - Month (1-12)
 * @param {number} year - Year
 * @returns {number} Days in the month
 */
function getDaysInMonth(month, year) {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (month === 2 && isLeapYear(year)) {
        return 29;
    }
    return daysInMonth[month - 1];
}

/**
 * Calculate age from date of birth
 * @param {Date} dob - Date of birth
 * @returns {Object} Age object with years, months, days
 */
function calculateAge(dob) {
    const today = new Date();
    const birthDate = new Date(dob);
    
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();
    
    // Adjust for negative days
    if (days < 0) {
        months--;
        const previousMonth = today.getMonth() === 0 ? 11 : today.getMonth() - 1;
        days += getDaysInMonth(previousMonth + 1, today.getFullYear());
    }
    
    // Adjust for negative months
    if (months < 0) {
        years--;
        months += 12;
    }
    
    return { years, months, days };
}

/**
 * Calculate total days lived
 * @param {Date} dob - Date of birth
 * @returns {number} Total days
 */
function calculateTotalDays(dob) {
    const today = new Date();
    const birthDate = new Date(dob);
    const diffTime = today - birthDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

/**
 * Get day of week from date
 * @param {Date} date - Date to check
 * @returns {string} Day name
 */
function getDayOfWeek(date) {
    const d = new Date(date);
    return DAY_NAMES[d.getDay()];
}

/**
 * Calculate next birthday and countdown
 * @param {Date} dob - Date of birth
 * @returns {Object} Next birthday info
 */
function calculateNextBirthday(dob) {
    const today = new Date();
    const birthDate = new Date(dob);
    
    let nextBirthday = new Date(
        today.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
    );
    
    // If birthday has passed this year, get next year's
    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    
    // Calculate countdown
    const diffTime = nextBirthday - today;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60));
    
    return {
        date: nextBirthday,
        days: diffDays,
        hours: diffHours,
        minutes: diffMinutes,
        formattedDate: `${MONTH_NAMES[nextBirthday.getMonth()]} ${nextBirthday.getDate()}, ${nextBirthday.getFullYear()}`
    };
}

/**
 * Format number with animation
 * @param {HTMLElement} element - Element to animate
 * @param {number} target - Target number
 */
function animateNumber(element, target) {
    const duration = 600;
    const start = 0;
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease out function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (target - start) * easeOut);
        
        element.textContent = current;
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// =====================================================
// Validation Functions
// =====================================================

/**
 * Validate date of birth input
 * @returns {Object} Validation result with isValid and message
 */
function validateDOB() {
    const value = elements.dobInput.value;
    
    // Check if empty
    if (!value) {
        return { 
            isValid: false, 
            message: 'Please enter your date of birth' 
        };
    }
    
    const dob = new Date(value);
    const today = new Date();
    
    // Check if valid date
    if (isNaN(dob.getTime())) {
        return { 
            isValid: false, 
            message: 'Please enter a valid date' 
        };
    }
    
    // Check if future date
    if (dob > today) {
        return { 
            isValid: false, 
            message: 'Date of birth cannot be in the future' 
        };
    }
    
    // Check if too old (100+ years)
    const minDate = new Date();
    minDate.setFullYear(minDate.getFullYear() - 150);
    if (dob < minDate) {
        return { 
            isValid: false, 
            message: 'Please enter a valid date of birth' 
        };
    }
    
    return { isValid: true, message: '' };
}

/**
 * Show error message
 * @param {string} message - Error message
 */
function showError(message) {
    elements.dobError.textContent = message;
    elements.dobInput.classList.add('error');
    elements.calculateBtn.disabled = true;
}

/**
 * Clear error state
 */
function clearError() {
    elements.dobError.textContent = '';
    elements.dobInput.classList.remove('error');
}

// =====================================================
// Display Functions
// =====================================================

/**
 * Display calculation results
 * @param {Date} dob - Date of birth
 */
function displayResults(dob) {
    const age = calculateAge(dob);
    const totalDays = calculateTotalDays(dob);
    const dayName = getDayOfWeek(dob);
    const nextBirthday = calculateNextBirthday(dob);
    
    // Show result section
    elements.resultSection.classList.add('show');
    elements.resultSection.setAttribute('aria-hidden', 'false');
    
    // Animate numbers with delay for staggered effect
    setTimeout(() => {
        animateNumber(elements.yearsDisplay, age.years);
    }, 100);
    
    setTimeout(() => {
        animateNumber(elements.monthsDisplay, age.months);
    }, 200);
    
    setTimeout(() => {
        animateNumber(elements.daysDisplay, age.days);
    }, 300);
    
    setTimeout(() => {
        elements.dayOfBirth.textContent = dayName;
    }, 400);
    
    setTimeout(() => {
        animateNumber(elements.totalDays, totalDays);
    }, 500);
    
    setTimeout(() => {
        elements.nextBirthday.textContent = nextBirthday.formattedDate;
    }, 600);
    
    setTimeout(() => {
        elements.birthdayCountdown.textContent = 
            `${nextBirthday.days}d ${nextBirthday.hours}h ${nextBirthday.minutes}m`;
    }, 700);
}

/**
 * Hide results
 */
function hideResults() {
    elements.resultSection.classList.remove('show');
    elements.resultSection.setAttribute('aria-hidden', 'true');
}

// =====================================================
// Event Handlers
// =====================================================

/**
 * Handle date input change
 */
function handleDateInput() {
    const validation = validateDOB();
    
    if (!validation.isValid) {
        showError(validation.message);
    } else {
        clearError();
        elements.calculateBtn.disabled = false;
        
        // Save to localStorage
        localStorage.setItem(STORAGE_KEY, elements.dobInput.value);
    }
}

/**
 * Handle form submission
 */
function handleFormSubmit(e) {
    e.preventDefault();
    
    const validation = validateDOB();
    
    if (!validation.isValid) {
        showError(validation.message);
        return;
    }
    
    const dob = new Date(elements.dobInput.value);
    displayResults(dob);
}

/**
 * Handle reset button click
 */
function handleReset() {
    elements.dobInput.value = '';
    clearError();
    elements.calculateBtn.disabled = true;
    hideResults();
    localStorage.removeItem(STORAGE_KEY);
    elements.dobInput.focus();
}

/**
 * Handle theme toggle
 */
function handleThemeToggle() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    if (newTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        elements.themeIcon.className = 'fas fa-sun';
        elements.themeToggleBtn.setAttribute('aria-label', 'Switch to light mode');
    } else {
        document.documentElement.removeAttribute('data-theme');
        elements.themeIcon.className = 'fas fa-moon';
        elements.themeToggleBtn.setAttribute('aria-label', 'Switch to dark mode');
    }
    
    localStorage.setItem(THEME_KEY, newTheme);
}

// =====================================================
// Theme Management
// =====================================================

/**
 * Initialize theme based on preference
 */
function initTheme() {
    // Check for saved preference
    const savedTheme = localStorage.getItem(THEME_KEY);
    
    // Check for system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        elements.themeIcon.className = 'fas fa-sun';
        elements.themeToggleBtn.setAttribute('aria-label', 'Switch to light mode');
    }
}

// =====================================================
// localStorage Functions
// =====================================================

/**
 * Restore last entered DOB
 */
function restoreLastDOB() {
    const savedDOB = localStorage.getItem(STORAGE_KEY);
    
    if (savedDOB) {
        elements.dobInput.value = savedDOB;
        
        const validation = validateDOB();
        if (validation.isValid) {
            elements.calculateBtn.disabled = false;
            
            // Optionally auto-calculate on restore
            // const dob = new Date(savedDOB);
            // displayResults(dob);
        }
    }
}

// =====================================================
// Initialize Application
// =====================================================

/**
 * Set up max date (today) for date input
 */
function setMaxDate() {
    const today = new Date().toISOString().split('T')[0];
    elements.dobInput.setAttribute('max', today);
}

/**
 * Initialize all event listeners
 */
function initEventListeners() {
    // Form submission
    elements.ageForm.addEventListener('submit', handleFormSubmit);
    
    // Input change
    elements.dobInput.addEventListener('input', handleDateInput);
    
    // Reset button
    elements.resetBtn.addEventListener('click', handleReset);
    
    // Theme toggle
    elements.themeToggleBtn.addEventListener('click', handleThemeToggle);
    
    // Keyboard accessibility for theme toggle
    elements.themeToggleBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleThemeToggle();
        }
    });
    
    // System theme change listener
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem(THEME_KEY)) {
            initTheme();
        }
    });
}

/**
 * Main initialization function
 */
function init() {
    setMaxDate();
    initTheme();
    initEventListeners();
    restoreLastDOB();
}

// Start the application when DOM is ready
document.addEventListener('DOMContentLoaded', init);
