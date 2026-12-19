(function(){
  'use strict';
  var bar=document.getElementById('progress');
  var bar0=document.getElementById('topbar');
  function onScroll(){
    var h=document.documentElement;
    var max=h.scrollHeight-h.clientHeight;
    var p=max>0?(h.scrollTop||document.body.scrollTop)/max:0;
    bar.style.transform='scaleX('+p.toFixed(4)+')';
    bar0.classList.toggle('solid',(h.scrollTop||document.body.scrollTop)>50);
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  var reveals=[].slice.call(document.querySelectorAll('.reveal'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    reveals.forEach(function(el){io.observe(el)});
  } else { reveals.forEach(function(el){el.classList.add('in')}); }

  function animate(el){
    var target=parseFloat(el.getAttribute('data-count'));
    var dec=parseInt(el.getAttribute('data-dec')||'0',10);
    var suffix=el.getAttribute('data-suffix')||'';
    var t0=null,dur=1400;
    function step(ts){
      if(t0===null)t0=ts;
      var k=Math.min(1,(ts-t0)/dur);
      var e=1-Math.pow(1-k,3);
      var v=target*e;
      el.textContent=(dec?v.toFixed(dec):Math.round(v))+suffix;
      if(k<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters=[].slice.call(document.querySelectorAll('[data-count]'));
  if('IntersectionObserver' in window){
    var io2=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ animate(e.target); io2.unobserve(e.target);} });
    },{threshold:.5});
    counters.forEach(function(el){io2.observe(el)});
  } else { counters.forEach(animate); }

  var draw=document.querySelector('.hero-draw');
  if(draw && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    window.addEventListener('scroll',function(){
      var y=window.scrollY||0;
      if(y<900) draw.style.transform='translateY('+(y*0.06).toFixed(1)+'px)';
    },{passive:true});
  }
})();
