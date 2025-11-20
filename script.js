// small utility script for small interactions + logo data-text for glitch
document.addEventListener('DOMContentLoaded', () => {
  // populate year in footers
  const y = new Date().getFullYear();
  ['year','year-about','year-gallery','year-contact'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = y;
  });

  // set data-text for logo glitch pseudo elements
  document.querySelectorAll('.glitch').forEach(el=>{
    el.setAttribute('data-text', el.textContent);
  });

  // subtle random logo jitter pulses (extra glitch)
  const logo = document.getElementById('logo');
  if(logo){
    setInterval(()=>{
      logo.style.transform = `translateX(${rand(-2,2)}px) rotate(${rand(-0.8,0.8)}deg)`;
      setTimeout(()=> logo.style.transform = '', 120);
    }, 2600);
  }

  // add simple fade-in on scroll for sections
  const appearElems = document.querySelectorAll('.hero, .features, .grid-preview, .content, .footer-cta');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('inview');
      }
    });
  }, {threshold:0.12});
  appearElems.forEach(el => obs.observe(el));

  // helper random
  function rand(min,max){ return (Math.random()*(max-min)+min).toFixed(2); }
});
