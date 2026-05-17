function highlightActiveLink() {
    const navLinks = document.querySelectorAll('nav ul li a');
    const hash = window.location.hash.substring(1) || 'home';

    navLinks.forEach(link => {
        link.classList.remove('active');
        const target = link.getAttribute('data-target');
        if (target === hash) {
            link.classList.add('active');
        }
    });
}

function addNavLinkListeners() {
    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            const targetSection = this.getAttribute('data-target');
            if (targetSection) {
                loadComponent('content', `html/${targetSection}.html`);
                updateURL(targetSection);
                highlightActiveLink();
            }
        });
    });
}

// Ejecuta al cargar la página
document.addEventListener('DOMContentLoaded', function () {
    // delay highlight to ensure nav is loaded
    setTimeout(highlightActiveLink, 500);
});
