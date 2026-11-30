(function(){
document.documentElement.classList.add('js');
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var mq=matchMedia('(max-width: 820px)');
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
var pr=$('#proj');
PROJECTS.forEach(function(p,i){
  var a=document.createElement('article');a.className='card pc tilt rv';a.style.setProperty('--d',i+3);a.dataset.tools=p.tools.map(function(t){return t[0]}).join('|');
  a.innerHTML='<div class="top"><span class="cat">'+p.cat+'</span>'+(p.isNew?'<span class="new">NEW</span>':'')+'</div><h3>'+esc(p.n)+'</h3>'+
   (p.pts?'<ul>'+p.pts.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>':'<p>'+esc(p.d)+'</p>')+
   '<div class="tools">'+p.tools.map(function(t){return '<span class="tb" style="--c:'+COL[t[1]]+'">'+esc(t[0])+'</span>'}).join('')+'</div>'+
   '<a class="go" href="https://github.com/balajikarthick22" target="_blank" rel="noopener">View on GitHub <svg class="i"><use href="#i-ar"/></svg></a>';
  pr.appendChild(a);
});
var sg=$('#sg'),cnt={};PROJECTS.forEach(function(p){p.tools.forEach(function(t){cnt[t[0]]=(cnt[t[0]]||0)+1})});
GROUPS.forEach(function(g,gi){
  var c=document.createElement('div');c.className='card';c.innerHTML='<h3>'+g[0]+'</h3><div class="chips">'+g[1].map(function(s,i){
    var n=cnt[s]||0;return '<span class="sk'+(n?' used':'')+'" data-s="'+esc(s)+'" style="--i:'+(gi*4+i)+'">'+esc(s)+(n?'<sup>'+n+'</sup>':'')+'</span>'}).join('')+'</div>';
  sg.appendChild(c);
});
$$('.pc').forEach(function(c){
  var t=c.dataset.tools.split('|');
  function on(f){$$('.sk').forEach(function(s){s.classList.toggle('hl',f&&t.indexOf(s.dataset.s)>-1)})}
  c.addEventListener('mouseenter',function(){on(true)});c.addEventListener('mouseleave',function(){on(false)});
});

/* ---------- typing ---------- */
var roles=['Data Analyst','Machine Learning Enthusiast','Python & SQL Developer','LLM App Builder','Cloud & Linux Learner'];
var ty=$('#typed'),ri=0,ci=0,del=false;
function type(){
  var w=roles[ri];
  if(reduce){ty.textContent=w;ri=(ri+1)%roles.length;return setTimeout(type,2200)}
  ci+=del?-1:1;ty.textContent=w.slice(0,ci);
  var t=del?32:70;
  if(!del&&ci===w.length){del=true;t=1500}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;t=350}
  setTimeout(type,t);
}
type();

/* ---------- scramble + counters ---------- */
var CH='01<>/{}[]#$%&*+=?ABCDEFGHJKLMNPRSTUVWXYZ';
function scramble(el){
  if(reduce)return;
  var txt=el.dataset.t||(el.dataset.t=el.textContent);
  if(el.children.length){return} /* keep markup headings (with <em>) untouched */
  var f=0,tot=22;
  var iv=setInterval(function(){
    f++;var k=Math.floor(txt.length*f/tot);
    el.textContent=txt.split('').map(function(c,i){return i<k||c===' '?c:CH[Math.floor(Math.random()*CH.length)]}).join('');
    if(f>=tot){clearInterval(iv);el.textContent=txt}
  },38);
}
function countUp(el){
  var to=parseFloat(el.dataset.to),dec=+el.dataset.dec||0,t0=null;
  if(reduce){el.textContent=to.toFixed(dec);return}
  function s(t){t0=t0||t;var p=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(s)}
  requestAnimationFrame(s);
}

/* ---------- horizontal engine ---------- */
var app=$('#app'),track=$('#track'),panels=$$('.panel'),ghosts=$$('.ghost'),bg=$('#bg'),glow=$('#glow'),wipe=$('#wipe');
var thumb=$('#thumb'),rail=$('#rail'),bname=$('#bname'),bcnt=$('#bcnt'),navb=$$('.links button');
var pos=0,target=0,max=0,offs=[],wid=[],mobile=false,active=-1;
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function pad(n){return n<10?'0'+n:''+n}
var ticks=[];
panels.forEach(function(p,i){var b=document.createElement('button');b.className='tk';b.setAttribute('aria-label','Go to '+p.dataset.name);b.title=p.dataset.name;b.addEventListener('click',function(e){e.stopPropagation();goTo(i)});rail.appendChild(b);ticks.push(b)});
function measure(){
  mobile=mq.matches;document.documentElement.classList.toggle('mob',mobile);
  if(mobile){panels.forEach(function(p){p.classList.add('on');p.style.paddingTop=p.style.paddingBottom='';var i=p.querySelector('.in');if(i)i.style.zoom=''});$$('.count').forEach(function(c){if(!c.dataset.d){c.dataset.d=1;countUp(c)}});return}
  /* shrink each section's content so it always fits the screen (small laptops, browser zoom) */
  var topPad=innerHeight<700?70:84,botPad=innerHeight<700?64:80;
  panels.forEach(function(p){
    p.style.paddingTop=topPad+'px';p.style.paddingBottom=botPad+'px';
    var inn=p.querySelector('.in');inn.style.zoom=1;
    var avail=innerHeight-topPad-botPad,h=inn.offsetHeight||1,z=Math.max(.5,Math.min(1,avail/h));
    inn.style.zoom=z;
    var h2=inn.offsetHeight;if(h2>avail){inn.style.zoom=Math.max(.5,z*avail/h2)}
  });
  offs=panels.map(function(p){return p.offsetLeft});wid=panels.map(function(p){return p.offsetWidth});
  max=Math.max(0,track.scrollWidth-innerWidth);target=clamp(target,0,max);
  ticks.forEach(function(b,i){b.style.left=(max?Math.min(offs[i],max)/max*100:0)+'%'});
  var rw=rail.clientWidth;thumb.style.width=Math.max(36,rw*innerWidth/(max+innerWidth))+'px';
}
function goTo(i){if(mobile){panels[i].scrollIntoView({behavior:reduce?'auto':'smooth'});return}target=clamp(offs[i],0,max)}
$$('[data-go]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();goTo(+b.dataset.go)})});

function activate(i){
  if(i===active)return;var first=active===-1;active=i;
  var p=panels[i];bname.textContent=p.dataset.name.replace('&amp;','&');bcnt.textContent=pad(i+1)+' / '+pad(panels.length);
  navb.forEach(function(b){b.setAttribute('aria-current',(+b.dataset.go===i)?'true':'false')});
  if(!first&&!reduce){wipe.classList.remove('go');void wipe.offsetWidth;wipe.classList.add('go')}
  if(!p.dataset.done){p.dataset.done=1;$$('[data-scr]',p).forEach(scramble);$$('.count',p).forEach(countUp)}
}
function frame(){
  if(!mobile){
    pos+=(target-pos)*(reduce?1:.085);if(Math.abs(target-pos)<.2)pos=target;
    var v=target-pos,sk=reduce?0:clamp(v*-.01,-3,3);
    track.style.transform='translate3d('+(-pos)+'px,0,0) skewX('+sk+'deg)';
    bg.style.backgroundPosition='0 0,0 0,'+(-pos*.35)+'px 0,'+(-pos*.35)+'px 0';
    ghosts.forEach(function(g,i){g.style.transform='translate3d('+((pos-offs[i])*(+g.dataset.px||.3))+'px,0,0)'});
    var rw=rail.clientWidth,tw=thumb.offsetWidth;thumb.style.left=(max?pos/max*(rw-tw):0)+'px';
    var mid=pos+innerWidth/2,idx=0;
    panels.forEach(function(p,i){
      if(offs[i]<pos+innerWidth*.85&&offs[i]+wid[i]>pos+innerWidth*.1)p.classList.add('on');
      if(mid>=offs[i]&&mid<offs[i]+wid[i])idx=i;
    });
    if(pos>=max-2)idx=panels.length-1;
    activate(idx);
  }
  requestAnimationFrame(frame);
}
addEventListener('resize',measure);measure();
document.fonts&&document.fonts.ready.then(measure);
setTimeout(measure,400);
panels[0].classList.add('on');
requestAnimationFrame(frame);

/* input: wheel, keys, touch, thumb drag, rail click */
app.addEventListener('wheel',function(e){if(mobile)return;e.preventDefault();var d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(e.deltaMode===1)d*=32;target=clamp(target+d*1.05,0,max)},{passive:false});
addEventListener('keydown',function(e){
  if(e.key==='Escape')return closeD();
  if(mobile||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  var k=e.key,cur=0;offs.forEach(function(o,i){if(o<=target+8)cur=i});
  if(k==='ArrowRight'||k==='PageDown'||k===' '){e.preventDefault();goTo(Math.min(cur+1,panels.length-1))}
  else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();goTo(Math.max(cur-(offs[cur]<target-8?0:1),0))}
  else if(k==='Home')goTo(0);else if(k==='End')goTo(panels.length-1);
});
var tx=null,ty0=null;
app.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;ty0=e.touches[0].clientY},{passive:true});
app.addEventListener('touchmove',function(e){if(mobile||tx===null)return;var x=e.touches[0].clientX,y=e.touches[0].clientY;var d=(Math.abs(tx-x)>Math.abs(ty0-y))?tx-x:ty0-y;target=clamp(target+d*1.4,0,max);tx=x;ty0=y},{passive:true});
var drag=null;
thumb.addEventListener('pointerdown',function(e){drag={x:e.clientX,t:target};thumb.setPointerCapture(e.pointerId);thumb.style.cursor='grabbing'});
thumb.addEventListener('pointermove',function(e){if(!drag)return;var rw=rail.clientWidth-thumb.offsetWidth;target=clamp(drag.t+(e.clientX-drag.x)/rw*max,0,max)});
thumb.addEventListener('pointerup',function(){drag=null;thumb.style.cursor='grab'});
rail.addEventListener('click',function(e){if(e.target!==rail)return;var r=rail.getBoundingClientRect();target=clamp((e.clientX-r.left)/r.width*max,0,max)});

/* glow, tilt, magnetic */
addEventListener('mousemove',function(e){glow.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'});
$$('.tilt').forEach(function(c){
  c.addEventListener('mousemove',function(e){if(reduce)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transition='border-color .25s,box-shadow .25s';c.style.transform='perspective(800px) rotateY('+(x*12)+'deg) rotateX('+(-y*12)+'deg) translateZ(8px)'});
  c.addEventListener('mouseleave',function(){c.style.transition='transform .5s,border-color .25s,box-shadow .25s';c.style.transform=''});
});
$$('.mag').forEach(function(b){
  b.addEventListener('mousemove',function(e){if(reduce)return;var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.25)+'px,'+((e.clientY-r.top-r.height/2)*.35)+'px)'});
  b.addEventListener('mouseleave',function(){b.style.transform=''});
});

/* flip cards on tap */
$$('.flip').forEach(function(f){f.addEventListener('click',function(){f.classList.toggle('fl')})});

/* contrast toggle */
var cb=$('#contrast'),root=document.documentElement;
cb.addEventListener('click',function(){var soft=root.dataset.contrast!=='soft';if(soft){root.dataset.contrast='soft'}else{root.removeAttribute('data-contrast')}cb.setAttribute('aria-pressed',String(!soft));cb.textContent=soft?'Standard':'High contrast'});

/* copy */
$$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){
  var done=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)};
  try{navigator.clipboard.writeText(b.dataset.copy).then(done,done)}catch(e){done()}})});

/* drawer */
var dr=$('#drawer'),veil=$('#veil'),db=$('#dbody'),lastF=null;
document.body.appendChild(veil);document.body.appendChild(dr);
var DETAIL={
 intern:'<p class="tag">Achievements</p><h3>Internships</h3>'+
  '<div class="dj"><span class="yr" style="color:var(--violet);font:600 .76rem var(--f-mono)">AUG 2026 – SEP 2026</span><h4>Datheon Pvt. Ltd.</h4><p style="color:var(--muted)">Intern</p><ul><li>Built an AI document intelligence and research agent using Python, Google Gemini API, ChromaDB and Streamlit.</li><li>Developed a retrieval-augmented generation (RAG) pipeline for document upload, parsing and question answering with page-level source citations.</li><li>Implemented structured data extraction from invoices and resumes using few-shot prompting and Pydantic-validated JSON output.</li><li>Created a tool-using AI agent with web search, calculator and file-reading tools, and deployed the chat app on Streamlit Community Cloud.</li></ul></div>'+
  '<div class="dj"><span style="color:var(--violet);font:600 .76rem var(--f-mono)">MAY 2025 – AUG 2025</span><h4>Altrosyn Technologies</h4><p style="color:var(--muted)">Intern</p><ul><li>Built a document-to-dataset pipeline that converts uploaded documents into structured datasets for LLM fine-tuning.</li><li>Tools: Gemini, FastAPI, Next.js and Supabase.</li></ul></div>',
 ieee:'<p class="tag">Achievements</p><h3>LLM Conversion from Documents</h3>'+
  '<p style="color:var(--muted)">Research paper presented at the IEEE International Conference on Communication Networks and Computing (CNC-2025), held 29–30 December 2025 at Rajkiya Engineering College Sonbhadra, Uttar Pradesh, India.</p>'+
  '<div class="kv"><b>Paper ID</b><span>841</span><b>Year</b><span>2025</span><b>In IEEE Xplore</b><span>23 April 2026</span><b>DOI</b><span style="overflow-wrap:anywhere">10.1109/CNC68716.2025.11484799</span></div>'+
  '<a class="btn mag" href="https://doi.org/10.1109/CNC68716.2025.11484799" target="_blank" rel="noopener">Open the paper <svg class="i"><use href="#i-ar"/></svg></a>'
};
function openD(k,from){lastF=from;db.innerHTML=DETAIL[k];dr.classList.add('o');veil.classList.add('o');$('#dx').focus()}
function closeD(){dr.classList.remove('o');veil.classList.remove('o');if(lastF)lastF.focus()}
$$('[data-open]').forEach(function(b){b.addEventListener('click',function(){openD(b.dataset.open,b)})});
$('#dx').addEventListener('click',closeD);veil.addEventListener('click',closeD);
dr.addEventListener('wheel',function(e){e.stopPropagation()});

/* contact form (Formspree) */
$('#cf').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target,m=$('#fmsg');
  if(!f.name.value.trim()||!/^\S+@\S+\.\S+$/.test(f.email.value)||!f.message.value.trim()){m.style.color='var(--amber)';m.textContent='Please fill in your name, a valid email and a message.';return}
  if(FORM_URL.indexOf('YOUR_FORM_ID')>-1){m.style.color='var(--amber)';m.textContent='Form not connected yet. Add the Formspree form ID in the code. Email me directly for now.';return}
  m.style.color='var(--muted)';m.textContent='Sending…';
  fetch(FORM_URL,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
    if(r.ok){f.reset();m.style.color='var(--teal)';m.textContent='Message sent. Thank you, I will reply soon.'}else{throw 0}
  }).catch(function(){m.style.color='var(--amber)';m.textContent='Could not send. Please email Balajikarthick2005@gmail.com instead.'});
});
})();
