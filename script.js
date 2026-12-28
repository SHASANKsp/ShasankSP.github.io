/* Research-area selector */
(function(){
  var data=JSON.parse(document.getElementById('doms').textContent), panel=document.querySelector('.motifs');
  function pick(b){
    document.querySelectorAll('.dom').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    var d=data[b.dataset.id];
    panel.style.setProperty('--c',d.c);
    panel.querySelector('h3').textContent=d.label; panel.querySelector('.dd').textContent=d.detail;
    panel.querySelector('ul').innerHTML=d.leaves.map(function(l){return '<li><b>'+l[0]+'</b><span>'+l[1]+'</span></li>'}).join('');
  }
  document.querySelectorAll('.dom').forEach(function(b){b.addEventListener('click',function(){pick(b)})});
})();

/* Lightbox for career photos */
(function(){
  var dlg=document.querySelector('.lightbox'); if(!dlg||!dlg.showModal) return;
  var img=dlg.querySelector('img'), cap=dlg.querySelector('figcaption');
  document.querySelectorAll('a[data-lightbox]').forEach(function(a){
    a.addEventListener('click',function(ev){
      ev.preventDefault(); img.src=a.getAttribute('href'); img.alt=a.dataset.caption||''; cap.textContent=a.dataset.caption||''; dlg.showModal();
    });
  });
  dlg.addEventListener('click',function(ev){ if(ev.target===dlg||ev.target.classList.contains('lb-close')) dlg.close(); });
  dlg.addEventListener('close',function(){ img.removeAttribute('src'); });
})();
