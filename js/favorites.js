const FavoritesService = (() => {
    let favorites = [];
    const FAVORITES_STORAGE_KEY = 'visualtv_favorites';

    function loadFavorites() {
        const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
        favorites = stored ? JSON.parse(stored) : [];
    }

    function saveFavorites() {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    }

    return {
        addToFavorites(item) {
            loadFavorites();
            if (!favorites.find(f => f.id === item.id)) {
                favorites.push({
                    ...item,
                    addedDate: new Date().toISOString()
                });
                saveFavorites();
                return true;
            }
            return false;
        },

        removeFromFavorites(itemId) {
            loadFavorites();
            favorites = favorites.filter(f => f.id !== itemId);
            saveFavorites();
            return true;
        },

        isFavorite(itemId) {
            loadFavorites();
            return favorites.some(f => f.id === itemId);
        },

        getFavorites() {
            loadFavorites();
            return favorites;
        },

        getFavoritesByType(type) {
            loadFavorites();
            return favorites.filter(f => f.media_type === type);
        },

        clearFavorites() {
            favorites = [];
            localStorage.removeItem(FAVORITES_STORAGE_KEY);
        },

        getFavoritesCount() {
            loadFavorites();
            return favorites.length;
        }
    };
})();