// Authentication System
const LOGIN_CREDENTIALS = {
    email: 'team8seproject@gmail.com',
    password: 'saurabh@team8'
};

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('isLoggedIn') === 'true';
}

// Get current user email
function getCurrentUser() {
    return localStorage.getItem('userEmail') || '';
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');
    
    // Validate credentials
    if (email === LOGIN_CREDENTIALS.email && password === LOGIN_CREDENTIALS.password) {
        // Set login state
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        
        // Close modal
        closeLoginModal();
        
        // Update UI
        updateLoginUI();
        
        // Also trigger a custom event for login
        window.dispatchEvent(new CustomEvent('userLoggedIn'));
        
        // Force check login status on appointment page immediately
        // Check multiple times to ensure it works
        setTimeout(() => {
            if (window.checkLoginStatus) {
                window.checkLoginStatus();
            }
        }, 10);
        
        setTimeout(() => {
            if (window.checkLoginStatus) {
                window.checkLoginStatus();
            }
            if (window.updateAppointmentPageAfterLogin) {
                window.updateAppointmentPageAfterLogin();
            }
        }, 100);
        
        setTimeout(() => {
            if (window.checkLoginStatus) {
                window.checkLoginStatus();
            }
        }, 300);
        
        // Also check if we're on appointment page and directly update
        if (window.location.pathname.includes('appointment.html') || window.location.hash === '#appointment') {
            const appointmentFormContainer = document.getElementById('appointmentFormContainer');
            const loginRequiredMessage = document.getElementById('loginRequiredMessage');
            
            if (appointmentFormContainer) {
                appointmentFormContainer.style.display = 'block';
                appointmentFormContainer.classList.add('show');
            }
            if (loginRequiredMessage) {
                loginRequiredMessage.style.display = 'none';
            }
        }
        
        // Show success message
        showNotification('Login successful! Welcome back.', 'success');
        
        // Clear form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.reset();
        }
    } else {
        // Show error
        errorDiv.style.display = 'block';
        errorDiv.textContent = 'Invalid email or password. Please try again.';
        errorDiv.style.animation = 'shake 0.5s';
        
        setTimeout(() => {
            errorDiv.style.animation = '';
        }, 500);
    }
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        updateLoginUI();
        
        // Update appointment page if open
        if (typeof checkLoginStatus === 'function') {
            checkLoginStatus();
        }
        
        // Trigger logout event
        window.dispatchEvent(new CustomEvent('userLoggedOut'));
        
        showNotification('You have been logged out successfully.', 'info');
    }
}

// Open Login Modal
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Focus on email input
        setTimeout(() => {
            document.getElementById('loginEmail').focus();
        }, 100);
    }
}

// Close Login Modal
function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        
        // Clear form and errors
        document.getElementById('loginForm').reset();
        const errorDiv = document.getElementById('loginError');
        if (errorDiv) {
            errorDiv.style.display = 'none';
            errorDiv.textContent = '';
        }
    }
}

// Update Login UI
function updateLoginUI() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userEmail = localStorage.getItem('userEmail') || '';
    
    const loginMenuItem = document.getElementById('loginMenuItem');
    const userMenuItem = document.getElementById('userMenuItem');
    const userEmailSpan = document.getElementById('userEmail');
    
    if (loginMenuItem && userMenuItem) {
        if (isLoggedIn) {
            loginMenuItem.style.display = 'none';
            userMenuItem.style.display = 'block';
            if (userEmailSpan) {
                userEmailSpan.textContent = userEmail;
            }
        } else {
            loginMenuItem.style.display = 'block';
            userMenuItem.style.display = 'none';
        }
    }
}

// Check login before booking
function checkLoginBeforeBooking(callback) {
    if (isLoggedIn()) {
        callback();
    } else {
        showNotification('Please login first to book an appointment.', 'warning');
        setTimeout(() => {
            openLoginModal();
        }, 500);
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('loginModal');
    if (event.target === modal) {
        closeLoginModal();
    }
});

// Close modal on ESC key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeLoginModal();
    }
});

// Initialize UI on page load
document.addEventListener('DOMContentLoaded', function() {
    updateLoginUI();
});

