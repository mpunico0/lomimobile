console.log('loaded');

const backBtn = document.querySelector('.navigation #back') || document.getElementById('back');
if (backBtn) {
    backBtn.addEventListener('click', () => {
        console.log('Clicked! History length:', window.history.length);
        history.back();
    });
}

setInterval(() => {
    const timeEl = document.getElementById('time');
    if (!timeEl) return;
    const d = new Date();
    timeEl.textContent = d.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    });
}, 1000);

const tabContainers = document.querySelectorAll(
    '.gallery-content, .album-content, .memory-content'
);

    tabContainers.forEach(container => {
    const title = container.querySelector('h1');
    const infoBtn = container.querySelector('button');
    if (!title) return;

    container.addEventListener('scroll', () => {
        if (container.scrollTop > 80) {
            title.style.padding = '0.75rem 1.5rem';
            title.style.fontSize = '1.25rem';
            if (infoBtn) infoBtn.style.margin = '0.4rem 1rem';
        } else {
            title.style.padding = '1.5rem';
            title.style.fontSize = '2rem';
            if (infoBtn) infoBtn.style.margin = '1rem';
        }
    });
});

const button = document.getElementById('galleryInfo');
const info = document.getElementById('info');
const bg = document.querySelector('.screen-content');

if (button && info && bg) {
    button.addEventListener('click', () => {
        if (info.style.opacity === '0') {
            info.style.opacity = '1';
            info.style.visibility = 'visible';
            bg.style.filter = 'blur(2px)';
        } else {
            info.style.opacity = '0';
            info.style.visibility = 'hidden';
            bg.style.filter = 'none';
        }
    });
}