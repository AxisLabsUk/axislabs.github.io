(function(){var r=document.documentElement,b=document.getElementById('theme');
var sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
var moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
function paint(){var d=r.getAttribute('data-theme')==='dark';b.innerHTML=(d?sun+'<span>Light</span>':moon+'<span>Dark</span>');b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
b.hidden=false;b.addEventListener('click',function(){var n=r.getAttribute('data-theme')==='dark'?'light':'dark';r.setAttribute('data-theme',n);try{localStorage.setItem('axis-theme',n)}catch(e){}paint()});paint()})();

/* Homepage preview: drag through the next 90 days. Each worker is "first day it needs attention,first day it can't work" (-1 = never),
   worked out by running a made-up agency through the real compliance engine. */
(function(){var box=document.getElementById('live');if(!box)return;
var W=box.dataset.days.split(';').map(function(p){return p.split(',').map(Number)}),dots=box.querySelectorAll('.dots i'),
nums=box.querySelectorAll('.count b'),input=box.querySelector('input'),msg=box.querySelector('.money'),rows=box.querySelectorAll('.rows li'),RATE=70;
function plural(n){return n+' day'+(n===1?'':'s')}
function draw(d){var c={s:0,w:0,c:0};
W.forEach(function(p,i){var k=p[1]>=0&&d>=p[1]?'s':p[0]>=0&&d>=p[0]?'w':'c';c[k]++;if(dots[i].className!==k)dots[i].className=k});
nums[0].textContent=c.s;nums[1].textContent=c.w;nums[2].textContent=c.c;
var t=new Date();t.setDate(t.getDate()+d);var when=t.toLocaleDateString('en-GB',{day:'numeric',month:'long'});
var a=d?'By '+when+', '+c.s+" workers can't work.":'Today, '+c.s+" workers can't work.";
var b='Up to \u00a3'+(c.s*RATE).toLocaleString('en-GB')+" a day in placements you can't fill.";
msg.firstElementChild.textContent=a;msg.lastElementChild.textContent=b;
rows.forEach(function(r){var left=+r.dataset.end-d,doc=r.dataset.doc,warn=+(r.dataset.warn||999),tag=r.querySelector('.tag'),s=r.querySelector('small'),k,x,l;
if(left<0){k='s';l="Can't work";x=doc+' expired '+plural(-left)+' ago'}
else if(left<=warn){k='w';l='Expiring';x=doc+' runs out '+(left?'in '+plural(left):'today')}
else{k='c';l='Clear';x='Every check complete and in date'}
tag.className='tag '+k;tag.textContent=l;s.textContent=x});
input.style.setProperty('--at',d/90*100+'%');input.setAttribute('aria-valuetext',(d?'In '+plural(d)+'. ':'')+a+' '+b)}
box.querySelector('.slide').hidden=false;input.value=0;draw(0);
var run=0;function stop(){run=0}
input.addEventListener('input',function(){stop();draw(+input.value)});
['pointerdown','keydown','focus'].forEach(function(e){input.addEventListener(e,stop)});
/* shows itself once when first seen, unless the visitor asked for less motion or came from another page here */
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches||document.referrer.indexOf(location.origin+'/')===0)return;
var seen=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;seen.disconnect();
if(document.activeElement===input||+input.value)return;run=1;var t0=null;
requestAnimationFrame(function step(t){if(!run)return;if(t0===null)t0=t;var p=(t-t0-900)/3600;
var d=p<=0?0:p>=1?0:Math.round(90*Math.pow(Math.sin(Math.PI*p),1));input.value=d;draw(d);if(p<1)requestAnimationFrame(step);else run=0})},{threshold:.6});
seen.observe(box.querySelector('.slide'))})();

/* "Copy address" buttons */
document.querySelectorAll('.copy').forEach(function(b){if(!navigator.clipboard)return;b.hidden=false;b.addEventListener('click',function(){
navigator.clipboard.writeText(b.dataset.copy).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy address'},2000)},function(){b.hidden=true})})});
