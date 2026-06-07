const Router = (() => {
    const pageContainer = document.getElementById('pageContainer');
    let currentPage = 'home';

    async function loadPage(pageName) {
        try {
            pageContainer.innerHTML = '<div class="loading-spinner"><div class="spinner"></div></div>';
            
            const response = await fetch(`pages/${pageName}.html`);
            
            if (!response.ok) {
                throw new Error(`Failed to load ${pageName}.html`);
            }
            
            const html = await response.text();
            pageContainer.innerHTML = html;
            
            currentPage = pageName;
            
            updateActiveNavLink(pageName);
            
            window.scrollTo(0, 0);
            
            const initFunc = window[`init${pageName.charAt(0).toUpperCase() + pageName.slice(1)}Page`];
            if (typeof initFunc === 'function') {
                await initFunc();
            }
            
        } catch (error) {
            console.error(`Error loading page ${pageName}:`, error);
            pageContainer.innerHTML = `
                <div class="error-message">
                    ⚠ Error loading page. Please refresh and try again.
                </div>
            `;
        }
    }

    function updateActiveNavLink(pageName) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            if (link.getAttribute('data-page') === pageName) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    function getCurrentPage() {
        return currentPage;
    }

    return {
        loadPage,
        getCurrentPage
    };
})();

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            Router.loadPage(page);
        });
    });
});