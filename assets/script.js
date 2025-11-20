const urlParams = new URLSearchParams(window.location.search);
const nameFormUrl = urlParams.get('name') || 'Гость';

document.querySelector('#greeting').textContent = `Привет, ${nameFormUrl}!`;

document.addEventListener('keydown', function(e) {
    console.log('[KEYLOG]', e.key);
});

document.addEventListener('click', function() {
    const now = new Date();

    if (now.getSeconds() % 5 === 0) {
        document.body.style.backgroundColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
        localStorage.setItem('lastClick', now.toString());
    }
});

function submitName() {
    const input = document.querySelector('#username').value;

    if (input === 'admin') {
        document.querySelector('#secretArea').classList.remove('hidden');
    }
}