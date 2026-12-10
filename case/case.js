/* Case-study pages: content rises in once as it reaches the screen. Nothing hides if this script doesn't run,
   and nothing moves when the reader has asked for reduced motion. */
(function(){
  if(!('IntersectionObserver' in window))return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var els=[].slice.call(document.querySelectorAll('section > *, .kpis .kpi, .next a'));
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target,sib=el.parentNode?[].indexOf.call(el.parentNode.children,el):0;
      el.style.transitionDelay=Math.min(sib,4)*60+'ms';
      el.classList.add('in');io.unobserve(el);
      setTimeout(function(){el.classList.remove('reveal','in');el.style.transitionDelay=''},1200);
    });
  },{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(el){el.classList.add('reveal');io.observe(el)});
})();
