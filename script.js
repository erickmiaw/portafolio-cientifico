// Menú en pantallas pequeñas
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('menu');

if (toggle && nav) {
    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? 'Cerrar' : 'Menú';
    });

    nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.textContent = 'Menú';
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.textContent = 'Menú';
            toggle.focus();
        }
    });
}
