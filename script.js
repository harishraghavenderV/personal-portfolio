const menuToggle = document.querySelector('.menu-toggle');
const navlist = document.querySelector('.navlist');

menuToggle.addEventListener('click', () => {
    navlist.classList.toggle('active');
});