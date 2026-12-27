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

/* Walkthrough videos: a large play button and a handwritten note at rest; the browser's own controls appear once it plays.
   Without this script the video keeps its normal controls. */
(function(){
  [].forEach.call(document.querySelectorAll('.walk video'),function(v){
    var fig=v.parentNode,wrap=document.createElement('div');wrap.className='vwrap';
    fig.insertBefore(wrap,v);wrap.appendChild(v);
    var len=(v.getAttribute('aria-label')||'').match(/\d+:\d\d/),b=document.createElement('button');
    b.type='button';b.className='playbig';
    b.setAttribute('aria-label','Play the walkthrough'+(len?', '+len[0]:''));
    b.innerHTML='<span class="pb-c"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg></span>'+(len?'<span class="pb-t">'+len[0]+'</span>':'');
    wrap.appendChild(b);v.controls=false;
    function go(){b.hidden=true;v.controls=true}
    b.addEventListener('click',function(){go();var p=v.play();if(p&&p.catch)p.catch(function(){})});
    v.addEventListener('play',go);
    var n=document.createElement('div');n.className='walk-note';n.setAttribute('aria-hidden','true');
    n.innerHTML='<svg viewBox="0 0 48 56"><path pathLength="1" d="M44 6 C 32 16, 22 30, 12 48 M5 37 L12 49 L25 43"/></svg><span>hear it in my voice</span>';
    fig.classList.add('has-note');fig.insertBefore(n,wrap);
  });
})();
