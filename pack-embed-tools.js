(function () {
  'use strict';
  if (document.getElementById('pack-embed-tools')) return;
  function mount() {
    if (document.getElementById('pack-embed-tools')) return;
    var host = document.createElement('div');
    host.id = 'pack-embed-tools';
    host.style.cssText = 'display:block;position:relative;clear:both;width:100%;padding:20px 12px 28px;box-sizing:border-box;text-align:center;';
    var shadow = host.attachShadow({mode:'open'});
    shadow.innerHTML = '<style>' +
      ':host{font:16px/1.5 system-ui,-apple-system,sans-serif;letter-spacing:normal;color:#263f4b}' +
      '*{box-sizing:border-box}button,textarea{font:inherit}button{cursor:pointer;transition:background .15s}' +
      '.launch{max-width:100%;padding:12px 20px;border:1px solid #c6b496;border-radius:16px;background:#fff8ed;color:#263f4b;box-shadow:0 3px 12px #0000000d;line-height:1.45}' +
      '.launch:hover{background:#f1e4cf}button:focus-visible,textarea:focus-visible{outline:3px solid #b18136;outline-offset:3px}' +
      'dialog{position:fixed;inset:0;margin:auto;width:min(640px,calc(100vw - 28px));max-height:calc(100dvh - 36px);overflow:auto;border:1px solid #d6c8b2;border-radius:22px;padding:28px;background:#fffaf1;color:#263f4b;text-align:left;box-shadow:0 25px 100px #0005}' +
      'dialog::backdrop{background:#102631b8}h2{margin:0 32px 14px 0;font:600 25px/1.25 system-ui,-apple-system,sans-serif;letter-spacing:normal}p{margin:12px 0 16px}' +
      '.close{position:absolute;right:14px;top:12px;width:36px;height:36px;border:0;border-radius:10px;background:transparent;color:#263f4b;font-size:26px;line-height:1}.close:hover{background:#eee4d4}' +
      'label{display:block;font-weight:600;margin:16px 0 7px}textarea{display:block;width:100%;height:168px;resize:vertical;border:1px solid #bfb19b;border-radius:12px;background:#fff;color:#253d48;padding:14px;font:14px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;text-align:left}' +
      '.copy{padding:12px 20px;border:1px solid #993d55;border-radius:14px;background:#993d55;color:#fff;min-height:46px}.copy:hover{background:#822d44}.status{min-height:24px;font-size:15px;margin:12px 0 0}.small{font-size:14px;color:#5d6b70}.actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:17px}' +
      '@media(max-width:450px){dialog{padding:23px 18px}h2{font-size:22px}.launch{font-size:15px}}@media(prefers-reduced-motion:reduce){*{transition:none}}' +
      '</style><button class="launch" type="button">Скопировать iframe для Holst / Miro</button>' +
      '<dialog aria-labelledby="embed-title"><button class="close" type="button" aria-label="Закрыть">×</button>' +
      '<h2 id="embed-title">Перенести игру на Holst / Miro</h2>' +
      '<p>Скопируй <strong>весь этот код</strong> и вставь на доску: <strong>Ctrl + V</strong>. На Mac — <strong>⌘ + V</strong>.</p>' +
      '<label for="embed-code">Код iframe</label><textarea id="embed-code" readonly spellcheck="false" wrap="soft"></textarea>' +
      '<div class="actions"><button class="copy" type="button">Скопировать весь код</button></div>' +
      '<p class="status" role="status" aria-live="polite"></p>' +
      '<p class="small">Если обычная вставка не сработала, открой на доске инструмент вставки iframe и вставь код туда.</p>' +
      '</dialog>';
    document.body.appendChild(host);
    var launch = shadow.querySelector('.launch');
    var dialog = shadow.querySelector('dialog');
    var field = shadow.querySelector('textarea');
    var status = shadow.querySelector('.status');
    var copy = shadow.querySelector('.copy');
    var close = shadow.querySelector('.close');
    var url = new URL(window.location.href);
    url.hash = '';
    url.search = '';
    var source = url.href.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
    field.value = '<iframe\n  src="' + source + '"\n  width="1100"\n  height="850"\n  style="border:0; border-radius:16px;"\n  allow="autoplay; fullscreen"\n  allowfullscreen\n  title="Новогодняя интерактивная игра">\n</iframe>';
    launch.addEventListener('click',function(){
      status.textContent='';copy.textContent='Скопировать весь код';dialog.showModal();
    });
    close.addEventListener('click',function(){dialog.close()});
    dialog.addEventListener('close',function(){launch.focus()});
    dialog.addEventListener('click',function(event){if(event.target!==dialog)return;var r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()});
    field.addEventListener('click',function(){field.select()});
    copy.addEventListener('click',async function(){
      var copied=false;
      try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(field.value);copied=true}}catch(error){}
      if(!copied){field.focus();field.select();field.setSelectionRange(0,field.value.length);try{copied=document.execCommand('copy')}catch(error){}}
      if(copied){copy.textContent='Код скопирован ✓';status.textContent='Теперь открой доску Holst / Miro и нажми Ctrl + V (на Mac — ⌘ + V).'}
      else{status.textContent='Код выделен. Нажми Ctrl + C (на Mac — ⌘ + C), затем вставь на доску: Ctrl + V.';}
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();

(function(){
'use strict';
function mountQuestLanguages(){
var name=location.pathname.split('/').pop();
if(name!==''&&name!=='index.html'&&name!=='english.html')return;
if(document.getElementById('quest-language-switch'))return;
var en=name==='english.html';
var host=document.createElement('div');host.id='quest-language-switch';host.style.cssText='display:block;position:relative;width:100%;clear:both;z-index:10;';
var root=host.attachShadow({mode:'open'});
var esUrl=new URL('index.html?v=22',location.href).href;
var enUrl=new URL('english.html?v=22',location.href).href;
root.innerHTML='<style>:host{font:16px/1.5 system-ui,sans-serif;color:#263f4b}*{box-sizing:border-box}.bar{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:14px 18px;background:#fff7e9;border-bottom:1px solid #d6c3a3}.label{font-weight:600}a{display:inline-block;text-decoration:none;padding:9px 18px;border:1px solid #a34a62;border-radius:12px;color:#8b2f49;background:#fffdfa;font-weight:600}a[aria-current]{background:#8b2f49;color:#fff}a:hover{background:#eee0cb;color:#57273a}a:focus-visible{outline:3px solid #bc892e;outline-offset:3px}@media(max-width:500px){.bar{gap:8px;padding:12px}.label{width:100%;text-align:center}a{padding:9px 16px}}</style><nav class="bar" aria-label="Язык урока / Lesson language"><span class="label">Язык урока / Lesson language</span><a href="'+esUrl+'" lang="es" '+(!en?'aria-current="page"':'')+'>Español</a><a href="'+enUrl+'" lang="en" '+(en?'aria-current="page"':'')+'>English</a></nav>';
document.body.insertBefore(host,document.body.firstChild);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountQuestLanguages,{once:true});else mountQuestLanguages();
})();
