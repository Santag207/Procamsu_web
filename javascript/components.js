function loadComponent(id, file) {
    return fetch(file)
        .then(response => {
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            return response.text();
        })
        .then(data => {
            const content = document.getElementById(id);
            if (!content) return;

            // Apply exit animation if it's the main content
            if (id === 'content') {
                content.classList.remove('slide-in');
                content.classList.add('slide-out');

                setTimeout(() => {
                    content.innerHTML = data;
                    content.classList.remove('slide-out');
                    content.classList.add('hidden');

                    // Small delay to ensure browser registered 'hidden' before 'slide-in'
                    setTimeout(() => {
                        content.classList.remove('hidden');
                        content.classList.add('slide-in');

                        // Re-initialize scroll animations if available
                        if (typeof initScrollReveal === 'function') {
                            initScrollReveal();
                        }

                        // Handle internal links in the newly loaded content
                        addContentLinkListeners(content);
                    }, 100);
                }, 500);
            } else {
                content.innerHTML = data;
                // Special handling for navbar/footer
                if (id === 'navbar') {
                    if (typeof highlightActiveLink === 'function') highlightActiveLink();
                    if (typeof addNavLinkListeners === 'function') addNavLinkListeners();
                }
            }
        })
        .catch(error => console.error('Error loading component:', error));
}

// Helper to handle links inside dynamically loaded content (like CTA buttons)
function addContentLinkListeners(container) {
    const links = container.querySelectorAll('a[data-target]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('data-target');
            if (target) {
                loadComponent('content', `html/${target}.html`);
                if (typeof updateURL === 'function') updateURL(target);
                if (typeof highlightActiveLink === 'function') highlightActiveLink();
            }
        });
    });
}
