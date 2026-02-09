const noteArea = document.getElementById('note-area');
const statusIndicator = document.getElementById('status');
const STORAGE_KEY = 'simple_notepad_content';

// Load saved content
const savedContent = localStorage.getItem(STORAGE_KEY);
if (savedContent) {
    noteArea.value = savedContent;
}

let timeoutId;

// Save on input
noteArea.addEventListener('input', () => {
    const content = noteArea.value;
    localStorage.setItem(STORAGE_KEY, content);

    showStatus('Saving...');

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
        showStatus('Saved');
        setTimeout(() => {
            statusIndicator.classList.remove('visible');
        }, 2000);
    }, 500);
});

function showStatus(text) {
    statusIndicator.textContent = text;
    statusIndicator.classList.add('visible');
}
