document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.nav');
    const toggleNavbarBackground = () => {
        if (window.scrollY > 250) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    }
    
    window.addEventListener('scroll', toggleNavbarBackground);
    toggleNavbarBackground();
});