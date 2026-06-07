const SocialService = (() => {
    const SOCIAL_URLS = {
        twitter: 'https://twitter.com/intent/tweet',
        facebook: 'https://www.facebook.com/sharer/sharer.php',
        reddit: 'https://reddit.com/submit',
        pinterest: 'https://pinterest.com/pin/create/button/'
    };

    function encodeUrl(url) {
        return encodeURIComponent(url);
    }

    function encodeText(text) {
        return encodeURIComponent(text);
    }

    return {
        shareToTwitter(url, text) {
            const twitterUrl = `${SOCIAL_URLS.twitter}?url=${encodeUrl(url)}&text=${encodeText(text)}`;
            window.open(twitterUrl, '_blank', 'width=600,height=400');
        },

        shareToFacebook(url) {
            const facebookUrl = `${SOCIAL_URLS.facebook}?u=${encodeUrl(url)}`;
            window.open(facebookUrl, '_blank', 'width=600,height=400');
        },

        shareToReddit(url, title) {
            const redditUrl = `${SOCIAL_URLS.reddit}?url=${encodeUrl(url)}&title=${encodeText(title)}`;
            window.open(redditUrl, '_blank', 'width=600,height=400');
        },

        shareToPinterest(url, description) {
            const pinterestUrl = `${SOCIAL_URLS.pinterest}?url=${encodeUrl(url)}&description=${encodeText(description)}`;
            window.open(pinterestUrl, '_blank', 'width=600,height=400');
        },

        copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                alert('Link copied to clipboard!');
            }).catch(err => {
                console.error('Failed to copy:', err);
            });
        },

        generateShareLink(contentId, contentType) {
            const baseUrl = window.location.origin;
            return `${baseUrl}/?share=${contentType}-${contentId}`;
        },

        getShareButtons(contentId, contentType, title, description) {
            const shareUrl = this.generateShareLink(contentId, contentType);
            
            return {
                twitter: {
                    name: 'Twitter',
                    icon: '𝕏',
                    onClick: () => this.shareToTwitter(shareUrl, title)
                },
                facebook: {
                    name: 'Facebook',
                    icon: 'f',
                    onClick: () => this.shareToFacebook(shareUrl)
                },
                reddit: {
                    name: 'Reddit',
                    icon: '🔴',
                    onClick: () => this.shareToReddit(shareUrl, title)
                },
                pinterest: {
                    name: 'Pinterest',
                    icon: 'P',
                    onClick: () => this.shareToPinterest(shareUrl, description)
                },
                copy: {
                    name: 'Copy Link',
                    icon: '📋',
                    onClick: () => this.copyToClipboard(shareUrl)
                }
            };
        }
    };
})();