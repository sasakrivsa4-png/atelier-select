(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const searchButton = document.querySelector('.search-toggle');
  const searchPanel = document.querySelector('.search-panel');
  const searchClose = document.querySelector('.search-close');
  const toast = document.querySelector('.toast');

  const closeMenu = () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    mobileMenu?.classList.remove('is-open');
    mobileMenu?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  };
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    mobileMenu?.classList.toggle('is-open', open);
    mobileMenu?.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
  });
  mobileMenu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  const closeSearch = () => {
    searchPanel?.classList.remove('is-open');
    searchPanel?.setAttribute('aria-hidden', 'true');
    searchButton?.focus();
  };
  searchButton?.addEventListener('click', () => {
    searchPanel?.classList.add('is-open');
    searchPanel?.setAttribute('aria-hidden', 'false');
    searchPanel?.querySelector('input')?.focus();
  });
  searchClose?.addEventListener('click', closeSearch);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { closeMenu(); closeSearch(); }
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.intro,.section-heading,.product-card,.category-card,.manifesto-content,.newsletter').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  let toastTimer;
  const showToast = message => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
  };

  document.querySelector('.newsletter-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const email = document.querySelector('#email');
    if (!email?.reportValidity()) return;
    showToast('Дякуємо! Форма готова — підключіть сервіс розсилки для збору підписок.');
    event.currentTarget.reset();
  });
  document.querySelector('.search-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const query = event.currentTarget.querySelector('input').value.trim();
    if (query) window.location.href = 'catalog.html?q=' + encodeURIComponent(query);
  });
  document.querySelectorAll('a[href="#new-drop"]').forEach(link => {
    link.addEventListener('click', () => {
      const count = document.querySelector('.bag-count');
      if (count && link.classList.contains('product-card')) count.textContent = String(Number(count.textContent) + 1);
    });
  });
})();