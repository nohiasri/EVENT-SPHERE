// script.js

// Back button functionality
function goBack() {
    window.history.back();
}

// Handle booking button clicks on package detail pages
function bookEvent(eventType) {
    localStorage.setItem('eventType', eventType);
    window.location.href = 'book-slot.html';
}

// Initialize booking page with event type
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('book-slot.html')) {
        const eventType = localStorage.getItem('eventType');
        if (eventType) {
            document.getElementById('booking-title').textContent = `Book Your ${eventType} Slot`;
        }
    }
    // Update navigation based on login state
    updateNavigation();
});

// Confirm booking and redirect to home page
function confirmBooking() {
    const date = document.getElementById('event-date').value;
    const time = document.getElementById('event-time').value;
    const guests = document.getElementById('guests').value;

    if (date && time && guests) {
        alert('Booking confirmed! Thank you for choosing EventSphere.');
        localStorage.removeItem('eventType');
        window.location.href = 'index.html';
    } else {
        alert('Please fill in all fields to confirm your booking.');
    }
}

// View packages
function viewPackages(eventType) {
    document.querySelector('.booking-form').style.display = 'none';
    document.querySelector('.package-view').style.display = 'block';
    document.querySelector('.info-display').style.display = 'none';
}

// Show additional info
function showInfo(type) {
    document.querySelector('.booking-form').style.display = 'none';
    document.querySelector('.package-view').style.display = 'none';
    document.querySelector('.info-display').style.display = 'block';
}

// Submit booking from event pages
function submitBooking(eventType) {
    alert(`Booking submitted for ${eventType}!`);
    document.querySelector('.booking-form').style.display = 'none';
}

// Update navigation based on login state
function updateNavigation() {
    const loggedInUser = localStorage.getItem('loggedInUser');
    const loginLink = document.querySelector('.login-link');
    const registerLink = document.querySelector('.register-link');
    const logoutLink = document.querySelector('.logout');

    if (loggedInUser) {
        if (loginLink) loginLink.style.display = 'none';
        if (registerLink) registerLink.style.display = 'none';
        if (logoutLink) logoutLink.style.display = 'list-item';
    } else {
        if (loginLink) loginLink.style.display = 'list-item';
        if (registerLink) registerLink.style.display = 'list-item';
        if (logoutLink) logoutLink.style.display = 'none';
    }
}

// Logout functionality
function logout() {
    localStorage.removeItem('loggedInUser');
    updateNavigation();
    alert('Logged out successfully!');
    window.location.href = 'index.html';
}

// Login functionality
function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;

    if (username === '' || password === '') {
        alert('Please fill in all fields');
        return;
    }

    const storedUser = JSON.parse(localStorage.getItem('users') || '[]').find(
        user => user.username === username && user.password === password
    );

    if (storedUser) {
        alert('Login successful!');
        localStorage.setItem('loggedInUser', username);
        updateNavigation();
        window.location.href = 'index.html';
    } else {
        alert('Invalid username or password');
    }

    if (remember) {
        localStorage.setItem('rememberedUsername', username);
    } else {
        localStorage.removeItem('rememberedUsername');
    }
}

// Register functionality
function register() {
    const fullname = document.getElementById('fullname').value;
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const terms = document.getElementById('terms').checked;

    if (!fullname || !username || !email || !password || !confirmPassword || !terms) {
        alert('Please fill in all fields and agree to the terms');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(user => user.username === username)) {
        alert('Username already taken');
        return;
    }
    if (users.some(user => user.email === email)) {
        alert('Email already registered');
        return;
    }

    const newUser = { fullname, username, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful! Please log in.');
    window.location.href = 'login.html';
}

// Food menu toggling (if used in wedding-food.html or similar)
function showMenu(type) {
    document.querySelectorAll('.food-menu').forEach(menu => menu.style.display = 'none');
    document.getElementById(type).style.display = 'block';
}

// Ensure navigation updates on every page load
document.addEventListener('DOMContentLoaded', updateNavigation);