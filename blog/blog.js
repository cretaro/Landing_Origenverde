/* Blog: medición de clics (data-evento) y menú móvil, igual que en index.html */
/* Analítica: cualquier elemento con data-evento envía ese evento a ovTrack, con data-lugar como propiedad */
document.addEventListener('click',function(e){
  var el=e.target.closest&&e.target.closest('[data-evento]');
  if(!el||!window.ovTrack) return;
  var props={}; if(el.getAttribute('data-lugar')) props.lugar=el.getAttribute('data-lugar');
  ovTrack(el.getAttribute('data-evento'),props);
});
(function(){
  var top=document.querySelector('.top'), btn=top.querySelector('.menu-btn'), nav=document.getElementById('menu-principal');
  var mq=window.matchMedia('(max-width:860px)');
  function setOpen(open, focusBtn){
    top.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    if(open){ var first=nav.querySelector('a'); if(first) first.focus(); }
    else if(focusBtn){ btn.focus(); }
  }
  btn.addEventListener('click', function(){ setOpen(btn.getAttribute('aria-expanded')!=='true'); });
  nav.addEventListener('click', function(e){ if(e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function(e){
    if(e.key==='Escape' && top.classList.contains('open')) setOpen(false, true);
  });
  document.addEventListener('click', function(e){
    if(top.classList.contains('open') && !top.contains(e.target)) setOpen(false);
  });
  top.addEventListener('focusout', function(e){
    if(top.classList.contains('open') && e.relatedTarget && !top.contains(e.relatedTarget)) setOpen(false);
  });
  mq.addEventListener('change', function(e){ if(!e.matches) setOpen(false); });
})();
