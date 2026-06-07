const UIUtils = (() => {
    function createContentCard(item, type = 'movie') {
        const card = document.createElement('div');
        card.className = 'content-card';
        
        let posterUrl = '';
        let title = '';
        let rating = 0;
        let year = '';

        if (type === 'movie' || type === 'tv') {
            posterUrl = item.poster_path 
                ? `${CONFIG.TMDB_IMAGE_BASE_URL}/w200${item.poster_path}`
                : 'https://via.placeholder.com/200x300?text=No+Image';
            title = item.title || item.name || 'Unknown';
            rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';
            year = (item.release_date || item.first_air_date || '').split('-')[0];
        } else if (type === 'anime') {
            posterUrl = item.images?.jpg?.image_url || 'https://via.placeholder.com/200x300?text=No+Image';
            title = item.title || item.title_english || 'Unknown';
            rating = item.score ? item.score.toFixed(1) : 'N/A';
            year = item.year || 'N/A';
        } else if (type === 'channel') {
            posterUrl = item.logo || 'https://via.placeholder.com/200x300?text=No+Logo';
            title = item.name || 'Unknown';
            rating = 'LIVE';
            year = item.country || 'International';
        }

        card.innerHTML = `
            <img src="${posterUrl}" alt="${title}" loading="lazy">
            <div class="content-card-overlay">
                <div class="content-card-title">${title}</div>
                <div class="content-card-meta">${year}</div>
                <div class="content-card-rating">
                    ⭐ ${rating}
                </div>
            </div>
        `;

        return card;
    }

    function renderPlaceholders(container, count = 5) {
        container.innerHTML = '';
        for (let i = 0; i < count; i++) {
            const placeholder = document.createElement('div');
            placeholder.className = 'placeholder-card';
            container.appendChild(placeholder);
        }
    }

    function showError(container, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = `⚠ ${message}`;
        container.innerHTML = '';
        container.appendChild(errorDiv);
    }

    function showEmptyState(container, message = 'No content available') {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'empty-state';
        emptyDiv.innerHTML = `
            <div class="empty-state-icon">🎬</div>
            <div class="empty-state-text">${message}</div>
        `;
        container.innerHTML = '';
        container.appendChild(emptyDiv);
    }

    function setupCarouselButtons(prevBtnSelector, nextBtnSelector, carouselSelector) {
        const prevBtn = document.querySelector(prevBtnSelector);
        const nextBtn = document.querySelector(nextBtnSelector);
        const carousel = document.querySelector(carouselSelector);
        
        if (!prevBtn || !nextBtn || !carousel) return;
        
        prevBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: -300, behavior: 'smooth' });
        });
        
        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: 300, behavior: 'smooth' });
        });
    }

    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    return {
        createContentCard,
        renderPlaceholders,
        showError,
        showEmptyState,
        setupCarouselButtons,
        delay
    };
})();