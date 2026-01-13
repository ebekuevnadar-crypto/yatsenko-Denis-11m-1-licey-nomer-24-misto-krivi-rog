document.addEventListener('DOMContentLoaded', () => {
    initLayout();
    initMobileMenu();
});

function initLayout() {
    const headerHTML = `
        <div class="nav-container">
            <a href="index.html" class="logo">🌻 Квіти Перемоги</a>
            <ul class="nav-links">
                <li><a href="index.html">Головна</a></li>
                <li><a href="flowers.html">Символи</a></li>
                <li><a href="gallery.html">Галерея</a></li>
                <li><a href="kaleidoscope.html">Калейдоскоп</a></li>
                <li><a href="game.html" class="btn-game">Грати!</a></li>
            </ul>
            <div class="burger">☰</div>
        </div>
    `;
    
    const navElement = document.createElement('nav');
    navElement.className = 'navbar';
    navElement.innerHTML = headerHTML;
    document.body.prepend(navElement);

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const activeLink = document.querySelector(`.nav-links a[href="${currentPage}"]`);
    if (activeLink) activeLink.classList.add('active');

    const footerElement = document.createElement('footer');
    footerElement.innerHTML = `<p>&copy; 2026. Слава Україні! 🇺🇦</p>`;
    document.body.append(footerElement);
}

function initMobileMenu() {
    setTimeout(() => {
        const burger = document.querySelector('.burger');
        const navLinks = document.querySelector('.nav-links');
        
        if (burger && navLinks) {
            burger.addEventListener('click', () => {
                if (navLinks.style.display === 'flex') {
                    navLinks.style.display = 'none';
                } else {
                    navLinks.style.display = 'flex';
                    navLinks.style.flexDirection = 'column';
                    navLinks.style.position = 'absolute';
                    navLinks.style.top = '100%';
                    navLinks.style.left = '0';
                    navLinks.style.width = '100%';
                    navLinks.style.background = 'white';
                    navLinks.style.padding = '20px';
                    navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
                }
            });
        }
    }, 100);
}