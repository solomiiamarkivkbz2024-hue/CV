function initStorageInfo() {
    const systemData = {
        browser: navigator.appName,
        version: navigator.appVersion,
        platform: navigator.platform,
        userAgent: navigator.userAgent,
        os: navigator.oscpu || "Визначення ОС обмежено браузером"
    };

    localStorage.setItem('userSystemInfo', JSON.stringify(systemData));

    const footer = document.querySelector('footer');
    if (footer) {
        const infoParagraph = document.createElement('p');
        infoParagraph.style.fontSize = '12px';
        infoParagraph.style.color = '#666';
        infoParagraph.innerHTML = `<strong>Інфо про систему:</strong> ${systemData.userAgent}`;
        footer.appendChild(infoParagraph);
    }
}

async function fetchComments() {
    const MY_VARIANT = 5;
    const container = document.getElementById('comments-container');

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${MY_VARIANT}/comments`);
        if (!response.ok) throw new Error('Помилка мережі');
        
        const comments = await response.json();
        
        container.innerHTML = comments.map(comment => `
            <div class="comment-item" style="border-left: 3px solid #3498db; margin: 10px 0; padding: 10px; background: #f9f9f9;">
                <p><strong>${comment.email}</strong> каже:</p>
                <p><em>"${comment.body}"</em></p>
            </div>
        `).join('');

    } catch (error) {
        container.innerHTML = `<p style="color: red;">Не вдалося завантажити коментарі: ${error.message}</p>`;
    }
}

function initModal() {
    const modal = document.getElementById('contact-modal');
        setTimeout(() => {
        if (modal) modal.style.display = 'flex';
    }, 60000);
}

function initThemeEngine() {
    const body = document.body;
    const btn = document.getElementById('theme-toggle');

    function applyTheme(mode) {
        if (mode === 'night') {
            body.classList.add('night-theme');
            body.style.backgroundColor = '#1a1a1a';
            body.style.color = '#e0e0e0';
        } else {
            body.classList.remove('night-theme');
            body.style.backgroundColor = '#f4f7f6';
            body.style.color = '#333';
        }
    }

    const hours = new Date().getHours();
    const isNightTime = hours < 7 || hours >= 21;
    
    function applyTheme(isNight) {
    const body = document.body;
    
    if (isNight) {
        body.classList.add('dark-mode');
    } else {
        body.classList.remove('dark-mode');
    }
}

btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});
}

document.addEventListener('DOMContentLoaded', () => {
    initStorageInfo();
    fetchComments();
    initModal();
    initThemeEngine();
});