/* IQ Decoration — site behaviour */
(function(){
'use strict';
var D=window.IQ;
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var root=document.documentElement,body=document.body,home=$('#home'),view=$('#view'),hdr=$('#hdr');
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
var TITLE=document.title;
var ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12h16M14 6l6 6-6 6"/></svg>';
var DRAG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M4 12h16"/></svg>';
var EXP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
function P(s){return D.projects.filter(function(p){return p.s===s})[0]}
function C(id){return D.cats.filter(function(c){return c.id===id})[0]}
function inCat(id){return D.projects.filter(function(p){return p.c.indexOf(id)>-1})}
function src(s,f,t){return'assets/img/'+s+'/'+(t?'t/':'')+f+'.jpg'}
function cv(ref,t){var a=ref.split('/');return src(a[0],a[1]||'cover',t)}
function pd(n){return(n<10?'0':'')+n}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function eio(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function ein(t){return t*t*t}

/* ---------- smooth scroll ---------- */
var lenis=null;
if(!RM&&window.Lenis){
  lenis=new window.Lenis({duration:1.2,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true,wheelMultiplier:.95});
  (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now());
}
var locks=0;
function stopScroll(){locks++;if(lenis)lenis.stop();body.classList.add('locked')}
function startScroll(){locks=Math.max(0,locks-1);if(locks)return;if(lenis)lenis.start();body.classList.remove('locked')}
function scrollToY(target,instant){
  var y=typeof target==='number'?target:target.getBoundingClientRect().top+scrollY-(target.id==='top'?0:40);
  if(lenis)lenis.scrollTo(y,{immediate:!!instant,force:true,duration:1.5});
  else window.scrollTo({top:y,behavior:instant||RM?'instant':'smooth'});
}

/* ---------- reveal ---------- */
function split(el){
  if(el.dataset.done)return;el.dataset.done=1;var k=0;
  el.innerHTML=el.innerHTML.replace(/(<[^>]+>)|([^\s<]+)/g,function(m,tag,w){return tag?tag:'<span class="wd"><i style="transition-delay:'+(k++*0.06).toFixed(2)+'s">'+w+'</i></span>'});
}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');count(e.target);io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
function observe(scope){$$('[data-split]',scope).forEach(split);$$('.rv,.mask,[data-split],.ln-wrap',scope).forEach(function(n){io.observe(n)})}
function count(scope){$$('[data-n]',scope).forEach(function(n){if(n.dataset.c)return;n.dataset.c=1;var to=+n.dataset.n,t0=performance.now();(function f(t){var q=Math.min(1,(t-t0)/1800);n.textContent=Math.round(to*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(f)})(t0)})}

/* ---------- home content ---------- */
var SV=[['Architectural Design',['Concept Design','Schematic Design','Design Development','Detailed Architectural Drawings','Building Planning']],
['Interior Design & Decoration',['Space Planning','Interior Concepts','3D Visualization','Material Selection','Furniture Layouts','Finishing Specs']],
['Technical Office Services',['Shop Drawings','Working Drawings','BOQs','Quantity Surveying','Tender Documents','As-Built Drawings']],
['Turnkey Fit-Out & Finishing',['Complete Project Execution','Civil Works','Finishing Works','Material Procurement','Quality Control']],
['Project Management & Coordination',['Project Planning','Technical Coordination','Execution Follow-up','Quality Assurance','Final Handover']]];
$('#svc').innerHTML=SV.map(function(s,i){return'<div class="svc-row rv"><span class="num">'+pd(i+1)+'</span><h3>'+esc(s[0])+'</h3><ul>'+s[1].map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ul><span class="ic">'+ARROW+'</span></div>'}).join('');
var ST=[['Concept & Planning','We study the site and the brief, then shape the concept and the programme with you.'],
['Engineering Documentation','Detailed architectural and working drawings, shop drawings, BOQs and tender documents.'],
['Material Selection','Finishes, furniture and lighting selected and specified down to the last detail.'],
['Execution','Civil and finishing works delivered by our own team under strict quality control.'],
['Final Delivery','Coordination, quality assurance and a handover that matches the design.']];
$('#steps').innerHTML=ST.map(function(s,i){return'<div class="step rv d'+(i%4)+'"><span class="dot">'+pd(i+1)+'</span><h4>'+esc(s[0])+'</h4><p>'+esc(s[1])+'</p></div>'}).join('');
$('#cats').innerHTML=D.cats.map(function(c,i){var n=inCat(c.id).length;return'<a class="cat rv" href="#/portfolio/'+c.id+'" data-peek="'+i+'" data-cur="Explore"><span class="num">'+pd(i+1)+'</span><h3>'+esc(c.t).replace('&amp;','<em>&amp;</em>')+'</h3><span class="cnt">'+n+(n===1?' project':' projects')+'</span><span class="arr">'+ARROW+'</span><span class="thumb"><img src="'+cv(c.cv,1)+'" alt="" loading="lazy"></span></a>'}).join('');
$('#fcats').innerHTML=D.cats.map(function(c){return'<li><a href="#/portfolio/'+c.id+'">'+esc(c.t)+'</a></li>'}).join('');
$('#feat').innerHTML=D.featured.map(function(s,i){return card(P(s),i,i%3===1)}).join('');
$('#yr').textContent=new Date().getFullYear();
var MQ=['Residential','Commercial','Healthcare','Administrative','Sports & Recreation','Villas','Architecture','Interior Design'];
$('#mq').innerHTML=MQ.concat(MQ,MQ).map(function(w){return'<span>'+esc(w)+'</span>'}).join('');

function card(p,i,tall){
  var pics=p.g.filter(function(g){return!g[5]});var bars=Math.min(4,pics.length);
  return'<a class="pcard rv'+(tall?' tall':'')+'" href="#/project/'+p.s+'" data-s="'+p.s+'" data-cur="View"><div class="pm"><img class="a" src="'+cv(p.s,1)+'" alt="'+esc(p.t)+', '+esc(p.sec)+' project by IQ Decoration" loading="lazy" width="760" height="700"><img class="b" alt="" aria-hidden="true"><video muted loop playsinline preload="none" aria-hidden="true"></video><span class="tag">'+esc(p.sec)+'</span><div class="bars">'+Array(bars+1).join('<i></i>')+'</div></div><div class="pi"><div><small>'+pd(i+1)+' · '+p.g.length+' images</small><h3>'+esc(p.t)+'</h3><span class="sub">'+esc(p.sub)+'</span></div><span class="go">'+ARROW+'</span></div></a>';
}

/* ---------- hover previews on project cards ---------- */
var pv=null;
function pvStop(){if(!pv)return;clearTimeout(pv.t);$$('.b,video',pv.m).forEach(function(x){x.classList.remove('on')});$$('.bars i',pv.m).forEach(function(b){b.className=''});if(pv.v)pv.v.pause();pv=null}
document.addEventListener('mouseover',function(e){
  var a=e.target.closest&&e.target.closest('.pcard');if(!a||(pv&&pv.a===a))return;pvStop();
  var p=P(a.dataset.s),m=$('.pm',a);if(!p)return;
  if(p.v){var v=$('video',m);if(!v.src)v.src=p.v;v.classList.add('on');v.play().catch(function(){});pv={a:a,m:m,v:v};return}
  var pics=p.g.filter(function(g){return!g[5]}),n=Math.min(4,pics.length),step=Math.max(1,Math.floor(pics.length/n)),list=[];
  for(var k=0;k<n;k++)list.push(src(p.s,pics[(k*step)%pics.length][0],1));
  var b=$('.b',m),bars=$$('.bars i',m),i=0;pv={a:a,m:m};
  function next(){if(!pv||pv.a!==a)return;bars.forEach(function(x,j){x.className=j<i?'done':(j===i?'run':'')});var im=new Image();im.src=list[i];
    im.onload=function(){if(!pv||pv.a!==a)return;b.classList.remove('on');setTimeout(function(){b.src=list[i-1<0?0:i-1];void b.offsetWidth;b.classList.add('on')},40)};i++;if(i<=n)pv.t=setTimeout(next,1600);else{i=0;pv.t=setTimeout(next,10)}}
  next();
});
document.addEventListener('mouseout',function(e){var a=e.target.closest&&e.target.closest('.pcard');if(a&&!a.contains(e.relatedTarget))pvStop()});

/* ---------- category peek (desktop) ---------- */
var peek=$('#peek'),px=0,py=0,tx=0,ty=0,peekOn=false;
if(FINE){
  peek.innerHTML=D.cats.map(function(c){return'<img alt="" data-src="'+cv(c.cv,1)+'">'}).join('');
  var catsEl=$('#cats'),peekImgs=$$('img',peek);
  catsEl.addEventListener('mouseover',function(e){var c=e.target.closest('.cat');if(!c)return;peekImgs.forEach(function(im,j){if(!im.src)im.src=im.dataset.src;im.classList.toggle('on',j===+c.dataset.peek)});peek.classList.add('on');peekOn=true});
  catsEl.addEventListener('mouseleave',function(){peek.classList.remove('on');peekOn=false});
}

/* ---------- scroll-driven effects ---------- */
var bar=$('#bar'),heroImg=$('#heroPic img'),mq=$('#mq'),mqx=0,lastY=scrollY,vel=0;
function onScroll(){
  var y=scrollY,H=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform='scaleX('+(H>0?y/H:0)+')';
  hdr.classList.toggle('s',y>40);
  var d=y-lastY;if(!root.classList.contains('menu-open'))hdr.classList.toggle('hide',y>innerHeight*.9&&d>2?true:(d<-2?false:hdr.classList.contains('hide')));
  vel=d;lastY=y;
  if(!home.hidden&&y<innerHeight*1.2&&heroImg)heroImg.style.transform='translate3d(0,'+(y*.1).toFixed(1)+'px,0) scale(1.12)';
}
addEventListener('scroll',onScroll,{passive:true});
(function loop(){
  if(!home.hidden&&!RM){mqx-=.55+Math.min(Math.abs(vel),40)*.12;var w=mq.scrollWidth/3;if(w&&-mqx>=w)mqx+=w;mq.style.transform='translate3d('+mqx.toFixed(1)+'px,0,0)'}
  vel*=.9;
  if(peekOn){tx+=(px-tx)*.14;ty+=(py-ty)*.14;peek.style.transform='translate3d('+(tx-0)+'px,'+(ty-0)+'px,0) translate(-50%,-50%) scale(1)'}
  requestAnimationFrame(loop);
})();
addEventListener('mousemove',function(e){px=e.clientX+(innerWidth*.14);py=e.clientY},{passive:true});

/* ---------- active nav ---------- */
var navIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$('.nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
['about','services','portfolio','projects','contact'].forEach(function(id){navIO.observe($('#'+id))});

/* ---------- menu ---------- */
var burger=$('#burger');
function menu(o){if(o===root.classList.contains('menu-open'))return;root.classList.toggle('menu-open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');o?stopScroll():startScroll()}
burger.onclick=function(){menu(!root.classList.contains('menu-open'))};
addEventListener('resize',function(){if(innerWidth>900)menu(false)});

/* ---------- links ---------- */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
  var h=a.getAttribute('href').slice(1);menu(false);
  if(h.charAt(0)==='/'){if('#'+h===location.hash){e.preventDefault()}return}
  e.preventDefault();
  if(home.hidden){location.hash=h;return}
  var el=$('#'+h);if(el){scrollToY(h==='top'?0:el);history.replaceState(null,'',h==='top'?'#/':'#'+h)}
});

/* ---------- router ---------- */
var LEG={'sun-capital-apartment-1':'sun-capital-i','sun-capital-apartment-2':'sun-capital-ii','madinaty':'madinaty-apartment'};
function parse(){
  var h=decodeURIComponent(location.hash.slice(1));
  if(h.indexOf('/portfolio/')===0)return{v:'cat',id:h.slice(11)};
  if(h.indexOf('/project/')===0)return{v:'prj',id:h.slice(9)};
  if(C(h))return{v:'cat',id:h};
  if(h.indexOf('p-')===0){var s=LEG[h.slice(2)]||h.slice(2);if(P(s))return{v:'prj',id:s}}
  return{v:'home',anchor:h&&h!=='/'&&$('#'+h)?h:null};
}
var cur=null,homeY=0;
function curtain(fn){
  if(RM){fn();return}
  var c=$('#curtain');c.style.transition='none';c.style.transform='translateY(100%)';c.style.visibility='visible';void c.offsetWidth;
  c.style.transition='transform .8s cubic-bezier(.76,0,.24,1)';c.style.transform='translateY(0)';c.classList.add('on');stopScroll();
  setTimeout(function(){fn();if(lenis)lenis.resize();setTimeout(function(){c.classList.remove('on');c.style.transform='translateY(-100%)';startScroll();setTimeout(function(){c.style.visibility='hidden'},820)},180)},820);
}
function route(first){
  var r=parse();
  if(r.v==='home'){
    if(cur==='home'){if(r.anchor)scrollToY($('#'+r.anchor));return}
    var was=cur;cur='home';
    var show=function(){view.hidden=true;view.innerHTML='';home.hidden=false;root.classList.remove('iv');document.title=TITLE;
      if(r.anchor)scrollToY($('#'+r.anchor),true);else scrollToY(was?homeY:0,true);onScroll()};
    if(first)show();else curtain(show);return;
  }
  var key=r.v+':'+r.id;if(cur===key)return;
  var data=r.v==='cat'?C(r.id):P(r.id);if(!data){location.replace('#/');return}
  if(cur==='home')homeY=scrollY;cur=key;
  var render=function(){view.innerHTML=r.v==='cat'?catView(data):prjView(data);home.hidden=true;view.hidden=false;root.classList.add('iv');scrollToY(0,true);bindView(data,r.v);onScroll()};
  if(first)render();else curtain(render);
}
addEventListener('hashchange',function(){route(false)});

function chips(curId){return'<div class="chips rv"><b>Explore the portfolio</b>'+D.cats.map(function(c){return'<a href="#/portfolio/'+c.id+'"'+(c.id===curId?' class="cur"':'')+'>'+esc(c.t)+'</a>'}).join('')+'</div>'}
function words(t){return esc(t).split(' ').map(function(w,i){return'<span class="wd"><i style="transition-delay:'+(.35+i*.08).toFixed(2)+'s">'+w+'</i></span>'}).join(' ')}
function catView(c){
  var i=D.cats.indexOf(c),l=inCat(c.id),nx=D.cats[(i+1)%D.cats.length];
  document.title=c.t+' | IQ Decoration Portfolio';
  return'<section class="vhero" data-dark><img src="'+cv(c.cv)+'" alt=""><nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><i></i><a href="#portfolio">Portfolio</a></nav><div class="vh-in"><div><span class="eyebrow">Portfolio · '+pd(i+1)+' / '+pd(D.cats.length)+'</span><h1 class="vt">'+words(c.t)+'</h1></div><div class="vh-side"><b>'+pd(l.length)+'</b>'+(l.length===1?'Project':'Projects')+'</div></div></section>'+
  '<section class="sec"><div class="wrap"><div class="intro"><div><span class="eyebrow rv">'+esc(c.k)+'</span></div><p class="lead rv">'+esc(c.d)+'</p></div>'+
  '<div class="pgrid" style="margin-top:clamp(60px,10vh,120px)">'+(l.length?l.map(function(p,j){return card(p,j,false)}).join(''):'<p class="empty">New projects are coming soon.</p>')+'</div>'+chips(c.id)+'</div>'+
  '<a class="next" href="#/portfolio/'+nx.id+'" data-cur="Next" data-dark><img src="'+cv(nx.cv,1)+'" alt="" loading="lazy"><div class="next-in"><span class="eyebrow">Next category</span><h3>'+esc(nx.t)+'</h3></div></a></section>';
}
function prjView(p){
  var ix=D.projects.indexOf(p),nx=D.projects[(ix+1)%D.projects.length],c0=C(p.c[0]);
  document.title=p.t+' | IQ Decoration';
  var rooms=[];p.g.forEach(function(g,k){var r=rooms[rooms.length-1];if(!r||r.n!==g[3])rooms.push(r={n:g[3],items:[]});r.items.push({g:g,ix:k})});
  var html='<section class="vhero" data-dark><img src="'+cv(p.s)+'" alt="'+esc(p.t)+' by IQ Decoration"><nav class="crumbs" aria-label="Breadcrumb"><a href="#/">Home</a><i></i><a href="#/portfolio/'+c0.id+'">'+esc(c0.t)+'</a></nav><div class="vh-in"><div><span class="eyebrow">'+esc(p.sec)+'</span><h1 class="vt">'+words(p.t)+'</h1><div class="sub">'+esc(p.sub)+'</div></div><div class="vh-side"><b>'+pd(p.g.length)+'</b>Images · '+pd(rooms.length)+' spaces</div></div></section>';
  html+='<section class="sec" style="padding-bottom:0"><div class="wrap"><div class="intro"><div><span class="eyebrow rv">The project</span></div><div><p class="lead rv">'+esc(p.st[0])+'</p>'+p.st.slice(1).map(function(t){return'<p class="rv" style="margin-top:1.4em">'+esc(t)+'</p>'}).join('')+'</div></div>';
  html+='<div class="meta rv"><div><small>Sector</small><span>'+esc(p.sec)+'</span></div><div><small>Scope</small><span>'+esc(p.sc)+'</span></div><div><small>Spaces</small><span>'+rooms.map(function(r){return esc(r.n)}).join(', ')+'</span></div><div><small>Portfolio</small><span>'+p.c.map(function(id){return'<a href="#/portfolio/'+id+'">'+esc(C(id).t)+'</a>'}).join(' ')+'</span></div></div>';
  if(p.v)html+='<div class="vid rv"><video src="'+p.v+'" controls playsinline preload="metadata"></video></div>';
  rooms.forEach(function(r,k){html+='<div class="chap"><div class="chap-h rv"><span class="num">'+pd(k+1)+'</span><h2>'+esc(r.n)+'</h2><span class="cnt">'+r.items.length+(r.items.length===1?' image':' images')+'</span></div><div class="gal">'+layout(p,r.items)+'</div></div>'});
  html+=chips(null)+'</div><a class="next" href="#/project/'+nx.s+'" data-cur="Next" data-dark><img src="'+cv(nx.s,1)+'" alt="" loading="lazy"><div class="next-in"><span class="eyebrow">Next project</span><h3>'+esc(nx.t)+'</h3></div></a></section>';
  return html;
}
function fig(p,it,span,ar,m2){
  var g=it.g;
  return'<figure class="fig w'+span+(m2?' m2':'')+' rv" style="aspect-ratio:'+ar.toFixed(3)+'" data-i="'+it.ix+'"><img src="'+src(p.s,g[0])+'" srcset="'+src(p.s,g[0],1)+' 760w, '+src(p.s,g[0])+' '+g[1]+'w" sizes="(max-width:560px) 100vw, (max-width:900px) 50vw, '+Math.round(span/12*100)+'vw" alt="'+esc(p.t)+': '+esc(g[4])+'" loading="lazy" decoding="async" width="'+g[1]+'" height="'+g[2]+'"><figcaption>'+esc(g[4])+'</figcaption></figure>';
}
function layout(p,items){
  var q=items.slice(),out='',row=0;
  while(q.length){
    var a=q.shift();
    if(a.g[5]){out+='<div class="pano rv" data-src="'+src(p.s,a.g[0])+'" data-ar="'+(a.g[1]/a.g[2]).toFixed(4)+'" data-i="'+a.ix+'" data-cur="Drag" data-dark><span class="pano-cap">360° · '+esc(a.g[3])+'</span><button class="pano-btn" aria-label="Open panorama full screen" data-i="'+a.ix+'">'+EXP+'</button><div class="pano-ui">'+DRAG+' Drag to look around</div></div>';continue}
    var ar=a.g[1]/a.g[2],b=q[0]&&!q[0].g[5]?q[0]:null;
    if(!b||(row%3===2&&ar>1.25)){out+=fig(p,a,12,clamp(ar,1.45,2.3),true);row++;continue}
    q.shift();var br=b.g[1]/b.g[2],pa=ar<.95,pb=br<.95,sa,sb,R;
    if(pa&&pb){sa=sb=6;R=1.6}else if(pa){sa=5;sb=7;R=1.9}else if(pb){sa=7;sb=5;R=1.9}else{sa=row%2?5:7;sb=12-sa;R=2.4}
    out+=fig(p,a,sa,R*sa/12)+fig(p,b,sb,R*sb/12);row++;
  }
  return out;
}
function bindView(data,kind){
  observe(view);
  requestAnimationFrame(function(){requestAnimationFrame(function(){$$('.vt',view).forEach(function(h){h.classList.add('in')})})});
  $$('.fig img',view).forEach(function(im){if(im.complete)im.classList.add('ld');else im.addEventListener('load',function(){im.classList.add('ld')},{once:true})});
  if(kind==='prj'){
    view.onclick=function(e){
      var b=e.target.closest('.pano-btn');if(b){e.stopPropagation();openLB(data,+b.dataset.i);return}
      var f=e.target.closest('.fig');if(f)openLB(data,+f.dataset.i);
    };
    $$('.pano',view).forEach(panorama);
  }else view.onclick=null;
}

/* ---------- 360 panorama ---------- */
var panoIO=new IntersectionObserver(function(es){es.forEach(function(e){var el=e.target;el._vis=e.isIntersecting;if(e.isIntersecting&&!el._init){el._init=1;el.style.backgroundImage='url('+el.dataset.src+')'}})},{rootMargin:'200px'});
function panorama(el){
  panoIO.observe(el);var x=0,v=-.35,drag=false,lx=0,auto=true,ar=+el.dataset.ar;
  var bh=0;function w(){var h=Math.max(el.clientHeight*1.25,el.clientWidth/ar*1.18);if(h!==bh){bh=h;el.style.backgroundSize='auto '+h.toFixed(0)+'px'}return h*ar}
  el.addEventListener('pointerdown',function(e){if(e.target.closest('.pano-btn'))return;drag=true;auto=false;lx=e.clientX;v=0;el.classList.add('drag','moved');el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',function(e){if(!drag)return;var d=e.clientX-lx;lx=e.clientX;x+=d;v=d});
  function up(){if(!drag)return;drag=false;el.classList.remove('drag')}
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  (function f(){if(!el.isConnected)return;if(el._vis){if(!drag){if(auto)x+=v;else{x+=v;v*=.95}}var W=w();if(W)x=((x%W)+W)%W-W;el.style.backgroundPosition=x.toFixed(1)+'px 50%'}requestAnimationFrame(f)})();
}

/* ---------- lightbox ---------- */
var lb=$('#lb'),lbI=$('#lbI'),lbP=null,lbX=0;
function openLB(p,i){lbP=p;lbX=i;showLB(true);lb.classList.add('on');stopScroll();$('.lb-x',lb).focus()}
function showLB(first){var g=lbP.g[lbX];$('#lbT').textContent=lbP.t+' · '+g[3];$('#lbC').textContent=g[4];$('#lbN').textContent=pd(lbX+1)+' / '+pd(lbP.g.length);
  var s=src(lbP.s,g[0]);if(first){lbI.src=s;lbI.alt=lbP.t+': '+g[4];return}
  lbI.classList.add('out');var im=new Image();im.src=s;var done=function(){setTimeout(function(){lbI.src=s;lbI.alt=lbP.t+': '+g[4];lbI.classList.remove('out')},200)};im.decode?im.decode().then(done,done):(im.onload=done);
  [1,-1].forEach(function(d){var n=lbP.g[(lbX+d+lbP.g.length)%lbP.g.length];(new Image()).src=src(lbP.s,n[0])});}
function navLB(d){lbX=(lbX+d+lbP.g.length)%lbP.g.length;showLB()}
function closeLB(){lb.classList.remove('on');startScroll()}
$('.lb-x',lb).onclick=closeLB;$('.lb-prev',lb).onclick=function(){navLB(-1)};$('.lb-next',lb).onclick=function(){navLB(1)};
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-stage'))closeLB()});
addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLB();if(e.key==='ArrowRight')navLB(1);if(e.key==='ArrowLeft')navLB(-1)});
var sx=null;$('.lb-stage',lb).addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
$('.lb-stage',lb).addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)navLB(d<0?1:-1);sx=null});

/* ---------- magnifier cursor ---------- */
if(FINE){
  root.classList.add('mc');
  var cu=$('#cur'),lens=$('.cur-lens',cu),lab=$('span',lens),mx=-200,my=-200,cx=-200,cy=-200,zimg=null,Z=2.3;
  addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;mx=e.clientX;my=e.clientY;cu.classList.add('on')},{passive:true});
  document.addEventListener('mouseleave',function(){cu.classList.remove('on')});
  addEventListener('pointerdown',function(){cu.classList.add('press')});addEventListener('pointerup',function(){cu.classList.remove('press')});
  document.addEventListener('pointerover',function(e){
    var t=e.target;if(!t.closest)return;
    var z=t.closest('.fig img,.lb-stage img'),l=t.closest('[data-cur]'),k=t.closest('a,button,label,input,textarea,select');
    var dk=t.closest('[data-dark],.vm,.foot,.mq,#lb,#curtain');
    zimg=z;cu.classList.toggle('zm',!!z);cu.classList.toggle('lk',!z&&!!l);cu.classList.toggle('dn',!z&&!l&&!!k);cu.classList.toggle('dk',!!dk);
    if(z){lens.style.backgroundImage='url('+(z.currentSrc||z.src).replace('/t/','/')+')';lab.textContent=''}else{lens.style.backgroundImage='none';lab.textContent=l?l.dataset.cur:''}
  });
  (function f(){cx+=(mx-cx)*.32;cy+=(my-cy)*.32;cu.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0)';
    if(zimg){var b=zimg.getBoundingClientRect(),R=95;lens.style.backgroundSize=(b.width*Z)+'px '+(b.height*Z)+'px';lens.style.backgroundPosition=(R-(cx-b.left)*Z)+'px '+(R-(cy-b.top)*Z)+'px'}
    requestAnimationFrame(f)})();
}

/* ---------- entrance gate ---------- */
var gate=$('#gate'),r0=parse();
function enter(){body.classList.add('entered');count($('.hero'));observe(document)}
if(r0.v!=='home'||r0.anchor||!gate){if(gate)gate.remove();enter();route(true)}
else{
  route(true);stopScroll();
  var gb=$('#gateBtn');setTimeout(function(){try{gb.focus({preventScroll:true})}catch(e){}},300);
  var going=false;
  gb.addEventListener('click',function(){
    if(going)return;going=true;gate.classList.add('go');
    if(RM){gate.remove();startScroll();enter();return}
    var b=$('img',gb).getBoundingClientRect(),cx=b.left+b.width*.5442,cy=b.top+b.height*.3692,rr=b.width*.2454;
    var far=Math.hypot(Math.max(cx,innerWidth-cx),Math.max(cy,innerHeight-cy)),S=far/rr*1.08;
    gate.style.transformOrigin=cx+'px '+cy+'px';
    var bg=document.createElement('div');bg.style.cssText='position:fixed;inset:0;z-index:1490;background:#1c1617 url(assets/img/site/hero.jpg) center/cover;transform:scale(1.35);will-change:transform,clip-path';
    gate.parentNode.insertBefore(bg,gate);
    var T1=800,T2=1250,t0=performance.now();
    (function f(t){
      var e=t-t0,rad,sc=1;
      if(e<T1){rad=rr*eio(e/T1)}else{rad=rr;sc=Math.pow(S,ein(Math.min(1,(e-T1)/T2)))}
      var m='radial-gradient(circle at '+cx+'px '+cy+'px, transparent '+rad.toFixed(2)+'px, #000 '+(rad+1).toFixed(2)+'px)';
      gate.style.webkitMaskImage=m;gate.style.maskImage=m;gate.style.transform='scale('+sc.toFixed(4)+')';
      bg.style.transform='scale('+(1.35-.35*eio(Math.min(1,e/(T1+T2)))).toFixed(4)+')';
      if(e<T1+T2)requestAnimationFrame(f);else land();
    })(t0);
    function land(){
      gate.remove();startScroll();enter();
      var hp=$('#heroPic').getBoundingClientRect(),W=innerWidth,H=innerHeight;
      bg.style.transition='clip-path 1.3s cubic-bezier(.76,0,.24,1),opacity .5s 1.15s';
      bg.style.clipPath='inset(0 0 0 0)';void bg.offsetWidth;
      bg.style.clipPath='inset('+hp.top+'px '+(W-hp.right)+'px '+(H-hp.bottom)+'px '+hp.left+'px)';bg.style.opacity='0';
      setTimeout(function(){bg.remove()},1800);
    }
  });
}
onScroll();
})();
