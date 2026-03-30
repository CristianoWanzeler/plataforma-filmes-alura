const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

// Função para atualizar o ícone do botão
function updateButtonIcon() {
    if (body.classList.contains('light-mode')) {
        toggleButton.textContent = '☀️';
    } else {
        toggleButton.textContent = '🌙';
    }
}

// Verifica se há um tema salvo no localStorage
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    body.classList.add(currentTheme);
}
updateButtonIcon(); // Atualiza o ícone inicial

// Alterna o tema ao clicar no botão
toggleButton.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    // Salva o tema atual no localStorage
    const theme = body.classList.contains('light-mode') ? 'light-mode' : '';
    localStorage.setItem('theme', theme);
    updateButtonIcon(); // Atualiza o ícone após toggle
});

// Adiciona event listeners aos links dos perfis
const profileLinks = document.querySelectorAll('.profile-link');
profileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const img = link.querySelector('img');
        const name = link.querySelector('p').textContent;
        const imageSrc = img.src;
        localStorage.setItem('perfilAtivoNome', name);
        localStorage.setItem('perfilAtivoImagem', imageSrc);
    });
});