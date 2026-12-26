(function(){
'use strict';
const q=new URLSearchParams(location.search),language=q.get('lang')==='es'?'es':'en';
const files={globe:language==='es'?'snow-globe-es.html':'snow-globe-en.html',polaroid:'polaroid.html',gift:'secret-gift.html',lift:'unexpected-guests.html',house:'christmas-house.html'};
const chosen=files[q.get('game')]?q.get('game'):'polaroid';
const titles={globe:'Снежный шар',polaroid:'Новогодний Polaroid',gift:'Секретный подарок',lift:'Неожиданные гости',house:'Дом с окошками'};
const frame=document.getElementById('game'),status=document.getElementById('loading'),dialog=document.getElementById('buy');
document.getElementById('closeBuy').onclick=()=>dialog.close();
document.querySelectorAll('[data-game]').forEach(b=>{b.classList.toggle('active',b.dataset.game===chosen);b.setAttribute('aria-current',b.dataset.game===chosen?'page':'false');b.href='?game='+b.dataset.game+'&lang='+language});
document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('active',b.dataset.lang===language);b.setAttribute('aria-current',b.dataset.lang===language?'page':'false');b.href='?game='+chosen+'&lang='+b.dataset.lang});
document.getElementById('gameTitle').textContent=titles[chosen];frame.title=titles[chosen]+' · демоверсия';
function common(DEMO_GAME,DEMO_LANG){
window.DEMO_GAME=DEMO_GAME;window.DEMO_LANG=DEMO_LANG;
const key='yulia-pack-demo-v1-'+DEMO_GAME;
window.demoCount=function(){try{return Math.max(0,Math.min(2,Number(localStorage.getItem(key))||0))}catch{return window.__demoCount||0}};
window.demoEnd=function(){parent.postMessage({type:'pack-demo-limit',game:DEMO_GAME},parent.location.origin)};
window.demoNotify=function(){parent.postMessage({type:'pack-demo-count',game:DEMO_GAME,count:demoCount()},parent.location.origin)};
window.demoTake=function(){if(demoCount()>=2){demoEnd();return false}window.__demoCount=demoCount()+1;try{localStorage.setItem(key,String(window.__demoCount))}catch{}demoNotify();return true};
const style=document.createElement('style');style.textContent='footer{display:none!important}.demo-tag{background:#762d40;color:#fff8ee;padding:10px 18px;font:15px system-ui;text-align:center}';document.head.append(style);
const tag=document.createElement('div');tag.className='demo-tag';tag.textContent=DEMO_LANG==='es'?'Versión de prueba · 2 ejemplos disponibles':'Demo version · 2 examples available';document.body.prepend(tag);demoNotify();
}
const hooks={
polaroid:function(){
state.lang=DEMO_LANG;
takePhoto=function(){if(['printing','developing'].includes(stage))return;if(!demoTake())return;state.current=demoCount()-1;if(!state.seen.includes(state.current))state.seen.push(state.current);state.step=0;stage='printing';started=Date.now();save();render();timer=setInterval(()=>{const elapsed=Date.now()-started;if(elapsed>=1100&&stage==='printing'){stage='developing';render()}const frame=$('photo-window');if(frame)frame.style.setProperty('--p',String(progress()));if(elapsed>=5600){resetAnimation();stage='ready';render()}},60)};
openPhoto=(function(fn){return function(i){if(i>1){demoEnd();return}fn(i)}})(openPhoto);
newRound=demoEnd;
album=(function(fn){return function(root){fn(root);root.querySelectorAll('.album-card').forEach((b,i)=>{if(i>1){b.disabled=false;b.onclick=demoEnd;const p=b.querySelector('.album-placeholder');if(p)p.textContent='🔒'}})}})(album);
render();
},
lift:function(){lang=DEMO_LANG;const original=visit;visit=function(){if(busy())return;if(!demoTake())return;original(demoCount()===1?0:8)};resetPrompt=demoEnd;render()},
gift:function(){
lang=DEMO_LANG;
prepare=function(){if(demoCount()>=2){demoEnd();return}const p=$('picker-content');p.replaceChildren(el('h2','',t('Primero, deja de compartir','First, stop sharing your screen')),el('p','',t('En esta demo puedes probar dos regalos.','You can try two gifts in this demo.')),btn(t('Ya he dejado de compartir','I’ve stopped sharing'),()=>{const id=demoCount()===0?0:4;p.replaceChildren(el('h2','',label(id)));const preview=el('div','secret-preview');preview.append(obj(id));p.append(preview,el('p','',gifts[id][lang==='es'?2:3]),btn(t('Esconder en la caja','Hide in the box'),()=>{if(!demoTake())return;current=id;opened=false;celebrate=false;peek=false;questions=0;$('picker').close();render()},'primary'))},'primary'));$('close-picker').textContent=t('Cancelar','Cancel');$('picker').showModal()};choose=prepare;render();
},
house:function(){
lang=DEMO_LANG;const original=openRoom;
openRoom=function(i,fromPractice=false){if(i!==0&&i!==6){demoEnd();return}if(!demoTake())return;original(i,fromPractice)};
renderHouse=(function(fn){return function(){fn();$('windows').querySelectorAll('[data-room]').forEach(b=>{const i=+b.dataset.room;if(i!==0&&i!==6){b.setAttribute('aria-label',(DEMO_LANG==='es'?'Versión completa':'Full version')+' · '+(i+1));b.querySelector('.number').textContent='🔒'}})}})(renderHouse);
renderPractice=demoEnd;$('practiceBtn').onclick=demoEnd;$('roomPractice').onclick=demoEnd;$('nextRoom').onclick=()=>openRoom(room===0?6:0);render();
},
globe:function(){
const original=draw;draw=function(){if(state.stage==='snow')return;if(!demoTake())return;state.queue=[demoCount()===1?2:9];original()};
next=function(){if(demoCount()>=2){demoEnd();return}state.current=null;state.stage='idle';state.queue=[9];save();render()};homework=function(){mode='game';game();demoEnd()};
state.queue=[2,9];render();
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&/Empezar de nuevo|Start again|Start over|Restart/.test(b.textContent)){e.preventDefault();e.stopImmediatePropagation();demoEnd()}},true);
}
};
window.addEventListener('message',e=>{if(e.source!==frame.contentWindow||e.origin!==location.origin||e.data?.game!==chosen)return;if(e.data.type==='pack-demo-limit')dialog.showModal();if(e.data.type==='pack-demo-count'){document.getElementById('counter').textContent='Открыто '+e.data.count+' из 2 примеров';document.getElementById('finish').hidden=e.data.count<2}});
async function loadGame(){status.hidden=false;status.textContent='Загружаем игру…';try{const r=await fetch(files[chosen]);if(!r.ok)throw Error('HTTP '+r.status);let html=await r.text();html=html.replace(/<script[^>]*id="pack-embed-tools-loader"[^>]*><\/script>/g,'');html=html.replace(/snowglobe-(es|en)-v1/g,'demo-snowglobe-$1-v1').replaceAll('one-more-photo-v1','demo-one-more-photo-v1').replaceAll('unexpected-guests-v2','demo-unexpected-guests-v2').replaceAll('secret-gift-lang','demo-secret-gift-lang').replaceAll('house-language','demo-house-language').replaceAll('house-visited','demo-house-visited').replaceAll('house-story-','demo-house-story-');
const code='('+common.toString()+')('+JSON.stringify(chosen)+','+JSON.stringify(language)+');('+hooks[chosen].toString()+')();';
const injection='<script>'+code+'<\/script>';if(!/<\/html>\s*$/i.test(html))throw Error('Unexpected game document');html=html.replace(/<\/html>\s*$/i,injection+'</html>');frame.onload=()=>{status.hidden=true};frame.srcdoc=html;
}catch(error){status.textContent='Не удалось загрузить игру. Проверь интернет и попробуй ещё раз.';const retry=document.createElement('button');retry.textContent='Повторить';retry.onclick=loadGame;status.append(document.createElement('br'),retry)}}
loadGame();
})();