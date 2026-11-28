'use strict';
(() => {
 const $=id=>document.getElementById(id),canvas=$('game'),ctx=canvas.getContext('2d'),field=$('field'),stage=$('catch-stage');
 const fruits=['apple','pear','orange','lemon','cherry','berry'],pictures={};
 let width=700,height=420,x=350,target=350,score=0,lives=3,mode='ready',items=[],sparks=[],labels=[],harvest=[],elapsed=0,spawnIn=1.2,last=0,raf=0,muted=true,audio=null,toastTime=0,pulse=0,hurt=0,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const keys=new Set();let inertElements=[],shownScore=-1,shownLevel=-1,shownLives=-1;
 $('catch-calm').checked=calm;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 for(const name of [...fruits,'bad']){const image=new Image();image.onload=()=>{if(mode!=='playing')draw();};image.src='/catch-'+name+'.svg';pictures[name]=image;}
 function sound(kind){if(muted||!audio)return;try{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.type=kind==='bad'?'triangle':'sine';o.frequency.setValueAtTime(kind==='bad'?150:kind==='start'?330:660,t);o.frequency.exponentialRampToValueAtTime(kind==='bad'?65:kind==='start'?660:1100,t+.12);g.gain.setValueAtTime(.035,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.17);}catch{}}
 function enableAudio(){try{const Audio=window.AudioContext||window.webkitAudioContext;if(Audio&&!audio)audio=new Audio();if(audio?.state==='suspended')audio.resume().catch(()=>{});}catch{}}
 function updateSound(){const on=!muted;$('sound-label').textContent=on?'Ton an':'Ton aus';$('sound').setAttribute('aria-pressed',String(on));$('sound').setAttribute('aria-label',on?'Ton ausschalten':'Ton einschalten');$('sound').querySelector('svg').innerHTML='<path d="M11 4 5 8H2v8h3l6 4Z"/><path d="'+(on?'M15 8q4 4 0 8m3-11q7 7 0 14':'M16 8l6 8m0-8-6 8')+'"/>';}
 function hud(){
  if(score!==shownScore){$('score').textContent=String(score);shownScore=score;}const level=1+Math.floor(elapsed/25);if(level!==shownLevel){$('level').textContent=String(level).padStart(2,'0');shownLevel=level;}
  if(lives===shownLives)return;shownLives=lives;
  $('lives').innerHTML=Array.from({length:3},(_,i)=>`<svg class="catch-heart${i<lives?'':' empty'}" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21 3.4 12.8C-3 6.5 5.4-2 12 4.6 18.6-2 27 6.5 20.6 12.8Z"/></svg>`).join('');
  $('lives').setAttribute('aria-label',`${lives} Leben`);
 }
 function show(title,description,button,kind){
  $('overlay').hidden=false;$('title').innerHTML=title;$('description').textContent=description;$('start').innerHTML=button+' <span aria-hidden="true">✳</span>';
  $('eyebrow').textContent=kind==='paused'?'DER KORB KANN WARTEN.':kind==='over'?'DAS WAR EIN FRUCHTIGES VERGNÜGEN.':'EINE RUNDE SONNENSCHEIN';
  document.querySelector('.catch-intro-fruits').hidden=kind==='paused';$('hint').textContent=kind==='paused'?'Weiter geht’s erst nach Deinem Klick.':'Mit einem Finger · Maus · Pfeiltasten';
 }
 function stop(){cancelAnimationFrame(raf);raf=0;last=0;keys.clear();}
 function start(){
  if(document.querySelector('dialog[open]')||!$('share-panel').hidden)return;
  if(!muted)enableAudio();
  if(mode!=='paused'){score=0;lives=3;elapsed=0;spawnIn=1.2;items=[];sparks=[];labels=[];harvest=[];x=width/2;target=x;}
  mode='playing';pulse=0;hurt=0;toastTime=0;keys.clear();$('toast').textContent='';$('overlay').hidden=true;$('pause').disabled=false;hud();sound('start');canvas.focus({preventScroll:true});stop();raf=requestAnimationFrame(frame);
 }
 function pause(focus=false){if(mode!=='playing')return;mode='paused';stop();$('toast').textContent='';show('Kleine<br><em>Obstpause.</em>','Dein Korb wartet. Einmal tief durchatmen.','Weiterernten','paused');draw();if(focus)$('start').focus({preventScroll:true});}
 function lose(message){
  lives--;hurt=.32;sound('bad');toastTime=1.3;$('toast').textContent=message;hud();$('announcement').textContent=`${message} Noch ${lives} Leben.`;
  if(lives<=0){mode='over';stop();$('pause').disabled=true;$('toast').textContent='';show('Du hast den<br><em>Salat!</em>',`${score} Punkte eingefangen. Noch eine Portion?`,'Noch eine Runde','over');$('announcement').textContent=`Spiel vorbei. ${score} Punkte.`;$('start').focus({preventScroll:true});}
 }
 function step(dt){
  elapsed+=dt;pulse=Math.max(0,pulse-dt);hurt=Math.max(0,hurt-dt);toastTime-=dt;if(toastTime<=0)$('toast').textContent='';
  if(keys.has('left'))target-=480*dt;if(keys.has('right'))target+=480*dt;target=clamp(target,42,width-42);x+=(target-x)*Math.min(1,dt*20);spawnIn-=dt;
  if(spawnIn<=0){const bad=elapsed>45&&Math.random()<.12;items.push({x:26+Math.random()*(width-52),y:-28,speed:65+Math.min(elapsed*.65,180),name:bad?'bad':fruits[Math.floor(Math.random()*fruits.length)],bad,spin:Math.random()*2-1});spawnIn=Math.max(.65,1.65-elapsed*.004);}
  for(let i=items.length-1;i>=0;i--){const p=items[i],old=p.y;p.y+=p.speed*dt;const rim=height-62;
   if(old<rim&&p.y>=rim&&Math.abs(p.x-x)<49){items.splice(i,1);if(p.bad)lose('Uff! Das war faul.');else{score+=10;pulse=.32;harvest.push(p.name);harvest=harvest.slice(-3);sound('catch');labels.push({x:p.x,y:rim-25,life:.85});if(!calm)for(let j=0;j<9;j++)sparks.push({x:p.x,y:rim,vx:(Math.random()-.5)*150,vy:-60-Math.random()*130,life:.65,angle:Math.random()*6.28,color:['#f6cc76','#79a970','#ee9fa6'][j%3]});if(score%50===0){toastTime=1.2;$('toast').textContent='Frisch gefangen. Gut gemacht!';$('announcement').textContent=`${score} Punkte eingefangen.`;}}
   }else if(p.y>height+25){items.splice(i,1);if(!p.bad)lose('Knapp daneben!');}
   if(mode!=='playing')break;
  }
  sparks=sparks.filter(p=>p.life>0);for(const p of sparks){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=320*dt;p.angle+=dt*3;}
  labels=labels.filter(p=>p.life>0);for(const p of labels){p.life-=dt;p.y-=30*dt;}
  hud();
 }
 function ellipse(cx,cy,rx,ry,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);ctx.fill();}
 function imageFruit(name,cx,cy,size,rotation=0){const image=pictures[name];ctx.save();ctx.translate(cx,cy);ctx.rotate(rotation);if(image?.complete&&image.naturalWidth)ctx.drawImage(image,-size/2,-size/2,size,size);else ellipse(0,0,size*.32,size*.35,name==='bad'?'#635268':'#e6ac74');ctx.restore();}
 function drawBasket(){
  const y=height-61,bounce=calm?0:Math.sin(pulse/.32*Math.PI)*3;
  ellipse(x,y+44,49,7,'#3d65432c');ctx.save();ctx.translate(x,y-bounce);if(!calm)ctx.rotate(clamp((target-x)*.0012,-.055,.055));
  ctx.strokeStyle='#ad7946';ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(0,3,30,30,0,Math.PI,Math.PI*2);ctx.stroke();ctx.strokeStyle='#efd29b';ctx.lineWidth=2;ctx.stroke();
  harvest.forEach((name,i)=>imageFruit(name,-21+i*21,4-(i%2)*8,32,(i-1)*.18));
  const gradient=ctx.createLinearGradient(-40,0,30,42);gradient.addColorStop(0,'#e9bd80');gradient.addColorStop(.45,'#d99f60');gradient.addColorStop(1,'#b77d46');
  ctx.fillStyle=gradient;ctx.beginPath();ctx.moveTo(-43,0);ctx.quadraticCurveTo(0,8,43,0);ctx.lineTo(34,36);ctx.quadraticCurveTo(0,49,-34,36);ctx.closePath();ctx.fill();
  ctx.save();ctx.clip();ctx.strokeStyle='#9b663d6b';ctx.lineWidth=2;for(let i=-36;i<=36;i+=12){ctx.beginPath();ctx.moveTo(i,6);ctx.lineTo(i*.8,44);ctx.stroke();}for(let i=11;i<42;i+=9){ctx.beginPath();ctx.moveTo(-45,i);ctx.quadraticCurveTo(0,i+8,45,i);ctx.stroke();}ctx.strokeStyle='#f7d9a788';ctx.lineWidth=1;for(let i=8;i<42;i+=9){ctx.beginPath();ctx.moveTo(-43,i);ctx.quadraticCurveTo(0,i+8,43,i);ctx.stroke();}ctx.restore();
  ctx.lineCap='round';ctx.strokeStyle='#f2cd91';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-43,1);ctx.quadraticCurveTo(0,10,43,1);ctx.stroke();ctx.strokeStyle='#ffe8bb';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-41,-1);ctx.quadraticCurveTo(0,7,41,-1);ctx.stroke();
  ellipse(-12,22,2.5,3.2,'#684636');ellipse(12,22,2.5,3.2,'#684636');ellipse(-20,29,4,2,'#e2997d99');ellipse(20,29,4,2,'#e2997d99');ctx.strokeStyle='#684636';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-5,29);ctx.quadraticCurveTo(0,35,6,29);ctx.stroke();ctx.restore();
 }
 function draw(){
  if(!width||!height)return;ctx.clearRect(0,0,width,height);
  for(const p of items){ellipse(p.x,p.y+18,14,3,p.bad?'#51425713':'#74835c18');imageFruit(p.name,p.x,p.y,48,calm?0:Math.sin(p.y/70)*p.spin*.2);}
  drawBasket();
  if(!calm)for(const p of sparks){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);ctx.globalAlpha=Math.max(0,p.life/.65);ellipse(0,0,3,5,p.color);ctx.restore();}
  for(const p of labels){ctx.save();ctx.globalAlpha=Math.max(0,p.life/.85);ctx.fillStyle='#7c4a59';ctx.font='800 18px system-ui';ctx.textAlign='center';ctx.fillText('+10',p.x,p.y);ctx.restore();}
  if(hurt>0&&!calm){ctx.strokeStyle=`rgba(173,72,96,${hurt*.9})`;ctx.lineWidth=8;ctx.strokeRect(4,4,width-8,height-8);}
 }
 function resize(){
  const r=field.getBoundingClientRect(),oldWidth=width,oldHeight=height;
  if(mode==='playing'&&(Math.abs(r.width-width)>2||Math.abs(r.height-height)>2))pause();
  width=r.width;height=r.height;const d=Math.min(devicePixelRatio||1,1.8);canvas.width=Math.round(width*d);canvas.height=Math.round(height*d);ctx.setTransform(d,0,0,d,0,0);
  x=clamp(x/oldWidth*width,42,width-42);target=x;for(const p of items){p.x=p.x/oldWidth*width;p.y=p.y/oldHeight*height;}draw();
 }
 function frame(t){raf=0;const dt=last?Math.min((t-last)/1000,.04):0;last=t;if(mode==='playing')step(dt);draw();if(mode==='playing')raf=requestAnimationFrame(frame);}
 function reset(){stop();mode='ready';score=0;lives=3;items=[];sparks=[];labels=[];harvest=[];elapsed=0;pulse=0;hurt=0;muted=true;calm=matchMedia('(prefers-reduced-motion: reduce)').matches;$('catch-calm').checked=calm;updateSound();$('toast').textContent='';$('announcement').textContent='';$('pause').disabled=true;show('Alles im<br><em>Obst?</em>','Fang die guten Früchte.\nLass das Faule fallen.','Los geht’s','ready');hud();draw();}
 canvas.addEventListener('pointermove',e=>{if(mode==='playing')target=e.clientX-canvas.getBoundingClientRect().left;});
 canvas.addEventListener('pointerdown',e=>{if(mode==='playing'){canvas.focus({preventScroll:true});target=e.clientX-canvas.getBoundingClientRect().left;canvas.setPointerCapture(e.pointerId);}});
 for(const [id,direction] of [['catch-left','left'],['catch-right','right']]){const b=$(id);b.addEventListener('pointerdown',e=>{if(mode==='playing'){b.setPointerCapture(e.pointerId);keys.add(direction);}});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>keys.delete(direction));b.addEventListener('click',e=>{if(e.detail===0&&mode==='playing')target=clamp(target+(direction==='left'?-100:100),42,width-42);});}
 const direction=key=>['ArrowLeft','a','A'].includes(key)?'left':['ArrowRight','d','D'].includes(key)?'right':null;
 window.addEventListener('keydown',e=>{if($('catch-help').open)return;if(e.key==='Escape'&&stage.classList.contains('is-expanded')){e.preventDefault();expand(false);return;}if((e.key==='Escape'||e.key.toLowerCase()==='p')&&mode==='playing'){e.preventDefault();pause(true);return;}const d=direction(e.key);if(d&&mode==='playing'&&stage.contains(document.activeElement)){e.preventDefault();keys.add(d);}});
 window.addEventListener('keyup',e=>{const d=direction(e.key);if(d)keys.delete(d);});window.addEventListener('blur',()=>pause());document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});document.addEventListener('obst:share-open',()=>pause());
 $('start').addEventListener('click',start);$('pause').addEventListener('click',()=>pause(true));$('sound').addEventListener('click',()=>{muted=!muted;updateSound();if(!muted){enableAudio();sound('start');}});
 $('catch-calm').addEventListener('change',e=>{calm=e.target.checked;if(calm)sparks=[];draw();});
 $('catch-help-open').addEventListener('click',()=>{pause();$('catch-help').showModal();});for(const id of ['catch-help-close','catch-help-done'])$(id).addEventListener('click',()=>$('catch-help').close());
 function expand(on=!stage.classList.contains('is-expanded')){
  pause();stage.classList.toggle('is-expanded',on);document.body.classList.toggle('catch-expanded',on);$('expand-game').setAttribute('aria-label',on?'Großansicht schließen':'Großansicht öffnen');
  if(on){inertElements=[...document.querySelectorAll('.site-header,.game-breadcrumb,.catch-heading,.catch-sidebar,.catch-under,.party-footer,.skip-link')].map(e=>[e,e.inert]);inertElements.forEach(([e])=>e.inert=true);}
  else{inertElements.forEach(([e,before])=>e.inert=before);inertElements=[];}$('expand-game').focus({preventScroll:true});resize();
 }
 $('expand-game').addEventListener('click',()=>expand());
 window.addEventListener('pagehide',()=>{if(stage.classList.contains('is-expanded'))expand(false);$('catch-help').close();reset();audio?.close().catch(()=>{});audio=null;});window.addEventListener('pageshow',e=>{if(e.persisted)resize();});
 new ResizeObserver(resize).observe(field);hud();updateSound();resize();
})();
