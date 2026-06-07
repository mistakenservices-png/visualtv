const SearchService = (() => {
    let searchHistory = [];
    const HISTORY_STORAGE_KEY = 'visualtv_search_history';

    function loadHistory() {
        const stored = localStorage.getItem(HISTORY_STORAGE_KEY);
        searchHistory = stored ? JSON.parse(stored) : [];
    }

    function saveHistory() {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(searchHistory.slice(0, 20)));
    }

    return {
        async search(query, type = 'all') {
            if (!query || query.length < 2) return [];

            try {
                let results = [];

                if (type === 'all' || type === 'movie') {
                    const movieUrl = `${CONFIG.TMDB_BASE_URL}/search/movie?api_key=${CONFIG.TMDB_API_KEY}&query=${encodeURIComponent(query)}`;
                    const movieData = await fetch(movieUrl).then(r => r.json());
                    results = results.concat((movieData.results || []).map(m => ({ ...m, media_type: 'movie' })));
                }

                if (type === 'all' || type === 'tv') {
                    const tvUrl = `${CONFIG.TMDB_BASE_URL}/search/tv?api_key=${CONFIG.TMDB_API_KEY}&query=${encodeURIComponent(query)}`;
                    const tvData = await fetch(tvUrl).then(r => r.json());
                    results = results.concat((tvData.results || []).map(t => ({ ...t, media_type: 'tv' })));
                }

                if (type === 'all' || type === 'anime') {
                    const animeUrl = `${CONFIG.JIKAN_API_URL}/anime?query=${encodeURIComponent(query)}&limit=10`;
                    const animeData = await fetch(animeUrl).then(r => r.json());
                    results = results.concat((animeData.data || []).map(a => ({ ...a, media_type: 'anime' })));
                }

                this.addToHistory(query);
                return results;
            } catch (error) {
                console.error('Search error:', error);
                return [];
            }
        },

        async getGenres(type = 'movie') {
            try {
                if (type === 'anime') {
                    const url = `${CONFIG.JIKAN_API_URL}/genres/anime`;
                    const data = await fetch(url).then(r => r.json());
                    return data.data || [];
                } else {
                    const url = `${CONFIG.TMDB_BASE_URL}/genre/${type}/list?api_key=${CONFIG.TMDB_API_KEY}`;
                    const data = await fetch(url).then(r => r.json());
                    return data.genres || [];
                }
            } catch (error) {
                console.error('Genre fetch error:', error);
                return [];
            }
        },

        async filterContent(type, filters) {
            try {
                let url = `${CONFIG.TMDB_BASE_URL}/${type}`;
                let params = `api_key=${CONFIG.TMDB_API_KEY}`;

                if (filters.genre) params += `&with_genres=${filters.genre}`;
                if (filters.year) params += `&primary_release_year=${filters.year}`;
                if (filters.rating) params += `&vote_average.gte=${filters.rating}`;
                if (filters.sortBy) params += `&sort_by=${filters.sortBy}`;

                const response = await fetch(`${url}?${params}`);
                const data = await response.json();
                return data.results || [];
            } catch (error) {
                console.error('Filter error:', error);
                return [];
            }
        },

        addToHistory(query) {
            if (!searchHistory.includes(query)) {
                searchHistory.unshift(query);
                if (searchHistory.length > 20) searchHistory.pop();
                saveHistory();
            }
        },

        getHistory() {
            loadHistory();
            return searchHistory;
        },

        clearHistory() {
            searchHistory = [];
            localStorage.removeItem(HISTORY_STORAGE_KEY);
        }
    };
})();