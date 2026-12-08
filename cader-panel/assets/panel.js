
(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var low=function(s){return (s||'').toLocaleLowerCase('tr')};
  function toast(t){var h=$('[data-toasts]'); if(!h)return; var d=document.createElement('div'); d.className='toast'; d.textContent=t; h.appendChild(d); setTimeout(function(){d.remove()},2600)}
  // ---------- yan menü ----------
  var side=$('[data-side]'), scrim=$('[data-side-close]');
  function sideSet(o){ if(!side)return; side.classList.toggle('open',o); scrim.hidden=!o; document.body.style.overflow=o?'hidden':'' }
  $$('[data-side-open]').forEach(function(b){b.onclick=function(){sideSet(true)}}); if(scrim)scrim.onclick=function(){sideSet(false)};
  var sm=$('[data-side-min]');
  function minSet(o){ document.body.classList.toggle('side-min',o); try{sessionStorage.setItem('cader-menu',o?'1':'0')}catch(e){} }
  if(sm){ sm.onclick=function(){minSet(!document.body.classList.contains('side-min'))}; try{ if(sessionStorage.getItem('cader-menu')==='1')minSet(true) }catch(e){} }
  // ---------- açılır menüler, rol ----------
  $$('[data-dd]').forEach(function(b){b.onclick=function(e){e.stopPropagation(); var m=b.parentNode.querySelector('.dd-m'), was=m.hidden; $$('.dd-m').forEach(function(x){x.hidden=true}); m.hidden=!was}});
  function role(r){ document.body.classList.toggle('role-editor',r==='editor'); $$('[data-role]').forEach(function(x){x.classList.toggle('on',x.getAttribute('data-role')===r)});
    $$('[data-role-label]').forEach(function(x){x.textContent=r==='editor'?'Editör':'Süper Admin'}); try{sessionStorage.setItem('cader-rol',r)}catch(e){} }
  $$('[data-role]').forEach(function(b){b.onclick=function(){role(b.getAttribute('data-role')); toast('Rol görünümü: '+b.textContent)}});
  try{ if(sessionStorage.getItem('cader-rol')==='editor')role('editor') }catch(e){}
  var ra=$('[data-readall]'); if(ra)ra.onclick=function(){$$('.dot').forEach(function(d){d.remove()}); toast('Bildirimler okundu sayıldı')};
  // ---------- ⌘K: ekran arama ----------
  var ci=$('[data-cmd]'), cl=$('[data-cmd-list]');
  if(ci&&cl){ var items=$$('[data-cmd-i]',cl), ce=$('[data-cmd-empty]',cl);
    var cmdRun=function(){ var t=low(ci.value.trim()), n=0; items.forEach(function(a){ var ok=!t||low(a.textContent).indexOf(t)>-1; a.hidden=!ok; a.classList.remove('act'); if(ok&&!n++)a.classList.add('act') }); ce.hidden=n>0; cl.hidden=false };
    ci.addEventListener('focus',cmdRun); ci.addEventListener('input',cmdRun);
    ci.addEventListener('keydown',function(e){ if(e.key==='Enter'){ var a=$('.act',cl); if(a)location.href=a.getAttribute('href') } if(e.key==='Escape'){cl.hidden=true; ci.blur()} });
    document.addEventListener('keydown',function(e){ if((e.metaKey||e.ctrlKey)&&low(e.key)==='k'){ e.preventDefault(); ci.focus() } }); }
  // ---------- onay ve taşıma pencereleri ----------
  var cf=$('[data-confirm]'), cfCb=null, mv=$('[data-move]'), mvCb=null;
  function confirmBox(title,text,yes,cb){ if(!cf){cb&&cb();return} $('[data-c-title]',cf).textContent=title; $('[data-c-text]',cf).textContent=text; $('[data-c-yes]',cf).textContent=yes||'Evet, uygula'; cfCb=cb; cf.hidden=false; $('[data-c-yes]',cf).focus() }
  if(cf){ $$('[data-c-no]',cf).forEach(function(b){b.onclick=function(){cf.hidden=true}}); $('[data-c-yes]',cf).onclick=function(){cf.hidden=true; if(cfCb)cfCb()}; cf.addEventListener('click',function(e){ if(e.target===cf)cf.hidden=true }) }
  function moveBox(title,sum,opts,cb){ $('[data-mv-title]',mv).textContent=title; $('[data-mv-sum]',mv).textContent=sum; var s=$('[data-mv-sel]',mv); s.innerHTML=''; opts.forEach(function(o){var x=document.createElement('option'); x.textContent=o; s.appendChild(x)}); mvCb=cb; mv.hidden=false; s.focus() }
  if(mv){ $$('[data-mv-no]',mv).forEach(function(b){b.onclick=function(){mv.hidden=true}}); $('[data-mv-yes]',mv).onclick=function(){mv.hidden=true; if(mvCb)mvCb($('[data-mv-sel]',mv).value)}; mv.addEventListener('click',function(e){ if(e.target===mv)mv.hidden=true }) }
  // ---------- liste kartı ----------
  var openMenu=null, menuAt=0;
  function closeMenu(){ if(openMenu){openMenu.hidden=true; openMenu=null} }
  $$('[data-list]').forEach(function(L){
    var tb=$$('[data-st]',$('[data-lc-h]',L)), st=tb.length?tb[0].getAttribute('data-st'):'hepsi', q=$('[data-q]',L), em=$('[data-empty]',L), cnt=$('[data-count]',L), tbl=$('.tbl',L), unit=L.getAttribute('data-unit')||'kayıt';
    var flt=$('[data-flt]',L), fo=$('[data-flt-open]',L), fn=$('[data-flt-n]',L), applied=[], bulk=$('[data-bulk]',L), head=$('[data-lc-h]',L), menu=$('[data-rmenu]',L), all=$('[data-ckall]',L), cur=null;
    var hasCop=!!$('[data-cop]',L);
    function rows(){return $$('tbody tr',L)}
    function match(s,k){return k==='hepsi'?s!=='cop':s===k}
    function vis(){return rows().filter(function(r){return !r.hidden})}
    function sync(){ var v=vis(), n=v.filter(function(r){return $('[data-ck]',r).checked}).length; v.forEach(function(r){r.classList.toggle('sel-r',$('[data-ck]',r).checked)});
      bulk.hidden=!n; head.hidden=!!n; $('[data-bulk-n]',bulk).textContent=n+' '+unit+' seçildi'; if(all){all.checked=n>0&&n===v.length; all.indeterminate=n>0&&n<v.length} }
    function run(){ var t=q?low(q.value):'', n=0, rs=rows();
      tb.forEach(function(b){ var k=b.getAttribute('data-st'), i=$('[data-n]',b); if(i)i.textContent=rs.filter(function(r){return match(r.getAttribute('data-st'),k)}).length });
      rs.forEach(function(r){ var txt=low(r.textContent+' '+r.getAttribute('data-f'));
        var ok=match(r.getAttribute('data-st'),st)&&(!t||txt.indexOf(t)>-1)&&applied.every(function(g){return !g.length||g.some(function(v){return txt.indexOf(low(v))>-1})});
        r.hidden=!ok; if(!ok)$('[data-ck]',r).checked=false; if(ok)n++;
        var d=$('[data-row-del]',r); if(d){ var c=r.getAttribute('data-st')==='cop'||!hasCop; d.title=c?'Kalıcı olarak sil':'Çöpe taşı'; d.setAttribute('aria-label',d.title) } });
      em.hidden=n>0; tbl.hidden=n===0; cnt.textContent=n?(n+' sonuçtan 1–'+n+' · 1 sayfa'):'0 sonuç'; sync() }
    tb.forEach(function(b){b.onclick=function(){st=b.getAttribute('data-st'); tb.forEach(function(x){x.classList.toggle('on',x===b)}); run()}});
    if(q)q.oninput=run;
    if(fo){ fo.onclick=function(e){e.stopPropagation(); flt.hidden=!flt.hidden; fo.setAttribute('aria-expanded',String(!flt.hidden))};
      flt.addEventListener('click',function(e){e.stopPropagation()});
      $('[data-flt-apply]',flt).onclick=function(){ applied=$$('[data-flt-g]',flt).map(function(g){return $$('input:checked',g).map(function(i){return i.value})});
        var c=applied.reduce(function(a,g){return a+g.length},0); fn.textContent=c; fn.hidden=!c; flt.hidden=true; run() };
      $('[data-flt-clear]',flt).onclick=function(){ $$('input',flt).forEach(function(i){i.checked=false}); applied=[]; fn.hidden=true; run() }; }
    $('[data-clear]',L).onclick=function(){ if(q)q.value=''; if(flt){$$('input',flt).forEach(function(i){i.checked=false}); applied=[]; fn.hidden=true} run() };
    L.addEventListener('change',function(e){ if(e.target.matches('[data-ck]'))sync(); if(e.target===all){ vis().forEach(function(r){$('[data-ck]',r).checked=all.checked}); sync() } });
    var am=$('[data-ckall-m]',L); if(am)am.onclick=function(){ vis().forEach(function(r){$('[data-ck]',r).checked=true}); sync() };
    $('[data-bulk-clear]',bulk).onclick=function(){ rows().forEach(function(r){$('[data-ck]',r).checked=false}); sync() };
    function name(r){ var b=$('.c-main b',r); return b?b.textContent:'Kayıt' }
    function setBadge(r,cls,txt){ var b=$('.bdg',r); if(b){ b.className='bdg '+cls; b.textContent=txt } }
    function toCop(list){ list.forEach(function(r){ r.setAttribute('data-prev',r.getAttribute('data-st')); r.setAttribute('data-st','cop'); r.setAttribute('data-site','0'); setBadge(r,'b-gray','Çöpte'); $('[data-ck]',r).checked=false }); run() }
    $$('[data-bulk-act]',bulk).forEach(function(b){b.onclick=function(){ var a=b.getAttribute('data-bulk-act'), sel=vis().filter(function(r){return $('[data-ck]',r).checked});
      if(a==='Çöpe Taşı'){ confirmBox(sel.length+' '+unit+' çöpe taşınsın mı?','Seçilen kayıtlar yayından kalkar ve Çöp sekmesine taşınır; oradan geri alınabilir.','Çöpe Taşı',function(){ if(hasCop)toCop(sel); else {sel.forEach(function(r){r.remove()}); run()} toast(sel.length+' '+unit+' çöpe taşındı') }) }
      else { sel.forEach(function(r){$('[data-ck]',r).checked=false}); sync(); toast(a+': '+sel.length+' '+unit) } }});
    L.addEventListener('click',function(e){
      var d=e.target.closest('[data-row-del]'), m=e.target.closest('[data-row-menu]'), r;
      if(d){ r=d.closest('tr'); var nm=name(r);
        if(hasCop&&r.getAttribute('data-st')!=='cop') confirmBox('Kayıt çöpe taşınsın mı?','“'+nm+'” yayından kalkar ve Çöp sekmesine taşınır; oradan geri alınabilir.','Çöpe Taşı',function(){ toCop([r]); toast('“'+nm+'” çöpe taşındı') });
        else confirmBox('Kalıcı olarak silinsin mi?','“'+nm+'” kalıcı olarak silinir. Bu işlem geri alınamaz; denetim izine yazılır.','Kalıcı Olarak Sil',function(){ r.remove(); run(); toast('“'+nm+'” silindi') });
        return }
      if(m){ e.stopPropagation(); r=m.closest('tr'); if(openMenu===menu&&cur===r){closeMenu();return} closeMenu(); cur=r; var c=r.getAttribute('data-st')==='cop';
        $$('.rm-g',menu).forEach(function(g){ var isCop=g.classList.contains('rm-cop'), isSite=g.hasAttribute('data-rm-site'); g.hidden=c?!isCop:(isCop||(isSite&&r.getAttribute('data-site')!=='1'));
          if(isCop)$$('button',g).forEach(function(b){b.hidden=b.textContent.indexOf('Çöpe')>-1}) });
        menu.hidden=false; openMenu=menu; menuAt=Date.now();
        if(window.innerWidth>=720){ var bx=m.getBoundingClientRect(), mh=menu.offsetHeight, top=bx.bottom+6; if(top+mh>window.innerHeight-8)top=Math.max(8,bx.top-mh-6);
          menu.style.top=top+'px'; menu.style.left=Math.max(8,bx.right-260)+'px' } else { menu.style.top=''; menu.style.left='' }
        return }
      var it=e.target.closest('[data-rmenu] button'); if(it&&cur){ var tx=it.textContent; closeMenu();
        if(tx.indexOf('Çöpten Geri Al')>-1){ cur.setAttribute('data-st',cur.getAttribute('data-prev')||'taslak'); setBadge(cur,'b-gray','Taslak'); cur.setAttribute('data-st','taslak'); run(); toast('“'+name(cur)+'” taslak olarak geri alındı'); e.stopImmediatePropagation(); }
        else if(tx.indexOf('Kalıcı Olarak Sil')>-1||tx.indexOf('Kişisel Veriyi Sil')>-1){ var rr=cur, n2=name(rr); e.stopImmediatePropagation();
          confirmBox('Kalıcı olarak silinsin mi?','“'+n2+'” kalıcı olarak silinir. Bu işlem geri alınamaz; denetim izine yazılır.','Kalıcı Olarak Sil',function(){ rr.remove(); run(); toast('“'+n2+'” silindi') }) } }
    },true);
    run();
  });
  window.addEventListener('scroll',function(){ if(Date.now()-menuAt>400)closeMenu() },true); window.addEventListener('resize',closeMenu);
  // ---------- genel tıklama: sekmeler, onay, bildirim, dışarı tıklama ----------
  document.addEventListener('click',function(e){
    var tbn=e.target.closest('[data-tabs] button');
    if(tbn){ var t=tbn.parentNode, sc=t.parentNode; $$('button',t).forEach(function(x){x.classList.toggle('on',x===tbn)});
      $$('[data-panel]',sc).forEach(function(p){ if(p.parentNode===sc)p.hidden=p.getAttribute('data-panel')!==tbn.getAttribute('data-tab') }) }
    if(!e.target.closest('.dd-m'))$$('.dd-m').forEach(function(x){x.hidden=true});
    if(!e.target.closest('[data-flt]'))$$('[data-flt]').forEach(function(x){x.hidden=true});
    if(cl&&!e.target.closest('.t-sw'))cl.hidden=true;
    if(!e.target.closest('[data-rmenu]')&&!e.target.closest('[data-row-menu]'))closeMenu();
    var c=e.target.closest('[data-confirm-open]'); if(c){ var a=c.getAttribute('data-confirm-open'); confirmBox(a+'?',(a.indexOf('Kalıcı')>-1?'Bu işlem geri alınamaz. ':'')+'İşlem denetim izine kaydedilir.','Evet, uygula',function(){toast(a+': uygulandı')}); return }
    var ts=e.target.closest('[data-toast]'); if(ts)toast(ts.getAttribute('data-toast'));
  });
  // ---------- kategoriler çekmecesi (modülün içinde; ayrı sayfa yok) ----------
  var host=$('[data-drawer-host]');
  function drClose(){ host.hidden=true; host.innerHTML=''; document.body.style.overflow='' }
  function slug(s){ var m={'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'}; return low(s).replace(/[çğıöşüâîû]/g,function(c){return m[c]}).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') }
  var kEl=null, kPar=null;
  function kRefresh(){ var D=$('[data-katdr]',host); if(!D)return; var u=D.getAttribute('data-unit'), ks=$$('[data-kat]',D), ns=0;
    ks.forEach(function(k){ var s=$$('[data-sub]',k).length, c=$$('[data-col]',k); ns+=s; if(!s)c.forEach(function(x){x.remove()}); c.forEach(function(x){$('[data-colsum]',x).textContent=s+' alt konu'}); $('[data-ksum]',k).textContent=(s?'1 sütun · ':'')+s+' alt konu · '+k.getAttribute('data-n')+' '+u });
    $('[data-kat-total]',D).textContent=ks.length+' ana kategori · '+ns+' alt konu' }
  function kView(v){ $$('[data-kv]',host).forEach(function(x){x.hidden=x.getAttribute('data-kv')!==v}); var c=$('[data-kv="'+v+'"] .dr-c',host); if(c)c.scrollTop=0 }
  function kNames(){ return $$('[data-kat]',host).map(function(k){return $('summary [data-kn]',k).textContent}) }
  function kPreview(){ var ad=$('[data-kf-ad]',host), sl=$('[data-kf-slug]',host), st=$('[data-kf-st]',host); $('[data-kf-pslug]',host).textContent=sl.value; $('[data-kf-ptitle]',host).textContent=st.value||(ad.value+' | ÇADER'); kCnt() }
  function kCnt(){ $$('[data-kv="form"] .f',host).forEach(function(f){ var c=$('.cnt',f), i=$('input[maxlength],textarea[maxlength]',f); if(c&&i)c.textContent=i.value.length+' / '+i.getAttribute('maxlength') }) }
  function kForm(el,tur,parent){ kEl=el; var F=$('[data-kv="form"]',host), ad=$('[data-kf-ad]',F), isSub=el?el.hasAttribute('data-sub'):tur==='alt';
    var nm=el?(isSub?$('[data-kn]',el):$('summary [data-kn]',el)).textContent:'';
    $('[data-kf-title]',F).textContent=el?(nm+' · Düzenle'):(isSub?'Yeni Alt Konu':'Yeni Kategori'); ad.value=nm;
    $$('[data-kf-tur]',F).forEach(function(r){r.checked=r.value===(isSub?'alt':'ana'); r.disabled=!!el});
    var us=$('[data-kf-ust]',F); us.innerHTML=''; kNames().forEach(function(n){var o=document.createElement('option'); o.textContent=n; us.appendChild(o)});
    var p=parent||(el&&isSub?$('summary [data-kn]',el.closest('[data-kat]')).textContent:''); if(p)us.value=p;
    $$('[data-kf-ustw]',F).forEach(function(u){u.hidden=!isSub}); $('[data-kf-slug]',F).value=slug(nm); $('[data-kf-st]',F).value=nm?nm+' | ÇADER':''; $('[data-kf-del]',F).hidden=!el;
    var er=$('[data-kf-err]',F); er.classList.remove('err'); er.textContent='Sitede süzgeçte ve sayfa başlığında görünür'; ad.closest('.f').classList.remove('bad');
    var t0=$('[data-tabs] button',F); if(t0)t0.click(); kPreview(); kView('form'); ad.focus() }
  function kDelete(el){ var isSub=el.hasAttribute('data-sub'), D=$('[data-katdr]',host), u=D.getAttribute('data-unit'), nm=(isSub?$('[data-kn]',el):$('summary [data-kn]',el)).textContent, n=+el.getAttribute('data-n'), ns=isSub?0:$$('[data-sub]',el).length;
    var done=function(to){ el.remove(); kRefresh(); kView('list'); toast('“'+nm+'” çöpe taşındı'+(to?'; '+n+' '+u+' “'+to+'” altına alındı':'')) };
    if(n>0){ var opts=[]; $$('[data-kat]',host).forEach(function(k){ var kn=$('summary [data-kn]',k).textContent; if(k!==el)opts.push(kn); $$('[data-sub]',k).forEach(function(s){ if(s!==el&&k!==el)opts.push(kn+' › '+$('[data-kn]',s).textContent) }) });
      if(!opts.length){ toast('Önce kayıtların taşınacağı başka bir kategori açın'); return }
      moveBox('“'+nm+'” silinmeden önce kayıtlar taşınmalı',n+' '+u+(ns?' · '+ns+' alt konu':''),opts,done) }
    else confirmBox('“'+nm+'” silinsin mi?','İçinde kayıt yok. Kategori çöpe gider ve oradan geri alınabilir.','Çöpe Taşı',function(){done()}) }
  document.addEventListener('click',function(e){ var b=e.target.closest('[data-drawer-open]'); if(!b||!host)return; var t=document.getElementById(b.getAttribute('data-drawer-open')); if(!t)return;
    host.innerHTML=''; host.appendChild(t.content.cloneNode(true)); host.hidden=false; document.body.style.overflow='hidden'; kRefresh(); var x=$('[data-drawer-close]',host); if(x)x.focus() });
  if(host){ host.addEventListener('click',function(e){
      if(e.target===host||e.target.closest('[data-drawer-close]')){ drClose(); return }
      var x;
      if((x=e.target.closest('[data-kat-addsub]'))){ e.preventDefault(); kForm(null,'alt',$('summary [data-kn]',x.closest('[data-kat]')).textContent); return }
      if((x=e.target.closest('[data-kat-edit]'))){ e.preventDefault(); kForm(x.closest('[data-sub]')||x.closest('[data-kat]')); return }
      if((x=e.target.closest('[data-kat-del]'))){ e.preventDefault(); kDelete(x.closest('[data-sub]')||x.closest('[data-kat]')); return }
      if(e.target.closest('[data-kat-new]')){ kForm(null,'ana'); return }
      if(e.target.closest('[data-kf-back]')){ kView('list'); return }
      if(e.target.closest('[data-kf-del]')){ if(kEl)kDelete(kEl); return }
      if(e.target.closest('[data-kf-save]')){ e.preventDefault(); var F=$('[data-kv="form"]',host), ad=$('[data-kf-ad]',F), v=ad.value.trim(), er=$('[data-kf-err]',F);
        if(!v){ er.textContent='Kategori adı zorunlu.'; er.classList.add('err'); ad.closest('.f').classList.add('bad'); var t0=$('[data-tabs] button',F); if(t0)t0.click(); ad.focus(); return }
        var isSub=$('[data-kf-tur]:checked',F).value==='alt', first=$('[data-kat]',host);
        if(kEl){ (kEl.hasAttribute('data-sub')?$('[data-kn]',kEl):$('summary [data-kn]',kEl)).textContent=v }
        else if(isSub){ var par=$$('[data-kat]',host).filter(function(k){return $('summary [data-kn]',k).textContent===$('[data-kf-ust]',F).value})[0]||first;
          var s=document.createElement('div'); s.className='ks'; s.setAttribute('data-sub',''); s.setAttribute('data-n','0');
          s.innerHTML='<span data-kn></span><small>0</small>'+$('[data-kat-edit]',first).outerHTML+$('[data-kat-del]',first).outerHTML; $('[data-kn]',s).textContent=v; $('[data-subs]',par).appendChild(s); par.open=true }
        else { var k=first.cloneNode(true); k.setAttribute('data-n','0'); k.open=false; $('[data-subs]',k).innerHTML=''; $('summary [data-kn]',k).textContent=v;
          var col=$('input[name=kcol]:checked',F); if(col)$('.kdot',k).style.background=col.value; $('[data-kat-list]',host).appendChild(k) }
        kRefresh(); kView('list'); toast('“'+v+'” kaydedildi') }
    });
    host.addEventListener('input',function(e){ if(e.target.matches('[data-kf-ad]')){ var F=$('[data-kv="form"]',host); $('[data-kf-slug]',F).value=slug(e.target.value); $('[data-kf-st]',F).value=e.target.value?e.target.value+' | ÇADER':''; e.target.closest('.f').classList.remove('bad') } if(e.target.closest('[data-kv="form"]'))kPreview() });
    host.addEventListener('change',function(e){ if(e.target.matches('[data-kf-tur]'))$$('[data-kf-ustw]',host).forEach(function(u){u.hidden=e.target.value!=='alt'}) }); }
  document.addEventListener('keydown',function(e){ if(e.key!=='Escape')return; if(mv&&!mv.hidden)mv.hidden=true; else if(cf&&!cf.hidden)cf.hidden=true; else if(openMenu)closeMenu(); else if(host&&!host.hidden){ var fv=$('[data-kv="form"]',host); if(fv&&!fv.hidden)kView('list'); else drClose() } else sideSet(false) });
  // ---------- form bileşenleri ----------
  $$('[data-cnt]').forEach(function(c){ var i=document.getElementById(c.getAttribute('data-cnt')); if(!i)return; var mx=+c.textContent.split('/')[1];
    function u(){ c.textContent=i.value.length+' / '+mx; c.classList.toggle('over',i.value.length>mx) } i.addEventListener('input',u); u() });
  $$('.rte').forEach(function(r){ var c=$('.rte-c',r), w=$('[data-words]',r), blk=$('[data-blk]',r);
    function wc(){ if(!w)return; var t=c.textContent.trim(), n=t.split(/\s+/).filter(Boolean).length; w.textContent=n+' kelime · '+t.length+' karakter · Okuma '+Math.max(1,Math.round(n/200))+' dk' } c.addEventListener('input',wc); wc();
    if(blk)blk.onchange=function(){ c.focus(); document.execCommand('formatBlock',false,blk.value) };
    $$('[data-cmd]',r).forEach(function(b){b.onclick=function(){ var k=b.getAttribute('data-cmd'); c.focus();
      if(['bold','italic','underline','strikeThrough','undo','redo'].indexOf(k)>-1)document.execCommand(k);
      else if(k==='quote')document.execCommand('formatBlock',false,'blockquote');
      else if(k==='ul')document.execCommand('insertUnorderedList'); else if(k==='ol')document.execCommand('insertOrderedList');
      else if(k==='hr')document.execCommand('insertHorizontalRule'); else if(k==='clear')document.execCommand('removeFormat');
      else if(k==='link')document.execCommand('createLink',false,'https://caderdernegi.com/');
      else if(k==='img')toast('Medya Havuzu açıldı'); else if(k==='video')toast('Video bağlantısı penceresi açıldı'); else if(k==='embed')toast('Gömülü içerik penceresi açıldı');
      wc() }}) });
  $$('[data-rep]').forEach(function(r){ var list=$('[data-rep-list]',r);
    r.addEventListener('click',function(e){ var d=e.target.closest('[data-rep-del]');
      if(d){ if($$('.rp-r',list).length>1)d.closest('.rp-r').remove(); else toast('En az bir satır kalmalı'); return }
      if(e.target.closest('[data-rep-add]')){ var n=$('.rp-r',list).cloneNode(true); $$('input',n).forEach(function(i){i.value=''}); list.appendChild(n); $('input',n).focus() } }) });
  $$('[data-sort]').forEach(function(s){ s.addEventListener('click',function(e){ var b=e.target.closest('[data-mv]'); if(!b)return; var r=b.closest('.sort-r');
    if(b.getAttribute('data-mv')==='up'&&r.previousElementSibling)r.parentNode.insertBefore(r,r.previousElementSibling);
    else if(b.getAttribute('data-mv')==='dn'&&r.nextElementSibling)r.parentNode.insertBefore(r.nextElementSibling,r);
    toast('Sıra güncellendi') }) });
  $$('[data-tags]').forEach(function(T){ var inp=$('input',T);
    function ana(){ $$('.tg',T).forEach(function(t,i){ t.classList.toggle('ana',i===0); var em=$('em',t); if(i===0&&!em){em=document.createElement('em'); em.textContent='ANA'; t.insertBefore(em,t.firstChild)} else if(i>0&&em)em.remove() }) }
    T.addEventListener('click',function(e){ var x=e.target.closest('[data-tg-x]'); if(x){ x.closest('.tg').remove(); ana(); return } var t=e.target.closest('.tg'); if(t&&T.firstElementChild!==t){ T.insertBefore(t,T.firstElementChild); ana(); toast('Ana alt konu değişti') } });
    inp.addEventListener('keydown',function(e){ if(e.key!=='Enter')return; e.preventDefault(); var v=inp.value.trim(); if(!v)return; var t=document.createElement('span'); t.className='tg';
      t.innerHTML='<span></span><button type="button" data-tg-x aria-label="Kaldır">×</button>'; t.firstChild.textContent=v; T.insertBefore(t,inp); inp.value=''; ana() }) });
  $$('[data-media] .m-it').forEach(function(m){m.onclick=function(){m.classList.toggle('sel-r')}});
  // ---------- kart süzgeci, medya havuzu, görünüm değiştirici ----------
  $$('[data-cards]').forEach(function(w){ var bs=$$('[data-cst]',w); bs.forEach(function(b){b.onclick=function(){ bs.forEach(function(x){x.classList.toggle('on',x===b)}); var k=b.getAttribute('data-cst'); $$('[data-cs]',w).forEach(function(c){c.hidden=!!k&&c.getAttribute('data-cs')!==k}) }}) });
  $$('[data-mp]').forEach(function(M){ var fac='', use='', q=$('[data-mq]',M), cards=$$('.m-card',M), g=$('.mp-g',M), bulk=$('[data-mbulk]',M), head=$('[data-mhead]',M), cnt=$('[data-mcount]',M);
    function sync(){ var n=cards.filter(function(c){return !c.hidden&&$('input',c).checked}).length; cards.forEach(function(c){c.classList.toggle('sel-r',$('input',c).checked)}); bulk.hidden=!n; head.hidden=!!n; $('[data-mbulk-n]',bulk).textContent=n+' dosya seçildi' }
    function run(){ var t=low(q.value), n=0; cards.forEach(function(c){ var ok=(!fac||c.getAttribute('data-fac')===fac)&&(!use||c.getAttribute('data-use')===use)&&(!t||low(c.textContent).indexOf(t)>-1); c.hidden=!ok; if(!ok)$('input',c).checked=false; if(ok)n++ }); cnt.textContent=n+' dosya gösteriliyor'; sync() }
    $$('.fac [data-fac]',M).forEach(function(b){b.onclick=function(){ fac=b.getAttribute('data-fac'); $$('.fac [data-fac]',M).forEach(function(x){x.classList.toggle('on',x===b)}); run() }});
    $$('.stabs [data-use]',M).forEach(function(b){b.onclick=function(){ use=b.getAttribute('data-use'); $$('.stabs [data-use]',M).forEach(function(x){x.classList.toggle('on',x===b)}); run() }});
    $$('[data-mview]',M).forEach(function(b){b.onclick=function(){ $$('[data-mview]',M).forEach(function(x){x.classList.toggle('on',x===b)}); g.classList.toggle('listv',b.getAttribute('data-mview')==='liste') }});
    q.oninput=run; M.addEventListener('change',function(e){ if(e.target.matches('.m-card input'))sync() }); $('[data-mbulk-clear]',bulk).onclick=function(){ cards.forEach(function(c){$('input',c).checked=false}); sync() }; run() });
  $$('[data-seg]').forEach(function(S){ $$('button',S).forEach(function(b){b.addEventListener('click',function(){ $$('button',S).forEach(function(x){x.classList.toggle('on',x===b)}); var t=S.getAttribute('data-seg'); if(t)$$('['+t+']').forEach(function(p){p.hidden=p.getAttribute(t)!==b.getAttribute('data-v')}) })}) });
  // ---------- kaydet, giriş ----------
  $$('[data-edit]').forEach(function(f){ f.addEventListener('submit',function(){ if(!f.checkValidity()){ var bad=f.querySelector(':invalid'); var p=bad&&bad.closest('[data-panel]');
      if(p&&p.hidden){ var t=f.querySelector('[data-tab="'+p.getAttribute('data-panel')+'"]'); if(t)t.click() } f.reportValidity(); toast('Zorunlu alanlar eksik'); return }
      var ok=$('.sv-ok',f); if(ok&&ok.lastChild)ok.lastChild.textContent=' Kaydedildi · az önce · Mustafa Aydın'; toast('Değişiklikler kaydedildi') }) });
  $$('form[data-auth]').forEach(function(f){ f.addEventListener('submit',function(e){ e.preventDefault(); if(!f.checkValidity()){f.reportValidity();return} location.href='index.html' }) });
  $$('[data-show]').forEach(function(b){b.onclick=function(){ $$('[data-view]').forEach(function(v){v.hidden=v.getAttribute('data-view')!==b.getAttribute('data-show')}) }});
})();

// ---------- V3: sosyal medya bileşeni (platform platform metin, sayaç, canlı önizleme) ----------
(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  function toast(t){var h=$('[data-toasts]'); if(!h)return; var d=document.createElement('div'); d.className='toast'; d.textContent=t; h.appendChild(d); setTimeout(function(){d.remove()},2600)}
  var prev=$('[data-sm-prev]');
  function esc(s){return s.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
  $$('[data-sm]').forEach(function(S){
    var ps=$$('[data-sm-p]',S), tx=$('[data-sm-tx]',S), on=$('[data-sm-on]',S), cur=ps[0], base=tx.value, st={};
    ps.forEach(function(p){ st[p.getAttribute('data-sm-p')]={text:base,on:p.getAttribute('data-st')!=='kapali'} });
    function count(v,name){ return name==='X'?v.replace(/https?:\/\/\S+/g,'x'.repeat(23)).length:v.length }
    function paint(){ var n=cur.getAttribute('data-sm-p'), lim=+cur.getAttribute('data-lim'), v=tx.value, c=count(v,n), bar=$('[data-sm-bar]',S);
      $('[data-sm-cnt]',S).textContent=c+' / '+lim; $('[data-sm-left]',S).textContent=lim-c; $('[data-sm-nl]',S).textContent=(v.match(/https?:\/\/\S+/g)||[]).length; $('[data-sm-nt]',S).textContent=(v.match(/#[^\s#]+/g)||[]).length;
      bar.style.width=Math.min(100,c*100/lim)+'%'; bar.classList.toggle('over',c>lim); $('[data-sm-cnt]',S).style.color=c>lim?'var(--red)':'';
      if(prev){ $('[data-sm-pt]',prev).innerHTML=esc(v).replace(/(https?:\/\/\S+)/g,'<a>$1</a>').replace(/(#[^\s#<]+)/g,'<span class="tg2">$1</span>'); $('[data-sm-pn]',prev).textContent=n+' gönderisi'; $('[data-sm-ph]',prev).textContent=cur.getAttribute('data-ah')+' · 1 dk' } }
    function pick(p){ st[cur.getAttribute('data-sm-p')].text=tx.value; cur=p; var n=p.getAttribute('data-sm-p'), s=p.getAttribute('data-st');
      ps.forEach(function(x){x.classList.toggle('on',x===p)}); tx.value=st[n].text; on.checked=st[n].on;
      $('[data-sm-an]',S).textContent=p.getAttribute('data-an'); $('[data-sm-ah]',S).textContent=p.getAttribute('data-ah'); $('[data-sm-ed]',S).textContent=n+' editörü'; $('[data-sm-hint]',S).textContent=p.getAttribute('data-hint');
      var b=$('[data-sm-as]',S); b.className='bdg '+(s==='bagli'?'b-blue':s==='hata'?'b-solidred':'b-gray'); b.textContent=s==='bagli'?'Bağlı':s==='hata'?'Süresi doldu':'Bağlı değil';
      var w=$('[data-sm-warn]',S); w.hidden=s==='bagli'; $('[data-sm-wn]',S).textContent=n; $$('.dd-m',S).forEach(function(m){m.hidden=true}); paint() }
    ps.forEach(function(p){p.addEventListener('click',function(e){e.stopPropagation(); pick(p)})});
    tx.addEventListener('input',paint);
    on.addEventListener('change',function(){ var n=cur.getAttribute('data-sm-p'); st[n].on=on.checked; cur.classList.toggle('off',!on.checked); toast(n+(on.checked?': paylaşılacak':': paylaşılmayacak')) });
    $('[data-sm-regen]',S).onclick=function(){ tx.value=base; paint(); toast(cur.getAttribute('data-sm-p')+' metni yeniden üretildi') };
    $$('[data-sm-ins]',S).forEach(function(b){b.onclick=function(){ var k=b.getAttribute('data-sm-ins'), n=cur.getAttribute('data-sm-p');
      if(k==='b'||k==='i'){ toast(n==='Telegram'?'Biçim uygulandı':n+' biçimlendirme desteklemez'); return }
      var ins=k==='link'?(' '+tx.getAttribute('data-link')):k; var a=tx.selectionStart||tx.value.length; tx.value=tx.value.slice(0,a)+ins+tx.value.slice(a); tx.focus(); paint() }});
    $$('[data-sm-r]',S).forEach(function(r){r.onchange=function(){ $('[data-sm-rz]',S).textContent=r.getAttribute('data-sm-r')+(r.getAttribute('data-sm-r').indexOf('×')>-1?' önerilir':''); var m={'1200×675':'16/9','1080×1080':'1/1'}[r.getAttribute('data-sm-r')]||'4/3';
      $('[data-sm-img]',S).style.aspectRatio=m; if(prev)$('[data-sm-pi]',prev).style.aspectRatio=m }});
    $$('[data-sm-y]',S).forEach(function(r){r.onchange=function(){ $('[data-sm-when]',S).hidden=r.getAttribute('data-sm-y')!=='zaman' }});
    var sc=$('[data-sm-sc]',S), ar=$$('[data-sm-sl]',S);
    function arrows(){ var mx=sc.scrollWidth-sc.clientWidth; ar[0].hidden=sc.scrollLeft<=2; ar[1].hidden=sc.scrollLeft>=mx-2 }
    ar.forEach(function(b){b.onclick=function(){ sc.scrollBy({left:+b.getAttribute('data-sm-sl')*Math.max(160,sc.clientWidth*.7),behavior:'smooth'}) }});
    sc.addEventListener('scroll',arrows,{passive:true}); window.addEventListener('resize',arrows);
    ps.forEach(function(p){ if(sc.contains(p))p.addEventListener('click',function(){ var r=p.getBoundingClientRect(), q=sc.getBoundingClientRect(); if(r.left<q.left||r.right>q.right)sc.scrollBy({left:r.left-q.left-12,behavior:'smooth'}) }) });
    pick(cur); arrows(); setTimeout(arrows,300);
    document.addEventListener('click',function(e){ if(e.target.closest('[data-tabs] button'))setTimeout(arrows,30) });
  });
  // önizleme yalnız Sosyal Medya bileşeni görünürken açık
  function sync(){ if(!prev)return; var s=$('[data-sm]'); prev.hidden=!(s&&s.offsetParent!==null) }
  document.addEventListener('click',function(e){ if(e.target.closest('[data-tabs] button'))setTimeout(sync,0) }); sync();
})();
