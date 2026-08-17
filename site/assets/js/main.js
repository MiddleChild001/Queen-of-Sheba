// Main site JS: Lenis smooth scroll, reveal-on-scroll, cross-page fades, and menu rendering
(function(){
  // Cross-page fade: when clicking internal links, animate then navigate
  function handleLinkClicks() {
    document.querySelectorAll('a[href$=".html"], a[href="menu.html"]').forEach(a=>{
      a.addEventListener('click', function(e){
        const href = a.getAttribute('href');
        if(!href || href.startsWith('#')) return;
        e.preventDefault();
        document.documentElement.classList.add('page-exit');
        setTimeout(()=> window.location.href = href, 350);
      });
    });
  }

  // Lenis smooth scroll if available
  function initLenis(){
    try{
      if(window.Lenis){
        const lenis = new Lenis({duration:1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t))});
        function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
        requestAnimationFrame(raf);
      }
    }catch(e){ console.warn('Lenis init failed', e); }
  }

  // Reveal-on-scroll
  function initReveal(){
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting) e.target.classList.add('visible');
      });
    }, {threshold:0.12});
    document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
  }

  // Menu data and rendering (from PRD)
  const MENU = [
    {title:'Queen Of Sheba Salad', price:'8.99', category:'salads', desc:'Feta, tomato, lettuce, olive, house dressing'},
    {title:'Ethiopian Potato Salad', price:'9.99', category:'salads', desc:'Diced potato, green chili, onion'},
    {title:'Yebeg Kay Watt (Lamb)', price:'22.99', category:'chicken-lamb', desc:'Succulent lamb in berbere sauce'},
    {title:'Queen Of Sheba Messob', price:'25.99', category:'specialties', desc:'A dazzling array of meats and vegetarian dishes'},
    {title:'Vegetarian Combination', price:'21.99', category:'vegetarian', desc:'Combination of vegetarian dishes'},
    {title:'Assa Tibbs', price:'22.99', category:'seafood', desc:'Fried fish with special spices'}
  ];

  function renderMenuGrid(filter='all'){
    const grid = document.getElementById('menu-grid');
    if(!grid) return;
    grid.innerHTML = '';
    const items = MENU.filter(i=> filter==='all' ? true : i.category===filter);
    for(const it of items){
      const el = document.createElement('article');
      el.className = 'card p-4 reveal';
      el.innerHTML = `<h3 class="font-semibold">${it.title}</h3><p class="text-sm text-gray-300 mt-2">${it.desc}</p><div class="mt-3 text-[#FCD116] font-bold">$${it.price}</div>`;
      grid.appendChild(el);
    }
    // re-init reveal observer for new nodes
    initReveal();
  }

  // Category pills
  function initPills(){
    document.querySelectorAll('#category-pills .pill').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        document.querySelectorAll('#category-pills .pill').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        renderMenuGrid(filter);
      });
    });
  }

  // Mobile toggle simple
  function initMobile(){
    const t = document.getElementById('mobile-toggle');
    if(!t) return;
    t.addEventListener('click', ()=>{
      const nav = document.querySelector('nav');
      if(nav) nav.classList.toggle('hidden');
    });
  }

  // Initialize on DOM ready
  document.addEventListener('DOMContentLoaded', ()=>{
    handleLinkClicks();
    initLenis();
    initReveal();
    initPills();
    initMobile();
    // render default menu grid if on menu page
    if(document.getElementById('menu-grid')) renderMenuGrid('all');
    // remove exit state on load
    document.documentElement.classList.remove('page-exit');
  });

})();
