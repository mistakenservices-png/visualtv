document.addEventListener('DOMContentLoaded', () => {
    const loginContainer = document.getElementById('loginContainer');
    const loginForm = document.getElementById('loginForm');
    const appContainer = document.getElementById('appContainer');
    const logoutBtn = document.getElementById('logoutBtn');
    const profileAvatar = document.getElementById('profileAvatar');

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('loginError');

        try {
            const user = await AuthService.login(email, password);
            
            loginContainer.classList.add('hidden');
            appContainer.classList.remove('hidden');
            
            profileAvatar.textContent = user.avatar;
            
            Router.loadPage('home');
            
            loginForm.reset();
            errorDiv.classList.remove('show');
            
            console.log('Login successful:', user.email);
            
        } catch (error) {
            errorDiv.textContent = error.message || 'Login failed. Please try again.';
            errorDiv.classList.add('show');
            console.error('Login error:', error);
        }
    });

    logoutBtn.addEventListener('click', async () => {
        try {
            await AuthService.logout();
            
            loginContainer.classList.remove('hidden');
            appContainer.classList.add('hidden');
            
            document.getElementById('pageContainer').innerHTML = '';
            
            profileAvatar.textContent = 'U';
            
            console.log('Logout successful');
            
        } catch (error) {
            console.error('Logout error:', error);
        }
    });

    const currentUser = AuthService.getCurrentUser();
    if (currentUser) {
        loginContainer.classList.add('hidden');
        appContainer.classList.remove('hidden');
        profileAvatar.textContent = currentUser.avatar;
        Router.loadPage('home');
    }
});