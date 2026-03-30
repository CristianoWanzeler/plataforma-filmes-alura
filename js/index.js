console.log("Script carregado com sucesso!");

document.addEventListener('DOMContentLoaded', () => {
    const profileLinks = document.querySelectorAll('.profile-link');

    profileLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault(); // Impede a navegação imediata

            const profileElement = event.currentTarget;
            const nameElement = profileElement.querySelector('p');
            const imgElement = profileElement.querySelector('img');

            if (nameElement && imgElement) {
                const nomePerfil = nameElement.textContent;
                // Garante que pega só o nome do arquivo, mesmo se for caminho absoluto ou relativo
                let imagemNome = imgElement.getAttribute('src');
                if (imagemNome.includes('/')) {
                    imagemNome = imagemNome.substring(imagemNome.lastIndexOf('/') + 1);
                }

                localStorage.setItem('perfilAtivoNome', nomePerfil);
                localStorage.setItem('perfilAtivoImagem', imagemNome);
            }

            // Navega para a página após salvar
            window.location.href = 'catalogo/catalogo.html';
        });
    });
});