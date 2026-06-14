// Authentication JavaScript
// Session Management Functions
const SessionManager = {
    setSession(userData) {
        sessionStorage.setItem('currentUser', JSON.stringify(userData));
        sessionStorage.setItem('isLoggedIn', 'true');
    },

    getSession() {
        const userData = sessionStorage.getItem('currentUser');
        return userData ? JSON.parse(userData) : null;
    },

    clearSession() {
        sessionStorage.removeItem('currentUser');
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('prescriptions');
    },

    isLoggedIn() {
        return sessionStorage.getItem('isLoggedIn') === 'true';
    }
};

// Check if already logged in
if (window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html')) {
    if (SessionManager.isLoggedIn()) {
        window.location.href = 'dashboard.html';
    }
}

// Login Form Handler
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Get all registered users from localStorage
        const users = JSON.parse(localStorage.getItem('mediBotUsers')) || [];
        
        // Find user with matching credentials
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Don't store password in session
            const { password, ...userWithoutPassword } = user;
            SessionManager.setSession(userWithoutPassword);
            
            alert('Login successful!');
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid email or password. Please try again.');
        }
    });
}

// Registration Form Handler
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const age = document.getElementById('age').value;
        const gender = document.getElementById('gender').value;
        const bloodGroup = document.getElementById('bloodGroup').value;
        const medicalConditions = document.getElementById('medicalConditions').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Validation
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        if (password.length < 6) {
            alert('Password must be at least 6 characters long!');
            return;
        }

        // Get existing users
        const users = JSON.parse(localStorage.getItem('mediBotUsers')) || [];
        
        // Check if email already exists
        if (users.some(u => u.email === email)) {
            alert('Email already registered! Please login instead.');
            return;
        }

        // Create new user object
        const newUser = {
            id: Date.now().toString(),
            fullName,
            email,
            age,
            gender,
            bloodGroup,
            medicalConditions,
            password,
            registeredDate: new Date().toISOString()
        };

        // Save to localStorage
        users.push(newUser);
        localStorage.setItem('mediBotUsers', JSON.stringify(users));

        // Auto login after registration
        const { password: pwd, ...userWithoutPassword } = newUser;
        SessionManager.setSession(userWithoutPassword);

        alert('Registration successful! Welcome to Medi Bot!');
        window.location.href = 'dashboard.html';
    });
}
