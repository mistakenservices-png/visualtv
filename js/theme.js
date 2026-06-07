const ThemeService = (() => {
    const THEME_STORAGE_KEY = 'visualtv_theme';
    const LIGHT_THEME = 'light';
    const DARK_THEME = 'dark';

    function getCurrentTheme() {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        if (stored) return stored;

        return window.matchMedia('(prefers-color-scheme: dark)').matches ? DARK_THEME : LIGHT_THEME;
    }

    function applyTheme(theme) {
        const root = document.documentElement;
        
        if (theme === LIGHT_THEME) {
            root.style.setProperty('--bg-dark', '#ffffff');
            root.style.setProperty('--bg-secondary', '#f5f5f5');
            root.style.setProperty('--text-primary', '#141414');
            root.style.setProperty('--text-secondary', '#555555');
            document.body.classList.add('light-theme');
            document.body.classList.remove('dark-theme');
        } else {
            root.style.setProperty('--bg-dark', '#141414');
            root.style.setProperty('--bg-secondary', '#1a1a1a');
            root.style.setProperty('--text-primary', '#ffffff');
            root.style.setProperty('--text-secondary', '#b3b3b3');
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
        }

        localStorage.setItem(THEME_STORAGE_KEY, theme);
    }

    return {
        init() {
            const theme = getCurrentTheme();
            applyTheme(theme);
        },

        toggleTheme() {
            const currentTheme = getCurrentTheme();
            const newTheme = currentTheme === DARK_THEME ? LIGHT_THEME : DARK_THEME;
            applyTheme(newTheme);
            return newTheme;
        },

        setTheme(theme) {
            if (theme === LIGHT_THEME || theme === DARK_THEME) {
                applyTheme(theme);
            }
        },

        getTheme() {
            return getCurrentTheme();
        }
    };
})();