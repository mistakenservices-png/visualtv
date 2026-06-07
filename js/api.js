const APIService = (() => {
    async function fetchData(url) {
        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error(`Fetch error from ${url}:`, error);
            throw error;
        }
    }

    return {
        async getTrendingMovies() {
            const url = `${CONFIG.TMDB_BASE_URL}/trending/movie/week?api_key=${CONFIG.TMDB_API_KEY}`;
            const data = await fetchData(url);
            return data.results ? data.results.slice(0, 10) : [];
        },

        async getPopularMovies() {
            const url = `${CONFIG.TMDB_BASE_URL}/movie/popular?api_key=${CONFIG.TMDB_API_KEY}&page=1`;
            const data = await fetchData(url);
            return data.results ? data.results.slice(0, 10) : [];
        },

        async getTopRatedMovies(page = 1) {
            const url = `${CONFIG.TMDB_BASE_URL}/movie/top_rated?api_key=${CONFIG.TMDB_API_KEY}&page=${page}`;
            const data = await fetchData(url);
            return data.results ? data.results : [];
        },

        async getTopAiringAnime() {
            const url = `${CONFIG.JIKAN_API_URL}/top/anime?filter=airing&limit=10`;
            const data = await fetchData(url);
            return data.data ? data.data : [];
        },

        async getTopAnime(page = 1) {
            const url = `${CONFIG.JIKAN_API_URL}/top/anime?page=${page}&limit=${CONFIG.ITEMS_PER_PAGE}`;
            const data = await fetchData(url);
            return data.data ? data.data : [];
        },

        async getLiveChannels() {
            const url = `${CONFIG.IPTV_API_URL}/channels.json?limit=50`;
            const data = await fetchData(url);
            return Array.isArray(data) ? data.slice(0, 20) : [];
        }
    };
})();