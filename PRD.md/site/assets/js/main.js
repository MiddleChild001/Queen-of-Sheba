// Main frontend behaviors: Lenis smooth scroll, page cross-fade, reveal-on-scroll
(function(){
  // Page fade-in
  document.documentElement.classList.remove('no-js');
  const pageFade = document.getElementById('page-fade');
  if(pageFade) pageFade.style.opacity = 1;

  // Lenis smooth scrolling (if available)
  if(window.Lenis){
    const lenis = new Lenis({duration:1.2,easing:t=>1-Math.pow(1-t,3)});
    function raf(time){lenis.raf(time);requestAnimationFrame(raf)}
    requestAnimationFrame(raf);
  }

  // Intercept links for cross-fade navigation
  const links = document.querySelectorAll('a[href$=".html"]');
  links.forEach(a=>{
    a.addEventListener('click',e=>{
      const href = a.getAttribute('href');
      if(!href || href.startsWith('#')) return;
      e.preventDefault();
      document.getElementById('page-fade').style.opacity = 0;
      setTimeout(()=>{window.location.href = href},420);
    })
  });

  // Reveal on scroll
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) entry.target.classList.add('in-view');
    })
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Mobile hamburger — simple toggle for nav display
  const burger = document.getElementById('hamburger');
  if(burger){
    burger.addEventListener('click',()=>{
      document.querySelector('.main-nav').classList.toggle('open');
      burger.classList.toggle('open');
    })
  }
})();
