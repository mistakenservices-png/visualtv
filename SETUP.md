# VisualTV Setup Guide

## Prerequisites
- Node.js (for http-server) OR Python 3
- Modern web browser
- TMDB API key

## Installation Steps

### 1. Clone Repository
```bash
git clone https://github.com/mistakenservices-png/visualtv.git
cd visualtv
```

### 2. Get API Keys

#### TMDB API (Required)
- Visit https://www.themoviedb.org/settings/api
- Create account and request API key
- Copy your API key

#### Jikan API (Free - No Key)
- https://jikan.moe/

#### IPTV-Org API (Free - No Key)
- https://api.iptv-org.com/

### 3. Configure API Keys

Edit `js/config.js`:
```javascript
const CONFIG = {
    TMDB_API_KEY: 'YOUR_ACTUAL_API_KEY_HERE',
    TMDB_BASE_URL: 'https://api.themoviedb.org/3',
    TMDB_IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
    JIKAN_API_URL: 'https://api.jikan.moe/v4',
    IPTV_API_URL: 'https://api.iptv-org.com',
};
```

### 4. Start Development Server

Using Python:
```bash
python3 -m http.server 8000
```

Using Node.js:
```bash
npm install http-server -g
http-server -p 8000
```

Using PHP:
```bash
php -S localhost:8000
```

### 5. Open in Browser
Navigate to: `http://localhost:8000`

### 6. Login
- Email: any@email.com
- Password: any password

## Troubleshooting

- **CORS Error:** Use local server, not file:// protocol
- **API fails:** Check API key in config.js
- **Images not loading:** Verify TMDB_IMAGE_BASE_URL
- **Theme not working:** Clear browser cache
