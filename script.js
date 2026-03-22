// Базы видео ID
const videos = {
    popular: [
        '9bZkp7q19f0', // Gangnam Style
        'kJQP7kiw5Fk', // Despacito
        'OPf0YbXqDm0', // Uptown Funk
        'RgKAFK5djSk', // See You Again
        'JGwWNGJdvx8', // Shape of You
        'fRh_vgS2dFE', // Sorry
        'hLQl3WQQoQ0', // Adele Someone Like You
        'YQHsXMglC9A', // Hello
        'CevxZvSJLk8', // Katy Roar
        'nfWlot6h_JM', // Shake It Off
        'dQw4w9WgXcQ', // Rick Astley
        'ZZ5LpwO-An4', // Hey Brother
        'lDK9QqIzhwk', // Blank Space
        'hT_nvWreIhg', // Counting Stars
        '09R8_2nJtjg', // Sugar
        '2vjPBrBU-TM', // Sia Chandelier
        'e-ORhEE9VVg', // Taylor Blank Space
        '3tmd-ClpJxA', // Titanium
        'iLnmTe5Q2Qw', // Roar
        'pRpeEdMmmQ0', // Shake It Off
    ],
    
    unpopular: [
        'aqz-KE-bpKQ', // Big Buck Bunny
        'SqcY0GlETPk', // Rick Roll
        'oHg5SJYRHA0', // RickRoll'D
        'lXMskKTw3Bc', // Airplane Mode
        'QB7ACr7pUuE', // Never Gonna Give You Up
        'cvh0nX08nRw', // Nyan Cat
        'QH2-TGUlwu4', // Nyan Cat Original
        'hY7m5jjJ9mM', // CATS LAUGH
        'J---aiyznGQ', // Keyboard Cat
        '0Bmhjf0rKe8', // Charlie Bit My Finger
        'k4V3Mo61fJM', // Random 1
        'r7qovpFAGrQ', // Random 2
        'HgzGwKwLmgM', // Random 3
        'eVTXPUF4Oz4', // Random 4
        'fJ9rUzIMcZQ', // Random 5
        'rYEDA3JcQqw', // Random 6
        'A_MjCqQoLLA', // Random 7
        'Zi_XLOBDo_Y', // Random 8
        'lWA2pjMjpBs', // Random 9
        'kffacxfA7G4', // Random 10
    ]
};

// Состояние
let currentType = 'popular';

// Элементы
const randomBtn = document.getElementById('randomBtn');
const videoContainer = document.getElementById('videoContainer');
const videoInfo = document.getElementById('videoInfo');
const buttons = document.querySelectorAll('.btn');

// Выбор типа видео
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentType = btn.dataset.type;
    });
});

// Генерация случайного видео
function getRandomVideo() {
    const videoList = videos[currentType];
    const randomIndex = Math.floor(Math.random() * videoList.length);
    return videoList[randomIndex];
}

// Показ видео
function showVideo() {
    const videoId = getRandomVideo();
    const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;
    
    // Очищаем контейнер
    videoContainer.innerHTML = '';
    
    // Создаем iframe для превью
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${videoId}`;
    iframe.setAttribute('allow', 'autoplay; encrypted-media');
    iframe.setAttribute('allowfullscreen', '');
    
    videoContainer.appendChild(iframe);
    
    // Показываем информацию с КЛИКАБЕЛЬНОЙ ссылкой
    videoInfo.innerHTML = `
        <span class="badge ${currentType}">
            ${currentType === 'popular' ? '🔥 Популярное' : '😴 Непопулярное'}
        </span>
        <h3>📺 Случайное видео</h3>
        
        <a href="${videoUrl}" target="_blank" class="video-link" onclick="copyToClipboard('${videoUrl}', event)">
            🔗 Открыть на YouTube
        </a>
        
        <div class="video-url">
            <input type="text" value="${videoUrl}" readonly id="urlInput">
            <button class="copy-btn" onclick="copyToClipboard('${videoUrl}')">📋 Копировать</button>
        </div>
        
        <p class="video-id">ID: <code>${videoId}</code></p>
    `;
    videoInfo.classList.add('show');
}

// Копирование ссылки
function copyToClipboard(url, event) {
    if (event) {
        event.preventDefault();
    }
    
    const input = document.getElementById('urlInput');
    input.select();
    input.setSelectionRange(0, 99999); // Для мобильных
    
    navigator.clipboard.writeText(url).then(() => {
        const copyBtn = document.querySelector('.copy-btn');
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✅ Скопировано!';
        copyBtn.style.background = '#4CAF50';
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.style.background = '';
        }, 2000);
    }).catch(err => {
        console.error('Ошибка копирования:', err);
        alert('Ссылка: ' + url);
    });
}

// Событие клика
randomBtn.addEventListener('click', showVideo);

// Консоль
console.log('🎲 Random YouTube готов!');
console.log('Выбери тип видео и нажми кнопку');