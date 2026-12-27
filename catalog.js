(() => {
 const tabs = [...document.querySelectorAll('.department-tab')];
 const cards = [...document.querySelectorAll('.department-card')];
 const search = document.querySelector('#catalog-search');
 const status = document.querySelector('.catalog-search__status');
 let active = 'all';
 const update = () => {
   const q = (search?.value || '').trim().toLocaleLowerCase('uk');
   let visible = 0;
   cards.forEach(card => {
     const audienceMatch = active === 'all' || card.dataset.audience === active;
     const termsMatch = !q || (card.dataset.terms + ' ' + card.textContent).toLocaleLowerCase('uk').includes(q);
     const show = audienceMatch && termsMatch;
     card.classList.toggle('is-hidden', !show);
     if (show) visible++;
   });
   if (status) status.textContent = visible ? 'Знайдено напрямів: ' + visible + '. Відкрий добірку на сайті MD Fashion.' : 'Нічого не знайдено. Спробуй інший запит.';
 };
 tabs.forEach(tab => tab.addEventListener('click', () => {
   active = tab.dataset.filter;
   tabs.forEach(item => {
     const selected = item === tab;
     item.classList.toggle('is-active', selected);
     item.setAttribute('aria-pressed', String(selected));
   });
   update();
 }));
 search?.addEventListener('input', update);
 const menuButton = document.querySelector('.menu-toggle');
 const menu = document.querySelector('.mobile-menu');
 menuButton?.addEventListener('click', () => {
   const open = menuButton.getAttribute('aria-expanded') !== 'true';
   menuButton.setAttribute('aria-expanded', String(open));
   menu?.classList.toggle('is-open', open);
   menu?.setAttribute('aria-hidden', String(!open));
 });
 menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
   menuButton?.setAttribute('aria-expanded', 'false');
   menu?.classList.remove('is-open');
   menu?.setAttribute('aria-hidden', 'true');
 }));
 const observer = new IntersectionObserver(entries => entries.forEach(entry => {
   if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
 }), {threshold:.12});
 document.querySelectorAll('.section-heading,.department-card,.edit-card,.catalog-source>div').forEach(el => {el.classList.add('reveal');observer.observe(el);});
})();