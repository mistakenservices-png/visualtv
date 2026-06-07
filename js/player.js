const VideoPlayer = (() => {
    let currentPlayer = null;
    let isFullscreen = false;

    function createPlayer(container, videoSource) {
        const player = document.createElement('div');
        player.className = 'video-player';
        player.innerHTML = `
            <video id="mainVideo" width="100%" height="100%" controls>
                <source src="${videoSource}" type="video/mp4">
                Your browser does not support the video tag.
            </video>
            <div class="player-controls">
                <div class="player-progress">
                    <div class="progress-bar"></div>
                    <div class="progress-loaded"></div>
                </div>
                <div class="player-bottom-controls">
                    <div class="player-left">
                        <button class="player-btn play-pause-btn">▶</button>
                        <div class="volume-control">
                            <button class="player-btn volume-btn">🔊</button>
                            <input type="range" class="volume-slider" min="0" max="100" value="100">
                        </div>
                        <span class="current-time">0:00</span> / <span class="duration">0:00</span>
                    </div>
                    <div class="player-right">
                        <div class="quality-selector">
                            <button class="player-btn">HD ▼</button>
                            <div class="quality-menu hidden">
                                <option value="auto">Auto</option>
                                <option value="1080">1080p</option>
                                <option value="720">720p</option>
                                <option value="480">480p</option>
                            </div>
                        </div>
                        <button class="player-btn fullscreen-btn">⛶</button>
                    </div>
                </div>
            </div>
        `;

        container.appendChild(player);
        setupPlayerControls();
        currentPlayer = player;
        return player;
    }

    function setupPlayerControls() {
        const video = currentPlayer.querySelector('video');
        const playPauseBtn = currentPlayer.querySelector('.play-pause-btn');
        const volumeBtn = currentPlayer.querySelector('.volume-btn');
        const volumeSlider = currentPlayer.querySelector('.volume-slider');
        const fullscreenBtn = currentPlayer.querySelector('.fullscreen-btn');
        const progressBar = currentPlayer.querySelector('.progress-bar');
        const currentTimeEl = currentPlayer.querySelector('.current-time');
        const durationEl = currentPlayer.querySelector('.duration');

        playPauseBtn.addEventListener('click', () => {
            if (video.paused) {
                video.play();
                playPauseBtn.textContent = '⏸';
            } else {
                video.pause();
                playPauseBtn.textContent = '▶';
            }
        });

        volumeSlider.addEventListener('input', (e) => {
            video.volume = e.target.value / 100;
        });

        volumeBtn.addEventListener('click', () => {
            if (video.muted) {
                video.muted = false;
                volumeBtn.textContent = '🔊';
            } else {
                video.muted = true;
                volumeBtn.textContent = '🔇';
            }
        });

        video.addEventListener('timeupdate', () => {
            const percent = (video.currentTime / video.duration) * 100;
            progressBar.style.width = percent + '%';
            currentTimeEl.textContent = formatTime(video.currentTime);
        });

        video.addEventListener('loadedmetadata', () => {
            durationEl.textContent = formatTime(video.duration);
        });

        fullscreenBtn.addEventListener('click', () => {
            if (!isFullscreen) {
                if (currentPlayer.requestFullscreen) {
                    currentPlayer.requestFullscreen();
                    isFullscreen = true;
                    fullscreenBtn.textContent = '⛶';
                }
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                    isFullscreen = false;
                }
            }
        });
    }

    function formatTime(seconds) {
        if (!seconds) return '0:00';
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }

    return {
        createPlayer,
        play() {
            if (currentPlayer) {
                currentPlayer.querySelector('video').play();
            }
        },
        pause() {
            if (currentPlayer) {
                currentPlayer.querySelector('video').pause();
            }
        },
        setVolume(level) {
            if (currentPlayer) {
                currentPlayer.querySelector('video').volume = level;
            }
        },
        getCurrentTime() {
            if (currentPlayer) {
                return currentPlayer.querySelector('video').currentTime;
            }
            return 0;
        },
        setCurrentTime(time) {
            if (currentPlayer) {
                currentPlayer.querySelector('video').currentTime = time;
            }
        }
    };
})();