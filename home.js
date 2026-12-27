/* ATELIER SELECT homepage interactions — browser-native JS, no external runtime. */
(() => {
 const body=document.body;if(!body.classList.contains("as-home"))return;
 const menu=document.querySelector(".as-menu-toggle"),header=document.querySelector(".as-header"),overlay=document.querySelector("[data-overlay]"),drawer=document.querySelector("[data-drawer]"),backdrop=document.querySelector("[data-drawer-backdrop]");let lastFocus=null;
 const closeMenu=()=>{body.classList.remove("as-menu-open");menu?.setAttribute("aria-expanded","false")};
 menu?.addEventListener("click",()=>{const open=body.classList.toggle("as-menu-open");menu.setAttribute("aria-expanded",String(open))});
 const nav=document.querySelector(".as-nav");nav?.addEventListener("click",e=>{if(e.target.closest("a")||e.target.closest("[data-open]"))closeMenu()});
 document.addEventListener("click",e=>{if(!header?.contains(e.target))closeMenu()});
 const closeOverlay=()=>{if(!overlay)return;overlay.hidden=true;lastFocus?.focus()};
 const openOverlay=()=>{closeMenu();lastFocus=document.activeElement;overlay.hidden=false;overlay.querySelector("[data-search-input]")?.focus()};
 document.querySelector('[data-open="search"]')?.addEventListener("click",openOverlay);
 overlay?.querySelector("[data-close]")?.addEventListener("click",closeOverlay);
 overlay?.addEventListener("click",e=>{if(e.target===overlay)closeOverlay()});
 const input=overlay?.querySelector("[data-search-input]"),links=overlay?.querySelector("[data-search-links]"),feedback=overlay?.querySelector("[data-search-feedback]"),options=["Новинки","Одяг","Взуття","Аксесуари","Бренди","Жінкам","Чоловікам","SALE"];
 input?.addEventListener("input",()=>{const q=input.value.trim().toLocaleLowerCase("uk"),matches=options.filter(v=>v.toLocaleLowerCase("uk").includes(q));links.innerHTML=matches.map(v=>'<a href="/catalog.html">'+v+' ↗</a>').join("");feedback.textContent=q&&!matches.length?"Нічого не знайдено серед напрямів. Спробуй інший запит.":""});
 const openDrawer=kind=>{closeMenu();lastFocus=document.activeElement;drawer.querySelector("#as-drawer-title").textContent=kind==="bag"?"Кошик":"Обране";drawer.querySelector("[data-drawer-heading]").textContent=kind==="bag"?"Твій кошик поки порожній.":"Збережи те, що подобається.";drawer.querySelector("[data-drawer-copy]").textContent=kind==="bag"?"Коли ти додаси річ, вона з’явиться тут. Зараз це лише візуальний демо-стан — без оформлення та оплати.":"Список обраного стане доступним у наступному етапі frontend-розробки. Це демонстраційний порожній стан.";drawer.classList.add("is-open");drawer.setAttribute("aria-hidden","false");backdrop.hidden=false;drawer.querySelector("[data-drawer-close]")?.focus()};
 const closeDrawer=()=>{drawer.classList.remove("is-open");drawer.setAttribute("aria-hidden","true");backdrop.hidden=true;lastFocus?.focus()};
 document.querySelectorAll('[data-open="favorites"],[data-open="bag"]').forEach(b=>b.addEventListener("click",()=>openDrawer(b.dataset.open)));
 drawer?.querySelector("[data-drawer-close]")?.addEventListener("click",closeDrawer);backdrop?.addEventListener("click",closeDrawer);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeOverlay();closeDrawer();closeMenu()}});
 if("IntersectionObserver"in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});document.querySelectorAll("[data-reveal]").forEach(el=>{el.classList.add("as-reveal");observer.observe(el)})}
})();
