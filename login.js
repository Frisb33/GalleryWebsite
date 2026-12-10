document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const formStatus = document.getElementById('formStatus');
    const rememberMe = document.getElementById('rememberMe');

    // Check if already logged in, redirect to home
    if (sessionStorage.getItem('isLoggedIn') === 'true') {
        window.location.href = 'index.html';
        return;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        if (!emailInput.value.trim()) {
            emailError.textContent = 'Email/Username is required.';
            valid = false;
        } else {
            emailError.textContent = '';
        }

        if (!passwordInput.value) {
            passwordError.textContent = 'Password is required.';
            valid = false;
        } else {
            passwordError.textContent = '';
        }

        if (!valid) return;

        sessionStorage.setItem('isLoggedIn', 'true');
        if (rememberMe.checked) {
            localStorage.setItem('rememberMe', 'true');
        } else {
            localStorage.removeItem('rememberMe');
        }

        formStatus.textContent = 'Login successful! Redirecting...';
        formStatus.className = 'status-message success';
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 800);
    });
});
