'use strict';
const $=id=>document.getElementById(id);
const key='entre-kilometros-v1';
function load(){try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}}
let saved=load();function save(){try{localStorage.setItem(key,JSON.stringify(saved))}catch{}}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let unlocked=false, openingTimer;
let musicPreference=null;
function showScreen(name, move=true){
 if(!unlocked||!document.getElementById('screen-'+name))return;
 document.querySelectorAll('[data-pane]').forEach(p=>{p.hidden=p.dataset.pane!==name;});
 document.querySelectorAll('[data-screen]').forEach(b=>{if(b.dataset.screen===name)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 if(move){const heading=$('screen-'+name).querySelector('h2');heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});$('experience').scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});}
}
document.querySelectorAll('[data-screen],[data-go]').forEach(b=>b.addEventListener('click',()=>showScreen(b.dataset.screen||b.dataset.go)));
$('seal').addEventListener('click',()=>$('password').focus());
$('unlock').addEventListener('submit',e=>{e.preventDefault();if(unlocked)return;const value=$('password').value.trim().replace(/\s*km\s*$/i,'').replace(/[.,\s]/g,'');if(value!=='2450'){$('feedback').textContent='Casi… mira los kilómetros entre las dos fotos. ♡';$('feedback').classList.add('error');$('password').setAttribute('aria-invalid','true');return;}unlocked=true;if(musicPreference!==false&&music.paused)startMusic();$('password').removeAttribute('aria-invalid');$('journey').classList.add('together');$('feedback').classList.remove('error');$('feedback').textContent='¡Lo encontraste! ♡';$('password').disabled=true;$('unlock').querySelector('button').disabled=true;openingTimer=setTimeout(()=>{$('unlock').hidden=true;$('seal').tabIndex=-1;$('envelope-area').classList.add('open');$('read').hidden=false;petals(16);$('read').focus({preventScroll:true});},reduced.matches?0:650);});
$('password').addEventListener('input',()=>{$('password').removeAttribute('aria-invalid');$('feedback').classList.remove('error');$('feedback').textContent='Pista: los avioncitos conocen la respuesta.';});
$('read').addEventListener('click',()=>{$('cover').hidden=true;$('experience').hidden=false;showScreen('letter');});
function petals(n){if(reduced.matches)return;for(let i=0;i<n;i++){const p=document.createElement('span');p.className='petal';p.setAttribute('aria-hidden','true');p.textContent=i%3?'✿':'♡';p.style.left=(Math.random()*100)+'vw';p.style.fontSize=(12+Math.random()*13)+'px';p.style.animationDelay=(Math.random()*.7)+'s';p.style.setProperty('--drift',(-70+Math.random()*140)+'px');document.body.append(p);setTimeout(()=>p.remove(),3900);}}
$('hug-button').addEventListener('click',()=>{$('bears').classList.add('hugging');$('hug-message').textContent='¡Abrazo enviado! Ojalá pudiera dártelo en persona. ♡';$('hug-button').textContent='Otro abrazo, por favor ♡';petals(12);});
const plans=[...document.querySelectorAll('[data-plan]')];let selected=Array.isArray(saved.plans)?saved.plans:[];function updatePlans(){let count=plans.filter(p=>p.checked).length;$('plan-progress').textContent=count===plans.length?'¡Todos nuestros planes marcados! ♡':`${count} de ${plans.length} recuerdos marcados.`;saved.plans=plans.filter(p=>p.checked).map(p=>p.dataset.plan);save();}plans.forEach(p=>{p.checked=selected.includes(p.dataset.plan);p.addEventListener('change',updatePlans);});updatePlans();
const notes=[
'Hoy no tienes que resolverlo todo. Un poquito a la vez también cuenta.',
'Si necesitas desahogarte, puedes buscarme. No tienes que encontrar las palabras perfectas.',
'Nunca olvides que mereces un cariño tranquilo, sincero y bonito.',
'Una mala etapa no es toda tu historia.',
'Te mando un abrazo de esos que duran hasta que te sientas un poquito mejor.',
'Está bien descansar sin sentir culpa.',
'Ojalá hoy te pase algo pequeño que te saque una sonrisa.',
'Cuando extrañes lo que fue, también recuerda lo que mereces.',
'Por favor, hoy toma agüita y come algo rico. Atentamente: tu amigo insistente, jajaja.',
'No necesitas demostrarle a nadie lo mucho que vales.',
'Si hoy no puedes con todo, haz solamente lo que puedas.',
'Hay días para avanzar y días para simplemente existir. Los dos están bien.',
'Tengo pendiente hacerte reír en persona. Que no se me olvide, jajaja.',
'No te exijas sanar al ritmo de nadie más.',
'Gracias por ser tú, incluso en los días en que no te sientes en tu mejor versión.',
'Que nunca te falten motivos para elegir tu propia tranquilidad.',
'Puedes poner límites y seguir siendo una persona de buen corazón.',
'De Tabasco hasta Sonora: te mando un poquito de calma.',
'Si hoy todo parece gris, recuerda que también habrá días llenos de color.',
'Me da mucho gusto que nuestras vidas hayan coincidido.',
'Tu amistad es uno de esos detalles bonitos que llegaron sin avisar.',
'No hay prisa. Lo importante es que poco a poco vuelvas a sentirte tú.',
'No todas las conversaciones necesitan respuestas. A veces basta con que alguien te escuche.',
'Espero que pronto podamos platicar sin una pantalla de por medio.',
'Prometo llevar mis mejores chistes malos cuando nos veamos. Estás advertida.',
'No olvides hacer algo bonito por ti hoy, aunque sea algo pequeñito.',
'Hay muchos lugares, comidas y risas que todavía tenemos pendientes.',
'Puedes volver a este frasquito cuando quieras. No tienes que avisarme.',
'La distancia no cambia lo mucho que valoro nuestra amistad.',
'Por ahora, un abrazo virtual. Pronto, uno de verdad. Te quiero mucho, mejor amiga. ♡'];
let seen=Array.isArray(saved.notes)?[...new Set(saved.notes.filter(i=>Number.isInteger(i)&&i>=0&&i<notes.length))]:[];
let current=-1;function noteProgress(){$('jar-progress').textContent=`${seen.length} de 30 mensajes descubiertos.${seen.length===30?' ¡Puedes volver a leerlos!':''}`;}noteProgress();
function drawNote(){let pool=notes.map((_,i)=>i).filter(i=>!seen.includes(i));if(!pool.length)pool=notes.map((_,i)=>i).filter(i=>i!==current);current=pool[Math.floor(Math.random()*pool.length)];if(!seen.includes(current)){seen.push(current);saved.notes=seen;save();} $('note-number').textContent=`MENSAJITO ${String(current+1).padStart(2,'0')} / 30`;$('note-text').textContent=notes[current];$('note').hidden=false;$('jar').classList.remove('shake');void $('jar').offsetWidth;$('jar').classList.add('shake');noteProgress();}
$('jar').addEventListener('click',drawNote);$('next-note').addEventListener('click',drawNote);
$('secret').addEventListener('click',()=>{const show=$('secret-text').hidden;$('secret-text').hidden=!show;$('secret').setAttribute('aria-expanded',String(show));$('secret').textContent=show?'♥':'♡';if(show)petals(10);});
$('restart').addEventListener('click',()=>{clearTimeout(openingTimer);unlocked=false;$('cover').hidden=false;$('experience').hidden=true;$('journey').classList.remove('together');$('envelope-area').classList.remove('open');$('unlock').hidden=false;$('read').hidden=true;$('seal').tabIndex=0;$('password').disabled=false;$('unlock').querySelector('button').disabled=false;$('password').value='';$('feedback').textContent='Pista: los avioncitos conocen la respuesta.';$('feedback').classList.remove('error');$('bears').classList.remove('hugging');$('hug-message').textContent='Un abrazo virtual puede viajar hasta Nogales.';$('hug-button').textContent='Presiona si necesitas un abrazo ♡';$('secret-text').hidden=true;$('secret').setAttribute('aria-expanded','false');$('secret').textContent='♡';window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});});
const music=new Audio('assets/musica.mp3');music.loop=true;music.volume=.48;music.preload='none';const sound=$('sound');function soundState(on){sound.setAttribute('aria-pressed',String(on));sound.setAttribute('aria-label',on?'Pausar música instrumental':'Activar música instrumental');sound.innerHTML=on?'Ⅱ <span>Pausar</span>':'♫ <span>Música</span>';}
async function startMusic(){try{await music.play();soundState(true);}catch{soundState(false);sound.setAttribute('aria-label','No se pudo reproducir la música. Intenta de nuevo.');}}
sound.addEventListener('click',()=>{if(!music.paused){musicPreference=false;music.pause();soundState(false);return;}musicPreference=true;startMusic();});music.addEventListener('pause',()=>soundState(false));
const joined=document.querySelector('.joined');if('IntersectionObserver' in window){new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)entry.target.classList.add('visible');}},{threshold:.25}).observe(joined);}else joined.classList.add('visible');
