/* One-worker checker. Everything runs in this page: nothing typed here is sent or saved.
   RULES is generated from the same requirements matrix the Axis Compliance engine uses. */
var RULES={"checks":{"HSC-02":{"id":"HSC-02","name":"Right to work","label":"","asks":"ends","word":"Ran out","months":0,"lead":28,"ask":"send us your share code from gov.uk/prove-right-to-work so we can do your follow-up check","rtw":1},"HSC-03":{"id":"HSC-03","name":"Enhanced DBS","label":"DBS issued or last checked","asks":"done","word":"Re-check","months":12,"lead":60,"ask":"start a new DBS application, or if you're on the DBS Update Service, send us your certificate number and permission to check it online"},"HSC-05":{"id":"HSC-05","name":"NMC registration (nursing register)","label":"NMC registration runs out on","asks":"ends","word":"Ran out","months":12,"lead":60,"ask":"renew your NMC registration and send us confirmation once it's done"},"HSC-06":{"id":"HSC-06","name":"HCPC registration (health professions register)","label":"HCPC registration runs out on","asks":"ends","word":"Ran out","months":24,"lead":60,"ask":"renew your HCPC registration and send us confirmation once it's done"},"HSC-08":{"id":"HSC-08","name":"Occupational health clearance","label":"Occupational health cleared on","asks":"done","word":"Re-check","months":36,"lead":60,"ask":"complete the occupational health questionnaire we'll send you"},"HSC-10":{"id":"HSC-10","name":"Mandatory training","label":"Mandatory training completed","asks":"done","word":"Refresher","months":12,"lead":45,"ask":"complete your mandatory training refresher and send us the certificate"},"HSC-11":{"id":"HSC-11","name":"Safeguarding adults training","label":"Safeguarding adults training completed","asks":"done","word":"Refresher","months":36,"lead":60,"ask":"complete your safeguarding adults refresher and send us the certificate"},"EDU-02":{"id":"EDU-02","name":"Right to work","label":"","asks":"ends","word":"Ran out","months":0,"lead":28,"ask":"send us your share code from gov.uk/prove-right-to-work so we can do your follow-up check","rtw":1},"EDU-03":{"id":"EDU-03","name":"Enhanced DBS","label":"DBS issued or last checked","asks":"done","word":"Re-check","months":12,"lead":60,"ask":"start a new DBS application, or if you're on the DBS Update Service, send us your certificate number and permission to check it online"},"EDU-04":{"id":"EDU-04","name":"Prohibition from teaching check","label":"Prohibition from teaching check done","asks":"done","word":"Re-check","months":12,"lead":30,"ask":"confirm your teacher reference number so we can complete your prohibition check"},"EDU-10":{"id":"EDU-10","name":"Safeguarding training","label":"Safeguarding training completed","asks":"done","word":"Refresher","months":12,"lead":45,"ask":"complete your safeguarding refresher and confirm you've read Keeping Children Safe in Education Part 1"}},"roles":{"hsc_care_worker":{"name":"Care worker","checks":["HSC-02","HSC-03","HSC-08","HSC-11"],"files":"ID check, work history and references all on file?","filesName":"ID, work history and references","note":"A guide based only on what you entered and our standard re-check periods: Enhanced DBS 12 months, occupational health clearance 36 months, safeguarding adults training 36 months. DBS checks have no legal expiry date, and your contracts may set different periods. The full compliance check also covers overseas police checks and Care Certificates. Not legal advice."},"hsc_senior_care_worker":{"name":"Senior care worker","checks":["HSC-02","HSC-03","HSC-08","HSC-11"],"files":"ID check, work history and references all on file?","filesName":"ID, work history and references","note":"A guide based only on what you entered and our standard re-check periods: Enhanced DBS 12 months, occupational health clearance 36 months, safeguarding adults training 36 months. DBS checks have no legal expiry date, and your contracts may set different periods. The full compliance check also covers overseas police checks and Care Certificates. Not legal advice."},"hsc_support_worker":{"name":"Support worker","checks":["HSC-02","HSC-03","HSC-08","HSC-11"],"files":"ID check, work history and references all on file?","filesName":"ID, work history and references","note":"A guide based only on what you entered and our standard re-check periods: Enhanced DBS 12 months, occupational health clearance 36 months, safeguarding adults training 36 months. DBS checks have no legal expiry date, and your contracts may set different periods. The full compliance check also covers overseas police checks and Care Certificates. Not legal advice."},"hsc_registered_nurse":{"name":"Registered nurse","checks":["HSC-02","HSC-03","HSC-05","HSC-08","HSC-10","HSC-11"],"files":"ID check, work history and references all on file?","filesName":"ID, work history and references","note":"A guide based only on what you entered and our standard re-check periods: Enhanced DBS 12 months, occupational health clearance 36 months, mandatory training 12 months, safeguarding adults training 36 months. DBS checks have no legal expiry date, and your contracts may set different periods. The full compliance check also covers overseas police checks and immunisation records. Not legal advice."},"hsc_ahp":{"name":"Allied health professional","checks":["HSC-02","HSC-03","HSC-06","HSC-08","HSC-10","HSC-11"],"files":"ID check, work history and references all on file?","filesName":"ID, work history and references","note":"A guide based only on what you entered and our standard re-check periods: Enhanced DBS 12 months, occupational health clearance 36 months, mandatory training 12 months, safeguarding adults training 36 months. DBS checks have no legal expiry date, and your contracts may set different periods. The full compliance check also covers overseas police checks and immunisation records. Not legal advice."},"edu_teacher":{"name":"Teacher","checks":["EDU-02","EDU-03","EDU-04","EDU-10"],"files":"ID check, references and written confirmation to the school all done?","filesName":"ID, references and school confirmation","note":"A guide based only on what you entered and our standard re-check periods: Enhanced DBS 12 months, prohibition from teaching check 12 months, safeguarding training 12 months. DBS checks have no legal expiry date, and your contracts may set different periods. The full compliance check also covers overseas police checks and Prevent training. Not legal advice."},"edu_teaching_assistant":{"name":"Teaching assistant","checks":["EDU-02","EDU-03","EDU-10"],"files":"ID check, references and written confirmation to the school all done?","filesName":"ID, references and school confirmation","note":"A guide based only on what you entered and our standard re-check periods: Enhanced DBS 12 months, safeguarding training 12 months. DBS checks have no legal expiry date, and your contracts may set different periods. The full compliance check also covers overseas police checks and Prevent training. Not legal advice."},"edu_cover_supervisor":{"name":"Cover supervisor","checks":["EDU-02","EDU-03","EDU-04","EDU-10"],"files":"ID check, references and written confirmation to the school all done?","filesName":"ID, references and school confirmation","note":"A guide based only on what you entered and our standard re-check periods: Enhanced DBS 12 months, prohibition from teaching check 12 months, safeguarding training 12 months. DBS checks have no legal expiry date, and your contracts may set different periods. The full compliance check also covers overseas police checks and Prevent training. Not legal advice."},"edu_early_years":{"name":"Early years worker","checks":["EDU-02","EDU-03","EDU-10"],"files":"ID check, references and written confirmation to the school all done?","filesName":"ID, references and school confirmation","note":"A guide based only on what you entered and our standard re-check periods: Enhanced DBS 12 months, safeguarding training 12 months. DBS checks have no legal expiry date, and your contracts may set different periods. The full compliance check also covers overseas police checks and Prevent training. Not legal advice."}}};
var AxisCheck=(function(){
var DAY=864e5;
function parse(s){var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?Date.UTC(+m[1],m[2]-1,+m[3]):null}
function iso(t){return new Date(t).toISOString().slice(0,10)}
function addMonths(t,n){var d=new Date(t),i=d.getUTCMonth()+n,y=d.getUTCFullYear()+Math.floor(i/12),m=((i%12)+12)%12;
return Date.UTC(y,m,Math.min(d.getUTCDate(),new Date(Date.UTC(y,m+1,0)).getUTCDate()))}
/* one check: v is a date string, 'none' (no end date) or '' (nothing on file) */
function check(rule,v,today){
if(v==='none')return{id:rule.id,status:'ok',end:null};
var t=parse(v);if(t===null)return{id:rule.id,status:'missing',end:null};
var end=rule.asks==='done'?addMonths(t,rule.months):t,left=Math.round((end-today)/DAY);
return{id:rule.id,status:left<0?'expired':left<=rule.lead?'soon':'ok',end:end,left:left}}
function worker(role,answers,today){
var items=RULES.roles[role].checks.map(function(id){return check(RULES.checks[id],answers[id],today)});
if(answers.files==='no')items.push({id:'files',status:'missing',end:null});
var bad=items.filter(function(i){return i.status==='missing'||i.status==='expired'}),soon=items.filter(function(i){return i.status==='soon'});
var ends=items.filter(function(i){return i.end!==null}).sort(function(a,b){return a.end-b.end});
return{status:bad.length?'blocked':soon.length?'soon':'clear',items:items,bad:bad,soon:soon,first:bad.length?null:ends[0]||null}}
return{worker:worker,parse:parse,iso:iso,addMonths:addMonths,DAY:DAY}})();
if(typeof module!=='undefined')module.exports={AxisCheck:AxisCheck,RULES:RULES};
(function(){
var root=document.getElementById('checker');if(!root)return;
var C=AxisCheck,form=root.querySelector('form'),role=root.querySelector('#c-role'),box=root.querySelector('#c-fields'),out=root.querySelector('#c-result'),kept={},shown=false;
function today(){var d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function nice(t){return new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}
function days(n){return n+' day'+(n===1?'':'s')}
function sel(id,label,opts){var w=el('div','f'),l=el('label',null,label),s=el('select');l.htmlFor=s.id='c-'+id;s.dataset.id=id;
opts.forEach(function(o){var p=el('option',null,o[1]);p.value=o[0];s.appendChild(p)});if(kept[id]!=null)s.value=kept[id];w.append(l,s,err(id));s.setAttribute('aria-describedby','e-'+id);return w}
function err(id){var e=el('small','err');e.id='e-'+id;return e}
function date(id,label,future){var w=el('div','f'),l=el('label',null,label),i=el('input');i.type='date';l.htmlFor=i.id='c-'+id;i.dataset.id=id;
i.min='1990-01-01';i.max=future?'2099-12-31':C.iso(today());i.autocomplete='off';i.setAttribute('aria-describedby','e-'+id);if(kept[id])i.value=kept[id];w.append(l,i,err(id));return w}
function draw(){box.textContent='';var r=RULES.roles[role.value];if(!r)return;
box.append(sel('rtw','Right to work checked?',[['','Choose'],['none','Yes, no end date (British, Irish)'],['date','Yes, and it has an end date'],['no','No']]));
var end=date('rtwend','Right to work ends on',true);box.append(end);
box.append(sel('files',r.files,[['','Choose'],['yes','Yes, all of it'],['no',"No, something's missing"]]));
box.append(el('p','hint',"Leave a date blank if you don't have it on file."));
r.checks.forEach(function(id){var k=RULES.checks[id];if(!k.rtw)box.append(date(id,k.label,k.asks==='ends')) });
toggle()}
function toggle(){var on=(root.querySelector('#c-rtw')||{}).value==='date',i=root.querySelector('#c-rtwend');if(i)i.parentNode.hidden=!on}
function read(loud){var a={},ok=true,first=null;
function bad(e,msg){ok=false;if(loud){root.querySelector('#e-'+e.dataset.id).textContent=msg;e.setAttribute('aria-invalid','true');first=first||e}}
box.querySelectorAll('select,input').forEach(function(e){var id=e.dataset.id;root.querySelector('#e-'+id).textContent='';e.removeAttribute('aria-invalid');
if(e.parentNode.hidden)return;
if(e.tagName==='SELECT'){if(!e.value)bad(e,'Choose one of these.');else a[id]=e.value;return}
if(e.validity.badInput)return bad(e,'Finish this date, or clear it.');
if(id==='rtwend'&&!e.value)return bad(e,'Add the end date.');
if(e.validity.rangeOverflow)return bad(e,e.max>='2099'?'Check the year.':"That's in the future. Use the date it was done.");
if(e.validity.rangeUnderflow)return bad(e,'Check the year.');
if(!loud&&!e.value&&e===document.activeElement){ok=false;return}
a[id]=e.value});
if(first)first.focus();if(!ok)return null;
RULES.roles[role.value].checks.forEach(function(id){if(RULES.checks[id].rtw)a[id]=a.rtw==='none'?'none':a.rtw==='date'?a.rtwend:''});return a}
function line(i){var k=RULES.checks[i.id];
if(i.id==='files')return'Something is missing from the file';
if(i.status==='missing')return'Nothing on file';if(i.end===null)return'Checked, with no end date';
if(i.status==='expired')return k.word+' '+(k.word==='Ran out'?'':'was due ')+nice(i.end)+', '+days(-i.left)+' ago';
return(k.word==='Ran out'?'Runs out ':k.word+' due ')+(i.left?nice(i.end)+', in '+days(i.left):'today')}
function bar(i){var b=el('i','bar'),k=RULES.checks[i.id]||{lead:0},p=function(d){return Math.max(0,Math.min(90,d))/90*100+'%'};
if(i.status==='missing')b.style.background='var(--red)';else if(i.end===null)b.style.background='var(--green)';
else{var w=p(i.left-k.lead),e=p(i.left+1);b.style.background='linear-gradient(to right,var(--green) '+w+',var(--amber) '+w+' '+e+',var(--red) '+e+')'}
return b}
function show(a){var r=RULES.roles[role.value],w=C.worker(role.value,a,today()),who=r.name.toLowerCase(),n=w.bad.length,cls={blocked:'s',soon:'w',clear:'c'}[w.status];
var h={blocked:"Can't be placed today",soon:"Can be placed today, but time's running out",clear:'Clear to place today'}[w.status],p;
if(n)p=(n===1?'1 check is':n+' checks are')+' stopping this '+who+'.';
else{var f=w.first,nm=f.id==='files'?'':RULES.checks[f.id].name;
p=w.status==='soon'?"If nobody chases, they can't be placed from "+nice(f.end+C.DAY)+". That's "+(f.left+1===1?'tomorrow':days(f.left+1)+' away')+'.':'Every check here is in date. First to need doing: '+nm+', by '+nice(f.end)+'.'}
out.textContent='';out.className='board res '+cls;
var top=el('div','verdict');top.append(el('b',null,h),el('p',null,p));out.append(top);
var ax=el('div','axis');ax.setAttribute('aria-hidden','true');ax.append(el('span',null,'Today'),el('span',null,'Next 90 days if nobody chases'),el('span',null,'90 days'));out.append(ax);
var ul=el('ul','rows'),rank={missing:0,expired:0,soon:1,ok:2};
w.items.slice().sort(function(x,y){return rank[x.status]-rank[y.status]}).forEach(function(i){var k=RULES.checks[i.id],li=el('li'),s=rank[i.status];
li.append(document.createTextNode(k?k.name:r.filesName),el('small',null,line(i)),el('span','tag '+['s','w','c'][s],i.status==='missing'?'Missing':['Overdue','Due soon','In date'][s]));
var g=bar(i);g.setAttribute('aria-hidden','true');li.append(g);
if(s<2&&k)li.append(el('small','ask','Our message to them: \u201cPlease '+k.ask+'.\u201d'));ul.append(li)});out.append(ul);
var y=el('div','yours'),b=el('a','btn','Get a free compliance check');b.href='#start';y.append(el('span',null,"That's one worker. Want the rest checked too?"),b);out.append(y);
root.querySelector('#c-note').textContent=r.note;shown=true}
role.addEventListener('change',function(){draw();if(shown){shown=false;blank()}});
function blank(){out.className='board res';out.textContent='';var e=el('div','empty');e.append(el('b',null,'The answer shows up here'),el('p',null,"Red, amber or green, what's wrong, and the date they can't be placed."));out.append(e);root.querySelector('#c-note').textContent=''}
box.addEventListener('input',function(e){kept[e.target.dataset.id]=e.target.value;toggle();if(shown){var a=read(false);if(a)show(a)}});
form.addEventListener('submit',function(e){e.preventDefault();var a=read(true);if(!a)return;show(a);see()});
function see(){var t=out.getBoundingClientRect();if(t.top>innerHeight*.6||t.top<0)out.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}
root.querySelector('#c-example').addEventListener('click',function(){var t=today(),D=C.DAY,back=function(end,m){return C.iso(C.addMonths(end,-m))};
role.value='hsc_registered_nurse';
kept={rtw:'none',files:'yes','HSC-03':C.iso(t-200*D),'HSC-05':C.iso(t+150*D),'HSC-08':C.iso(t-300*D),'HSC-10':back(t+21*D,12),'HSC-11':back(t-22*D,36)};draw();show(read(true));see()});
root.querySelector('#c-clear').addEventListener('click',function(){kept={};draw();shown=false;blank();root.querySelector('#c-rtw').focus()});
draw();blank();root.hidden=false;
if(location.hash==='#try')root.scrollIntoView()})();
