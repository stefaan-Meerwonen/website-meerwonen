(function(){
  var body=document.body;

  // menu (mobiel)
  var mb=document.getElementById('menuBtn');
  if(mb)mb.addEventListener('click',function(){var o=body.classList.toggle('menu-open');mb.setAttribute('aria-expanded',o)});
  document.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){body.classList.remove('menu-open')})});

  // lijn onder de header na scrollen
  var onScroll=function(){body.classList.toggle('scrolled',window.scrollY>8)};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // fade-in
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  }else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')})}

  // onderwerp voorselecteren via ?onderwerp=...
  var sel=document.getElementById('f-onderwerp');
  if(sel){
    var q=new URLSearchParams(location.search).get('onderwerp');
    if(q){for(var i=0;i<sel.options.length;i++){if(sel.options[i].value===q){sel.selectedIndex=i}}}
    document.querySelectorAll('[data-onderwerp]').forEach(function(a){a.addEventListener('click',function(){
      var v=a.getAttribute('data-onderwerp');for(var i=0;i<sel.options.length;i++){if(sel.options[i].value===v){sel.selectedIndex=i}}
    })});
  }

  // contactformulier (Web3Forms)
  var f=document.getElementById('contactForm');
  if(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var st=document.getElementById('fStatus'),btn=f.querySelector('button[type=submit]'),lbl=btn.innerHTML;
      if(!f.checkValidity()){f.reportValidity();return}
      var subj=f.querySelector('input[name=subject]'),on=f.querySelector('[name=onderwerp]');
      if(subj&&on)subj.value='meerwonen.be · '+on.value;
      st.textContent='';btn.disabled=true;btn.textContent='Versturen…';
      fetch('https://api.web3forms.com/submit',{method:'POST',body:new FormData(f)})
        .then(function(r){return r.json()})
        .then(function(d){
          if(d.success){f.style.display='none';document.getElementById('fIntro').style.display='none';document.getElementById('fOk').classList.add('show')}
          else{throw new Error()}
        })
        .catch(function(){st.textContent='Er ging iets mis. Probeer opnieuw of mail naar info@meerwonen.be.';btn.disabled=false;btn.innerHTML=lbl});
    });
  }

  // lightbox
  var links=[].slice.call(document.querySelectorAll('.gal a'));
  if(links.length){
    var lb=document.createElement('div');lb.className='lb';
    lb.innerHTML='<button class="x" aria-label="Sluiten">×</button><button class="pv" aria-label="Vorige">‹</button><img alt=""><button class="nx" aria-label="Volgende">›</button><div class="cnt"></div>';
    document.body.appendChild(lb);
    var img=lb.querySelector('img'),cnt=lb.querySelector('.cnt'),cur=0;
    var show=function(i){cur=(i+links.length)%links.length;img.src=links[cur].href;img.alt=links[cur].querySelector('img').alt;cnt.textContent=(cur+1)+' / '+links.length};
    var close=function(){lb.classList.remove('open');body.style.overflow=''};
    links.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();show(i);lb.classList.add('open');body.style.overflow='hidden'})});
    lb.querySelector('.x').addEventListener('click',close);
    lb.querySelector('.pv').addEventListener('click',function(e){e.stopPropagation();show(cur-1)});
    lb.querySelector('.nx').addEventListener('click',function(e){e.stopPropagation();show(cur+1)});
    lb.addEventListener('click',function(e){if(e.target===lb)close()});
    document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
  }

  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
