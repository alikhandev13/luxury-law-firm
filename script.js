const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav-links');

if (menuToggle && navigation) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navigation.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navigation.addEventListener('click', (event) => {
        if (!event.target.closest('a')) {
            return;
        }

        navigation.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
}
