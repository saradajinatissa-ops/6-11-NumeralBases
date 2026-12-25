var $=function(i){return document.getElementById(i)};
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function bin(n){return n.toString(2)}
function snd(k){if(window.SFX)SFX.play(k)}
function pop(e){e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
function stars(){var s=document.querySelector('.sheet');for(var i=0;i<22;i++){var e=document.createElement('span');e.className='star';e.textContent=['⭐','🌟','🎈','✨','🎉'][i%5];e.style.left='190px';e.style.top='270px';e.style.setProperty('--x',rnd(-200,200)+'px');e.style.setProperty('--y',rnd(-260,220)+'px');s.appendChild(e);setTimeout(e.remove.bind(e),1400)}}
var nOk=0,nNo=0;
function judge(ok,say){
  if(ok){nOk++;stars();snd('good')}else{nNo++;snd('bad')}
  if($('nok')){$('nok').textContent=nOk;$('nno').textContent=nNo}
  if($('msg')){$('msg').textContent=say||(ok?['ඉතා හොඳයි! 👏','නිවැරදියි! 🌟','දක්ෂයා! 🎉'][rnd(0,2)]:'නැවත උත්සාහ කරමු 💪');$('msg').style.color=ok?'#08744f':'#c01f2a';pop($('msg'))}
}
var SCORE='<div class="score"><span style="color:#c01f2a">වැරදි පිළිතුරු <b id="nno">0</b></span><span style="color:#08744f">නිවැරදි පිළිතුරු <b id="nok">0</b></span></div>';
/* කොටු + යතුරු පුවරුව (ෆෝන් යතුරු පුවරුව මතු නොවේ) */
var cur=null;
function pick(b){if(cur)cur.classList.remove('cur');cur=b;if(b){b.classList.add('cur')}}
function box(el,max,next){el.classList.add('box');el.dataset.max=max;el._next=next||null;el.onclick=function(){if(!el.dataset.lock)pick(el)};return el}
function pad(el,keys,cls){
  el.className='pad '+(cls||'');
  keys.concat('⌫').forEach(function(k){var b=document.createElement('button');b.textContent=k;b.onclick=function(){
    snd('tap');if(!cur||cur.dataset.lock)return;cur.classList.remove('right','wrong');
    if(k==='⌫'){cur.textContent=cur.textContent.slice(0,-1);return}
    var m=+cur.dataset.max;cur.textContent=m===1?k:(cur.textContent+k).slice(0,m);
    if(cur.oninput2)cur.oninput2();
    if(cur.textContent.length>=m&&cur._next)pick(cur._next())};el.appendChild(b)});
}
var BITS=[64,32,16,8,4,2,1];
