// pencere ve ışık kutusu sabit başlığın altında kalmasın diye gövdenin sonuna taşınır
[].slice.call(document.querySelectorAll('.modal,.lb')).forEach(function(el){document.body.appendChild(el)});
(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  // mobil menü
  var dr=$('[data-drawer]');
  $$('[data-drawer-open]').forEach(function(b){b.onclick=function(){dr.hidden=false;document.body.style.overflow='hidden'}});
  $$('[data-drawer-close]').forEach(function(b){b.onclick=function(){dr.hidden=true;document.body.style.overflow=''}});
  // sekmeler
  $$('[data-tabs]').forEach(function(t){
    var scope=t.closest('[data-tabscope]')||document;
    $$('button',t).forEach(function(b){b.onclick=function(){
      $$('button',t).forEach(function(x){x.classList.toggle('on',x===b)});
      $$('[data-panel]',scope).forEach(function(p){p.hidden=p.getAttribute('data-panel')!==b.getAttribute('data-tab')});
    }});
  });
  // filtreler + arama
  $$('[data-filters]').forEach(function(f){
    var list=$(f.getAttribute('data-filters')), inp=$('[data-search="'+f.getAttribute('data-filters')+'"]'), cur='hepsi';
    function run(){
      var q=inp?inp.value.toLocaleLowerCase('tr'):'', n=0;
      $$('[data-cat]',list).forEach(function(el){
        var ok=(cur==='hepsi'||el.getAttribute('data-cat').split(' ').indexOf(cur)>-1)&&(!q||el.textContent.toLocaleLowerCase('tr').indexOf(q)>-1);
        el.hidden=!ok; if(ok)n++;
      });
      var e=$('[data-empty="'+f.getAttribute('data-filters')+'"]'); if(e)e.hidden=n>0;
      var cn=$('[data-count="'+f.getAttribute('data-filters')+'"]'); if(cn)cn.textContent=n+' sonuç';
    }
    $$('button',f).forEach(function(b){b.onclick=function(){cur=b.getAttribute('data-filter');$$('button',f).forEach(function(x){x.classList.toggle('on',x===b)});run()}});
    if(inp)inp.oninput=run;
    var qp=new URLSearchParams(location.search).get('q'); if(inp&&qp){inp.value=qp;run()}
  });
  // mahalle haritası
  $$('[data-map]').forEach(function(m){
    var panel=$(m.getAttribute('data-map'));
    $$('[data-ad]',m).forEach(function(c){c.onclick=function(){
      $$('[data-ad]',m).forEach(function(x){x.classList.toggle('on',x===c)});
      ['ad','nufus','rakim','uzaklik','ozet'].forEach(function(k){var el=$('[data-f="'+k+'"]',panel); if(el)el.textContent=c.getAttribute('data-'+k)});
      if(window.innerWidth<1024)panel.scrollIntoView({behavior:'smooth',block:'nearest'});
    }});
  });
  $$('[data-mhsearch]').forEach(function(i){i.oninput=function(){var q=i.value.toLocaleLowerCase('tr');
    $$('[data-ad]',i.closest('.mh')).forEach(function(b){b.hidden=q&&b.getAttribute('data-ad').toLocaleLowerCase('tr').indexOf(q)<0})}});
  // manşet
  $$('[data-slides]').forEach(function(s){
    var sl=$$('.slide',s), dots=$$('.dots button',s), i=0;
    function go(n){i=n;sl.forEach(function(x,k){x.hidden=k!==n});dots.forEach(function(d,k){d.classList.toggle('on',k===n)})}
    dots.forEach(function(d,k){d.onclick=function(){go(k)}});
    setInterval(function(){go((i+1)%sl.length)},7000);
  });
  // galeri
  var lb=$('[data-lb]');
  if(lb){
    var cap=$('[data-lb-cap]',lb), cnt=$('[data-lb-cnt]',lb), img=$('[data-lb-img]',lb), name='', total=1, idx=1, base='';
    function vary(u,i){ if(i<2)return u;
      return u.replace(/lock=(\d+)/,function(m,n){return 'lock='+(+n+i-1)}).replace(/seed\/([\w-]+)/,function(m,s){return 'seed/'+s+'-'+i}) }
    function draw(){cap.textContent=name;cnt.textContent=idx+' / '+total;
      if(img){img.style.display='';img.onerror=function(){img.onerror=function(){img.style.display='none'};img.src='https://picsum.photos/seed/cader-'+encodeURIComponent(name)+'-'+idx+'/1200/760'};
        img.src=vary(base,idx)||('https://picsum.photos/seed/cader-'+encodeURIComponent(name)+'/1200/760');img.alt=name}}
    $$('[data-album]').forEach(function(a){
      function open(){var t=a.querySelector('img');base=t?(t.currentSrc||t.getAttribute('src')||''):'';name=a.getAttribute('data-album');total=+a.getAttribute('data-count')||1;idx=1;draw();lb.hidden=false;document.body.style.overflow='hidden'}
      a.onclick=open; a.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
    });
    lb.addEventListener('click',function(e){if(e.target===lb){lb.hidden=true;document.body.style.overflow=''}});
    $('[data-lb-prev]',lb).onclick=function(){idx=idx>1?idx-1:total;draw()};
    $('[data-lb-next]',lb).onclick=function(){idx=idx<total?idx+1:1;draw()};
    $('[data-lb-close]',lb).onclick=function(){lb.hidden=true;document.body.style.overflow=''};
    document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape'){lb.hidden=true;document.body.style.overflow=''}if(e.key==='ArrowRight')$('[data-lb-next]',lb).click();if(e.key==='ArrowLeft')$('[data-lb-prev]',lb).click()});
  }
  // formlar: onay kutusu işaretlenmeden gönderilmez
  $$('form[data-form]').forEach(function(f){f.addEventListener('submit',function(e){
    e.preventDefault(); if(!f.checkValidity()){f.reportValidity();return}
    var ok=f.parentNode.querySelector('.form-ok'); if(ok){f.hidden=true;ok.hidden=false;ok.scrollIntoView({behavior:'smooth',block:'center'})}
    else{f.reset();toast('Mesajınız alındı. Onaydan sonra yayımlanacaktır.')}
  })});
  function toast(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2600)}
  // kopyala / paylaş
  $$('[data-copy]').forEach(function(b){b.onclick=function(){var t=b.getAttribute('data-copy')||location.href;
    if(navigator.clipboard)navigator.clipboard.writeText(t); toast('Kopyalandı')}});
  // arama sayfası
  var sf=$('[data-sitesearch]');
  if(sf){
    var inp=$('input',sf), res=$$('[data-res]'), em=$('[data-res-empty]'), info=$('[data-res-info]');
    function s(){var q=inp.value.trim().toLocaleLowerCase('tr'), n=0;
      res.forEach(function(r){var ok=!q||r.textContent.toLocaleLowerCase('tr').indexOf(q)>-1;r.hidden=!ok;if(ok)n++});
      em.hidden=n>0; info.textContent=q?('"'+inp.value.trim()+'" için '+n+' sonuç'):'Tüm içerikler';}
    sf.onsubmit=function(e){e.preventDefault();s()}; inp.oninput=s;
    var p=new URLSearchParams(location.search).get('q'); if(p){inp.value=p;s()}
  }
})();

// (alt bilgi içerik animasyonu kaldırıldı: içerik sabit, yalnızca perde etkisi var)

// akordeon: bir başlık açılınca aynı gruptaki diğerleri kapanır (tüm .acc grupları için geçerli)
(function(){
  [].slice.call(document.querySelectorAll('.acc')).forEach(function(g){
    var items=[].slice.call(g.querySelectorAll(':scope > details'));
    items.forEach(function(d){d.addEventListener('toggle',function(){
      if(d.open)items.forEach(function(o){if(o!==d)o.open=false});
    })});
  });
})();

// ses kaydı oynatıcı (demo): oynat / duraklat ve ilerleme çubuğu
(function(){
  var b=document.querySelector('[data-play]'); if(!b)return;
  var bar=document.querySelector('.ap-bar i'), on=false, p=0, t=null, play=b.innerHTML;
  b.onclick=function(){on=!on; b.setAttribute('aria-label',on?'Kaydı duraklat':'Kaydı oynat'); b.style.background=on?'#B01016':'';
    if(on){t=setInterval(function(){p=p>=100?0:p+1;bar.style.width=p+'%'},300)}else{clearInterval(t)}};
})();

// ana sayfa manşeti: tam görsel üzerinde kayan içerik
(function(){
  var h=document.querySelector('[data-hero]'); if(!h)return;
  var s=[].slice.call(h.querySelectorAll('.hs')), d=[].slice.call(h.querySelectorAll('.hs-dots button')), i=0, t;
  function go(n){i=(n+s.length)%s.length; s.forEach(function(x,k){x.classList.toggle('on',k===i)}); d.forEach(function(x,k){x.classList.toggle('on',k===i)})}
  function auto(){clearInterval(t); t=setInterval(function(){go(i+1)},7000)}
  d.forEach(function(x,k){x.onclick=function(){go(k);auto()}});
  h.querySelector('[data-hero-prev]').onclick=function(){go(i-1);auto()};
  h.querySelector('[data-hero-next]').onclick=function(){go(i+1);auto()};
  h.addEventListener('mouseenter',function(){clearInterval(t)}); h.addEventListener('mouseleave',auto); auto();
})();

// sekme kaydırıcısı okları
(function(){
  [].slice.call(document.querySelectorAll('.fsl')).forEach(function(w){
    var f=w.querySelector('.filters'), bs=[].slice.call(w.querySelectorAll('.fsl-b'));
    function st(){bs[0].disabled=f.scrollLeft<=2; bs[1].disabled=f.scrollLeft+f.clientWidth>=f.scrollWidth-2}
    bs.forEach(function(b){b.onclick=function(){f.scrollBy({left:(+b.getAttribute('data-fsl'))*260,behavior:'smooth'})}});
    f.addEventListener('scroll',st,{passive:true}); window.addEventListener('resize',st); st();
  });
})();
// pencere (modal)
(function(){
  function close(m){m.hidden=true;document.body.style.overflow=''}
  [].slice.call(document.querySelectorAll('[data-modal-open]')).forEach(function(b){b.onclick=function(){
    var m=document.querySelector(b.getAttribute('data-modal-open')); if(!m)return;
    var f=m.querySelector('form'), ok=m.querySelector('.form-ok'); if(f&&ok){f.hidden=false;ok.hidden=true}
    m.hidden=false;document.body.style.overflow='hidden'; var i=m.querySelector('input,select,textarea'); if(i)i.focus();
  }});
  [].slice.call(document.querySelectorAll('.modal')).forEach(function(m){
    m.addEventListener('click',function(e){if(e.target===m||e.target.closest('[data-modal-close]'))close(m)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)close(m)});
  });
})();
// seçime göre açılan form alanları
(function(){
  [].slice.call(document.querySelectorAll('[data-togglescope]')).forEach(function(s){
    function run(){var c=s.querySelector('[data-toggle] input:checked'), v=c?c.value:'';
      [].slice.call(s.querySelectorAll('[data-when]')).forEach(function(w){w.hidden=w.getAttribute('data-when').split(' ').indexOf(v)<0})}
    s.addEventListener('change',run); run();
  });
})();
// perde alt bilgi: yalnızca alt bilgi ekrana sığdığında etkin
(function(){
  var f=document.querySelector('.ftr'), h=document.querySelector('.hdr'); if(!f)return;
  function fit(){f.classList.toggle('curtain', f.offsetHeight <= window.innerHeight-(h?h.offsetHeight:0)-8)}
  window.addEventListener('resize',fit); window.addEventListener('load',fit); fit();
})();

// üst menü: sayfa kaydırılınca yumuşak gölge
(function(){
  var h=document.querySelector('.hdr'); if(!h)return;
  function s(){h.classList.toggle('scrolled',window.scrollY>8)} window.addEventListener('scroll',s,{passive:true}); s();
})();
// manşet alternatifleri (A, B, C): ortak geçiş
(function(){
  [].slice.call(document.querySelectorAll('[data-hx]')).forEach(function(h){
    var q=function(s){return [].slice.call(h.querySelectorAll(s))}, bg=q('.hx-s'), cs=q('[data-hx-c]'), go=q('[data-hx-go]'), n=h.querySelector('[data-hx-n]'), bar=h.querySelector('[data-hx-bar]'), i=0, t;
    function show(k){ i=(k+bg.length)%bg.length; bg.forEach(function(x,j){x.classList.toggle('on',j===i)}); cs.forEach(function(x,j){x.classList.toggle('on',j===i)});
      go.forEach(function(x){var on=+x.getAttribute('data-hx-go')===i; x.classList.toggle('on',on); if(x.hasAttribute('aria-expanded'))x.setAttribute('aria-expanded',on)});
      if(n)n.textContent=('0'+(i+1)).slice(-2); if(bar){bar.classList.remove('run'); void bar.offsetWidth; bar.classList.add('run')} }
    function auto(){ clearInterval(t); t=setInterval(function(){show(i+1)},7000) }
    go.forEach(function(x){x.onclick=function(){show(+x.getAttribute('data-hx-go')); auto()}});
    var p=h.querySelector('[data-hx-prev]'), nx=h.querySelector('[data-hx-next]'); if(p)p.onclick=function(){show(i-1);auto()}; if(nx)nx.onclick=function(){show(i+1);auto()};
    h.addEventListener('mouseenter',function(){clearInterval(t)}); h.addEventListener('mouseleave',auto); show(0); auto();
  });
})();
// alt blok C: son gelişmeler bandı
(function(){
  var w=document.querySelector('[data-qc]'); if(!w)return; var it=[].slice.call(w.querySelectorAll('.qc-it')), i=0, t;
  function go(k){i=(k+it.length)%it.length; it.forEach(function(x,j){x.classList.toggle('on',j===i)})}
  function auto(){clearInterval(t); t=setInterval(function(){go(i+1)},5000)}
  w.querySelector('[data-qc-p]').onclick=function(){go(i-1);auto()}; w.querySelector('[data-qc-n]').onclick=function(){go(i+1);auto()};
  w.addEventListener('mouseenter',function(){clearInterval(t)}); w.addEventListener('mouseleave',auto); auto();
})();
// ana sayfa: logo slider'ı (tek satır, kendiliğinden kayar)
(function(){
  var w=document.querySelector('[data-lgs]'); if(!w)return; var t=w.querySelector('[data-lgs-t]'), sec=w.closest('section'), tm;
  function step(){var c=t.querySelector('.lgt'); return c?c.getBoundingClientRect().width+14:200}
  function go(d){ var mx=t.scrollWidth-t.clientWidth; if(mx<=2)return; var x=t.scrollLeft+d*step(); if(x>mx+4)x=0; else if(x<-4)x=mx; t.scrollTo({left:Math.max(0,Math.min(mx,x)),behavior:'smooth'}) }
  function auto(){clearInterval(tm); tm=setInterval(function(){go(1)},3000)}
  var p=sec.querySelector('[data-lgs-p]'), n=sec.querySelector('[data-lgs-n]'); if(p)p.onclick=function(){go(-1);auto()}; if(n)n.onclick=function(){go(1);auto()};
  w.addEventListener('mouseenter',function(){clearInterval(tm)}); w.addEventListener('mouseleave',auto); t.addEventListener('touchstart',function(){clearInterval(tm)},{passive:true}); t.addEventListener('touchend',auto);
  auto();
})();

// boş bağlantılar: sayfa başına sıçramaz; paylaş düğmeleri paylaşım penceresini açar ya da bağlantıyı kopyalar
(function(){
  function toast(t){var d=document.createElement('div');d.className='stoast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2400)}
  document.addEventListener('click',function(e){var a=e.target.closest('a[href="#"]'); if(!a)return; e.preventDefault(); if(!a.classList.contains('btn')||a.hasAttribute('data-copy'))return;
    if(navigator.share){navigator.share({title:document.title,url:location.href}).catch(function(){})}
    else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(location.href).then(function(){toast('Bağlantı kopyalandı')},function(){toast('Bağlantı: '+location.href)})}
    else toast('Bağlantı: '+location.href)});
})();

// Escape ile mobil menü kapanır
document.addEventListener('keydown',function(e){ if(e.key!=='Escape')return; var d=document.querySelector('[data-drawer]'); if(d&&!d.hidden){d.hidden=true;document.body.style.overflow=''} });

// vefat: hiç taziye mesajı yoksa boş durum görünür
(function(){ var e=document.querySelector('[data-tz-empty]'); if(e)e.hidden=document.querySelectorAll('.tz:not(.dernek)').length>0 })();
