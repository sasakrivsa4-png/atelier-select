(() => {
 const tabs=[...document.querySelectorAll('[data-audience]')].filter(el=>el.tagName==="BUTTON");
 const cards=[...document.querySelectorAll('.mdc-department')];
 const search=document.querySelector('#mdc-search');
 const status=document.querySelector('.mdc-results');
 let audience='all';
 const update=()=>{
   const query=(search?.value||'').trim().toLocaleLowerCase('uk');
   let count=0;
   cards.forEach(card=>{
     const matchAudience=audience==='all'||card.dataset.audience===audience;
     const matchQuery=!query||(card.dataset.search||'').toLocaleLowerCase('uk').includes(query);
     const show=matchAudience&&matchQuery;
     card.classList.toggle('is-hidden',!show);
     if(show)count++;
   });
   if(status)status.textContent=count?('Доступні напрями: '+count+'. Натисни картку, щоб відкрити живий каталог MD Fashion.'):'Нічого не знайдено. Спробуй інше слово або скинь фільтр.';
 };
 tabs.forEach(tab=>tab.addEventListener('click',()=>{
   audience=tab.dataset.audience;
   tabs.forEach(button=>{const active=button===tab;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));});
   update();
 }));
 search?.addEventListener('input',update);
 const params=new URLSearchParams(window.location.search);
 const preset=params.get('audience');
 if(preset&&['women','men','kids'].includes(preset)){
   const tab=tabs.find(item=>item.dataset.audience===preset);
   tab?.click();
 }
 const header=document.querySelector('.mdc-header');
 const menu=document.querySelector('.mdc-menu');
 menu?.addEventListener('click',()=>{
   const open=header.classList.toggle('is-open');
   menu.setAttribute('aria-expanded',String(open));
 });
 header?.querySelectorAll('.mdc-nav a').forEach(link=>link.addEventListener('click',()=>{
   header.classList.remove('is-open');menu?.setAttribute('aria-expanded','false');
 }));
})();