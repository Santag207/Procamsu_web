function updateURL(targetSection) {
    window.history.pushState({}, '', `#${targetSection}`);
}
