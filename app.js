const APP_BUILD=5;
const search=document.getElementById('search');
const cards=[...document.querySelectorAll('.card')];
const sections=[...document.querySelectorAll('[data-section]')];
const empty=document.getElementById('empty');
function norm(s){return s.toLowerCase().replace(/[ً-ٰٟـ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,' ').trim()}
const clearSearch=document.getElementById('clearSearch');
function applySearch(){
  const q=norm(search.value);let visible=0;
  if(clearSearch)clearSearch.hidden=!search.value;
  cards.forEach(c=>{const show=!q||norm(c.dataset.name).includes(q);c.hidden=!show;if(show)visible++});
  sections.forEach(s=>{s.hidden=![...s.querySelectorAll('.card')].some(c=>!c.hidden)});
  empty.hidden=visible!==0;
}
search.addEventListener('input',applySearch);
if(clearSearch)clearSearch.addEventListener('click',()=>{search.value='';applySearch();search.focus()});
const toast=document.getElementById('toast');let toastTimer;
function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)}
document.querySelectorAll('[data-copy]').forEach(btn=>{
  btn.addEventListener('click',async()=>{
    const url=btn.dataset.copy;
    try{await navigator.clipboard.writeText(url);showToast('تم نسخ الرابط ✓')}
    catch(e){
      const ta=document.createElement('textarea');ta.value=url;document.body.appendChild(ta);ta.select();
      try{document.execCommand('copy');showToast('تم نسخ الرابط ✓')}catch(_){showToast(url)}
      ta.remove();
    }
  });
});
let deferredInstall=null;
const installBtn=document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;installBtn.hidden=false});
installBtn.addEventListener('click',async()=>{
  if(!deferredInstall)return;
  deferredInstall.prompt();
  await deferredInstall.userChoice;
  deferredInstall=null;installBtn.hidden=true;
});
window.addEventListener('appinstalled',()=>{installBtn.hidden=true;showToast('تم تثبيت التطبيق ✓')});
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js?v='+APP_BUILD).catch(()=>{})});
}
