
/* Envio de formulários compatível com visualizações protegidas (iframes com sandbox),
   onde o navegador bloqueia o envio nativo. Disparamos o evento 'submit' manualmente. */
(function(){
  function send(form, ev){
    if(!form) return;
    ev.preventDefault();
    if(typeof form.reportValidity==='function' && !form.reportValidity()) return;
    form.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));
  }
  document.addEventListener('click',function(e){
    var btn=e.target.closest && e.target.closest('button');
    if(!btn || btn.disabled || !btn.form) return;
    var t=(btn.getAttribute('type')||'submit').toLowerCase();
    if(t!=='submit') return;
    send(btn.form,e);
  },true);
  document.addEventListener('keydown',function(e){
    if(e.key!=='Enter' || e.isComposing || e.shiftKey) return;
    var el=e.target;
    if(!el || el.tagName!=='INPUT' || !el.form) return;
    var ty=(el.type||'text').toLowerCase();
    if(['checkbox','radio','file','button','submit','reset'].indexOf(ty)>-1) return;
    send(el.form,e);
  },true);
})();
