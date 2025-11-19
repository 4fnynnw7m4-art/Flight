document.addEventListener('DOMContentLoaded', () => {
    const colorBtns = document.querySelectorAll('.color-btn');
    const editorContent = document.querySelector('.editor-content');

    // Focus editor on load
    editorContent.focus();

    colorBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const color = e.target.dataset.color;
            
            // Apply color to selection or set for next input
            document.execCommand('foreColor', false, color);
            
            // Visual feedback for active color (optional, as execCommand doesn't maintain state in a way we can easily query without selection)
            // But we can highlight the button briefly
            btn.classList.add('active');
            setTimeout(() => btn.classList.remove('active'), 200);
            
            // Keep focus on editor
            editorContent.focus();
        });
    });

    // Ensure default paragraph separator is 'p'
    document.execCommand('defaultParagraphSeparator', false, 'p');
});
