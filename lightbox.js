/* Tap a screenshot to see it full screen. Works on the home page collages and on case-study figures.
   Keyboard: Enter/Space opens, arrows move, Esc closes. No libraries. */
(function(){
  var sel='.pile img, figure img';
  var imgs=[].slice.call(document.querySelectorAll(sel));
  if(!imgs.length||!window.HTMLDialogElement)return;

  var css=document.createElement('style');
  css.textContent=
    '.zoomable{cursor:zoom-in}'+
    '.lb{border:0;padding:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:rgba(14,17,23,.92);color:#FAFBFC;overflow:hidden}'+
    '.lb::backdrop{background:rgba(14,17,23,.6)}'+
    '.lb .in{position:absolute;inset:0;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:12px;padding:56px 16px 18px}'+
    '.lb .stage{display:grid;place-items:center;min-height:0}'+
    '.lb img{max-width:min(100%,1200px);max-height:calc(100dvh - 150px);width:auto;height:auto;object-fit:contain;border-radius:12px;background:#fff;box-shadow:0 24px 60px rgba(0,0,0,.45)}'+
    '.lb .bar{display:flex;align-items:center;justify-content:space-between;gap:12px;max-width:1200px;width:100%;margin:0 auto;font:500 15px/1.4 "Instrument Sans",system-ui,sans-serif}'+
    '.lb .cap{flex:1;min-width:0}'+
    '.lb .ct{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:13px;opacity:.75;flex:none}'+
    '.lb button{appearance:none;cursor:pointer;border:1.5px solid rgba(251,248,242,.5);background:transparent;color:inherit;width:44px;height:44px;border-radius:50%;font-size:20px;line-height:1;display:grid;place-items:center;flex:none}'+
    '.lb button:hover{background:#FAFBFC;color:#161A22}'+
    '.lb button:focus-visible{outline:3px solid #FAFBFC;outline-offset:3px}'+
    '.lb .x{position:absolute;top:10px;right:12px}'+
    '@media (prefers-reduced-motion:no-preference){.lb[open] img{animation:lbin .35s cubic-bezier(.2,.8,.2,1)}@keyframes lbin{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}}';
  document.head.appendChild(css);

  var d=document.createElement('dialog');d.className='lb';d.setAttribute('aria-label','Screenshot viewer');
  d.innerHTML='<div class="in"><div class="stage"><img alt=""></div><div class="bar"><button type="button" class="pv" aria-label="Previous screenshot">←</button><span class="cap"></span><span class="ct"></span><button type="button" class="nx" aria-label="Next screenshot">→</button></div></div><button type="button" class="x" aria-label="Close">✕</button>';
  document.body.appendChild(d);
  var big=d.querySelector('img'),cap=d.querySelector('.cap'),ct=d.querySelector('.ct'),group=[],at=0,opener=null;

  function groupOf(img){var g=img.closest('.pile');return g?[].slice.call(g.querySelectorAll('img')):imgs.filter(function(i){return !i.closest('.pile')})}
  function show(i){
    at=(i+group.length)%group.length;var src=group[at];
    big.src=src.currentSrc||src.src;big.alt=src.alt||'';
    var fc=src.closest('figure')&&src.closest('figure').querySelector('figcaption');
    cap.textContent=src.alt||(fc?fc.textContent:'');
    ct.textContent=group.length>1?(at+1)+' / '+group.length:'';
    d.querySelector('.pv').hidden=d.querySelector('.nx').hidden=group.length<2;
  }
  function open(img){opener=img;group=groupOf(img);show(group.indexOf(img));d.showModal();document.documentElement.style.overflow='hidden'}
  d.addEventListener('close',function(){document.documentElement.style.overflow='';if(opener)opener.focus()});
  d.querySelector('.x').addEventListener('click',function(){d.close()});
  d.querySelector('.pv').addEventListener('click',function(){show(at-1)});
  d.querySelector('.nx').addEventListener('click',function(){show(at+1)});
  d.addEventListener('click',function(e){if(e.target===d||e.target.classList.contains('stage')||e.target.classList.contains('in'))d.close()});
  d.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});
  var sx=null;
  d.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  d.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(at+(dx<0?1:-1));sx=null},{passive:true});

  imgs.forEach(function(img){
    img.classList.add('zoomable');img.tabIndex=0;img.setAttribute('role','button');
    img.setAttribute('aria-label','View larger: '+(img.alt||'screenshot'));
    img.addEventListener('click',function(){open(img)});
    img.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(img)}});
  });
})();
