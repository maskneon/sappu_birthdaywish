// Audio Management
const music = new Audio('assets/music/love.mp3');
music.loop = true;

function toggleMusic() {
    const btn = document.getElementById('music-icon');
    if (music.paused) {
        music.play();
        btn.innerText = '⏸️';
        localStorage.setItem('musicPlaying', 'true');
    } else {
        music.pause();
        btn.innerText = '🎵';
        localStorage.setItem('musicPlaying', 'false');
    }
}

// Theme Management
function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

// Petals
function startPetals() {
    setInterval(() => {
        const p = document.createElement('div');
        p.className = 'petal';
        p.innerHTML = '🌸';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 5000);
    }, 400);
}

// Runaway No Button
function moveNo() {
    const btn = document.getElementById('no-btn');
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    btn.style.position = 'fixed';
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
}

// Initialize
window.onload = () => {
    if (localStorage.getItem('theme') === 'light') document.body.classList.add('light-mode');
    if (localStorage.getItem('musicPlaying') === 'true') {
        music.play().catch(() => console.log("Click anywhere to start music"));
    }
    startPetals();
};