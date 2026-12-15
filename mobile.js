 document.addEventListener('DOMContentLoaded', () => {
   document.querySelectorAll('header nav').forEach((nav, i) => {
     const list = nav.querySelector('ul');
     if (!list) return;
     list.id = list.id || `site-navigation-${i}`;
     const button = document.createElement('button');
     button.type = 'button';
     button.className = 'menu-toggle';
     button.textContent = '☰ Menu';
     button.setAttribute('aria-controls', list.id);
     button.setAttribute('aria-expanded', 'false');
     nav.prepend(button);
     nav.classList.add('has-toggle');
     const setOpen = open => {
       nav.classList.toggle('is-open', open);
       button.setAttribute('aria-expanded', String(open));
     };
     button.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
     nav.addEventListener('keydown', event => {
       if (event.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); button.focus(); }
     });
   });
   document.querySelectorAll('.game-card > p').forEach(p => {
     if (p.textContent.trim() === 'Hover over for more info') p.classList.add('hover-hint');
   });
   const modal = document.getElementById('game-modal');
   if (!modal) return;
   modal.querySelectorAll('.close-modal').forEach(link => link.addEventListener('click', event => {
     event.preventDefault(); modal.style.display = 'none';
   }));
   document.addEventListener('keydown', event => {
     if (event.key === 'Escape') modal.style.display = 'none';
   });
 });
