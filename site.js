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
var a=d?'By '+when+', '+c.s+" workers can't be placed.":'Today, '+c.s+" workers can't be placed.";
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

/* Homepage demo of approving a message. The wording is what our tool writes. Nothing is sent or stored. */
(function(){var desk=document.getElementById('desk');if(!desk)return;
var letter=document.getElementById('letter'),subj=letter.querySelector('.subj'),words=letter.querySelector('.words'),sign=letter.querySelector('.sign'),left=document.getElementById('d-left'),log=document.getElementById('log'),btns=[].slice.call(desk.querySelectorAll('.who button')),sent={},on='1042';
var due=new Date();due.setDate(due.getDate()+21);due=due.toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'});
var end=['Just reply to this email if you have any questions or need help.','Thanks,\nThe compliance team\nSample agency'];
var M={'1042':{to:'Email to care worker, ref 1042',s:'Action needed before your next shift',b:['Hi there,',"We can't book you for shifts at the moment because some of your compliance paperwork needs updating. Once it's sorted we can get you back to work straight away.",'!Your safeguarding adults training has run out. Please complete your safeguarding adults refresher and send us the certificate.'].concat(end)},
'1043':{to:'Email to registered nurse, ref 1043',s:'Some of your paperwork is due for renewal',b:['Hi there,',"Thanks for working with Sample agency. A few items in your compliance file are due soon. Sorting them now means there's no gap in your shifts.",'!Your mandatory training runs out on '+due+'. Please complete your mandatory training refresher and send us the certificate.'].concat(end)},
'1044':{to:'Senior carer, ref 1044',s:'Nothing to send',b:["Every check is in date, so we leave them alone. We only message people when there's something to do."]}};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function count(){left.textContent='Showing 3 of 48 workers · '+(11-Object.keys(sent).length)+' messages waiting'}
function foot(){sign.textContent='';if(on==='1044')return;
if(sent[on]){var d=el('b','done','Approved and sent');var u=el('button','plain','Undo');u.type='button';u.addEventListener('click',function(){delete sent[on];mark();foot();count();sign.querySelector('button').focus()});sign.append(d,u)}
else{var b=el('button','btn','Approve this message');b.type='button';b.addEventListener('click',function(){sent[on]=new Date().toLocaleString('en-GB',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).replace(',',' at').replace(' at at',' at');mark();foot();count();sign.querySelector('button').focus({preventScroll:true})});sign.append(b,el('span','hint2','You can change the wording first.'))}}
function record(){log.textContent='';log.append(el('b',null,'On record'));var k=Object.keys(sent);if(!k.length)log.append(el('p',null,'Nothing approved yet.'));k.forEach(function(w){log.append(el('p',null,'Ref '+w+': approved by you, emailed '+sent[w]+'.'))})}
function mark(){record();btns.forEach(function(b){b.classList.toggle('sent',!!sent[b.dataset.w])})}
function show(w){on=w;var m=M[w];btns.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.w===w))});
subj.firstElementChild.textContent=m.to;subj.lastElementChild.textContent=m.s;words.textContent='';
m.b.forEach(function(x){var t=x[0]==='!',p=el('p',t?'todo':null);(t?x.slice(1):x).split('\n').forEach(function(l,i){if(i)p.append(el('br'));p.append(l)});words.append(p)});foot()}
btns.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.w);if(matchMedia('(max-width:860px)').matches){var r=letter.getBoundingClientRect();if(r.top>innerHeight*.75)letter.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}})});
log.hidden=false;show('1042');count();record()})();
