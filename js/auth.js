const AuthService = (() => {
    let currentUser = null;
    const SESSION_STORAGE_KEY = 'visualtv_user';

    return {
        async login(email, password) {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (!email || !password) {
                        reject(new Error('Email and password are required'));
                        return;
                    }

                    currentUser = {
                        email: email,
                        avatar: email.charAt(0).toUpperCase(),
                        loginTime: new Date(),
                        token: 'demo_token_' + Math.random().toString(36).substr(2, 9)
                    };

                    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(currentUser));
                    resolve(currentUser);
                }, 600);
            });
        },

        logout() {
            currentUser = null;
            sessionStorage.removeItem(SESSION_STORAGE_KEY);
            return Promise.resolve();
        },

        getCurrentUser() {
            if (!currentUser) {
                const stored = sessionStorage.getItem(SESSION_STORAGE_KEY);
                if (stored) {
                    currentUser = JSON.parse(stored);
                }
            }
            return currentUser;
        },

        isLoggedIn() {
            return this.getCurrentUser() !== null;
        },

        getAvatarInitials() {
            const user = this.getCurrentUser();
            return user ? user.avatar : 'U';
        }
    };
})();