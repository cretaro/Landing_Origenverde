/* Analítica del blog: GA4 con modo de consentimiento y aviso de cookies, igual que en index.html.
   El ID debe coincidir con window.OV_GA4_ID de index.html y en/index.html. */
window.OV_GA4_ID='G-781QG1Y2Q0';
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
window.ovTrack=function(name,props){
  var ev=String(name).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
  gtag('event',ev,props||{});
};
(function(){
  var id=window.OV_GA4_ID; if(!/^G-[A-Z0-9]+$/.test(id)||id==='G-XXXXXXXXXX') return;
  var KEY='ov-consent', saved=null; try{saved=localStorage.getItem(KEY)}catch(e){}
  var EEA=['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];
  var off={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  gtag('consent','default',Object.assign({analytics_storage:'denied',region:EEA,wait_for_update:500},off));
  gtag('consent','default',Object.assign({analytics_storage:'granted'},off));
  if(saved) gtag('consent','update',{analytics_storage:saved==='si'?'granted':'denied'});
  gtag('js',new Date()); gtag('config',id);
  var g=document.createElement('script'); g.async=true; g.src='https://www.googletagmanager.com/gtag/js?id='+id; document.head.appendChild(g);
  if(saved) return;
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.createElement('div'); b.className='ov-cookies'; b.setAttribute('role','region'); b.setAttribute('aria-label','Aviso de cookies');
    b.innerHTML='<p>Usamos cookies de Google Analytics para saber cómo se usa esta página. Solo se guardan si usted acepta.</p><div><button type="button" data-v="si">Aceptar</button><button type="button" data-v="no">Rechazar</button></div>';
    b.addEventListener('click',function(e){
      var v=e.target.getAttribute&&e.target.getAttribute('data-v'); if(!v) return;
      try{localStorage.setItem(KEY,v)}catch(x){}
      gtag('consent','update',{analytics_storage:v==='si'?'granted':'denied'}); b.remove();
    });
    document.body.appendChild(b);
  });
})();
