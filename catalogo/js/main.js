import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {

    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    const kidsLink = document.querySelector('.kids-link');
    const profileIcon = document.querySelector('.profile-icon');

    if (nomePerfil && kidsLink) {
        kidsLink.textContent = nomePerfil;
        kidsLink.style.color = '#fff';
    }

    if (imagemPerfil && profileIcon) {
        profileIcon.src = "../assert/" + imagemPerfil;
    } else if (profileIcon) {
        // fallback para imagem padrão
        profileIcon.src = "https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png";
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
