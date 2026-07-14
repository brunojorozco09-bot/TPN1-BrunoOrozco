window.addEventListener('DOMContentLoaded', () => {
    const hash = window.location.hash; 
    if (hash) {
        const anio = hash.split('-')[1]; 
        const radioBtn = document.getElementById('radio-' + anio);
        if (radioBtn) {
            radioBtn.checked = true;
        }
    }
});