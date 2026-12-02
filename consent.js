(function(){
var K='sd-consent',v=null;try{v=localStorage.getItem(K)}catch(e){}
if(v==='granted'||v==='denied')return;
var s=document.createElement('style');
s.textContent='.sdc{position:fixed;z-index:9999;left:16px;right:16px;bottom:16px;margin:0 auto;max-width:520px;display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:16px;background:var(--glass,rgba(17,22,32,.9));border:1px solid var(--line,rgba(255,255,255,.1));-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3);box-shadow:0 12px 40px rgba(0,0,0,.28);font:14px/1.45 Inter,system-ui,sans-serif;color:var(--ink,#eef2f8)}'
+'.sdc p{margin:0;flex:1;color:var(--mute,#98a3b5)}.sdc p b{color:var(--ink,#eef2f8);font-weight:600}.sdc a{color:inherit;text-decoration:underline;text-underline-offset:2px}'
+'.sdc div{display:flex;gap:8px;flex:none}.sdc button{font:600 14px/1 Inter,system-ui,sans-serif;padding:11px 16px;border-radius:10px;cursor:pointer;border:1px solid var(--line,rgba(255,255,255,.1));background:var(--glass2,rgba(255,255,255,.06));color:var(--ink,#eef2f8)}'
+'.sdc button.y{background:var(--ink,#eef2f8);color:var(--bg,#0b0f16);border-color:transparent}'
+'@media(max-width:560px){.sdc{flex-direction:column;align-items:stretch;gap:12px;left:12px;right:12px;bottom:12px}.sdc div{display:grid;grid-template-columns:1fr 1fr}.sdc button{padding:13px 12px}}';
document.head.appendChild(s);
var b=document.createElement('aside');b.className='sdc';b.setAttribute('aria-label','Cookies');
b.innerHTML='<p><b>Cookies for visit counts.</b> We use them only to see how many people visit this site. No advertising. <a href="/privacy">Privacy</a></p><div><button type="button" class="n">Decline</button><button type="button" class="y">Accept</button></div>';
function done(g){try{localStorage.setItem(K,g?'granted':'denied')}catch(e){}
if(g&&window.gtag){gtag('consent','update',{'analytics_storage':'granted'});gtag('event','page_view')}b.remove()}
b.querySelector('.y').onclick=function(){done(true)};b.querySelector('.n').onclick=function(){done(false)};
(document.body?document.body.appendChild(b):addEventListener('DOMContentLoaded',function(){document.body.appendChild(b)}));
})();
