const menuButton=document.querySelector('.menu-btn');
const nav=document.querySelector('#navlinks');
if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
    const isOpen=nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
  }));
}


// Expand the floating rounded navbar into a full-width bar on scroll.
(() => {
  const header = document.querySelector('.mx-header.mx-dark-header');
  if (!header) return;

  const updateNavbar = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });
  window.addEventListener('pageshow', updateNavbar);
})();
