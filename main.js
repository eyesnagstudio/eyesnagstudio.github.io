
(function(){
 var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 var $=function(i){return document.getElementById(i)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
 var head=document.querySelector('header'),menu=document.querySelector('.menu');
 function shut(){head.classList.remove('open');menu.setAttribute('aria-expanded','false')}
 menu.addEventListener('click',function(){var o=head.classList.toggle('open');menu.setAttribute('aria-expanded',o?'true':'false')});
 all('.links a').forEach(function(a){a.addEventListener('click',shut)});
 addEventListener('keydown',function(e){if(e.key==='Escape')shut()});

 // things rise in as they are reached
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  all('.rv').forEach(function(e){io.observe(e)});
 }else all('.rv').forEach(function(e){e.classList.add('in')});

 // the big line lights up word by word
 var big=all('.say-big');
 big.forEach(function(p){
  var y=(p.getAttribute('data-yellow')||'').split(' ');
  p.innerHTML=p.textContent.trim().split(/\s+/).map(function(w){return '<span'+(y.indexOf(w)>-1?' class="y"':'')+'>'+w+'</span>'}).join(' ');
 });
 function light(){
  big.forEach(function(p){
   var r=p.getBoundingClientRect();if(!r.height)return;
   var k=still?1:Math.max(0,Math.min(1,(innerHeight*.88-r.top)/(r.height+innerHeight*.3)));
   var s=p.children,n=Math.round(k*s.length);
   for(var i=0;i<s.length;i++)s[i].classList.toggle('lit',i<n);
  });
 }
 addEventListener('scroll',light,{passive:true});addEventListener('resize',light);addEventListener('hashchange',function(){setTimeout(light,50)});light();

 // the hanging eye leans toward the pointer
 if(!still){
  var eye=all('.hang img');
  addEventListener('pointermove',function(e){
   var x=(e.clientX/innerWidth-.5)*-18,y=(e.clientY/innerHeight-.5)*-10;
   eye.forEach(function(i){i.style.setProperty('--mx',x.toFixed(1)+'px');i.style.setProperty('--my',y.toFixed(1)+'px')});
  },{passive:true});
  var pupils=all('.wm .pu');
  addEventListener('pointermove',function(ev){
   pupils.forEach(function(c){
    var r=c.ownerSVGElement.getBoundingClientRect(),dx=ev.clientX-(r.left+r.width/2),dy=ev.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1;
    c.style.transform='translate('+(dx/d*9-5).toFixed(1)+'px,'+(Math.max(-1,dy/d)*3).toFixed(1)+'px)';
   });
  },{passive:true});
 }

 // the quick test
 var picks=all('[data-pick]'),say=$('say');
 var answer={a:'Fair enough. It is true, but every caf\u00e9 can say it. The other one talks about your 4 pm, which is the part you actually feel.',
  b:'Good eye. Both sell the same coffee, but only this one talks about your afternoon. Finding that sentence is our job.'};
 picks.forEach(function(p){p.addEventListener('click',function(){
  picks.forEach(function(o){o.setAttribute('aria-pressed',o===p?'true':'false')});
  p.parentNode.classList.add('done');say.hidden=false;say.querySelector('p').textContent=answer[p.getAttribute('data-pick')];
 })});

 // tap a sample to see it big
 var box=$('box');
 if(box){
  var img=box.querySelector('img'),cap=box.querySelector('p');
  all('.shot').forEach(function(s){s.addEventListener('click',function(){
   var i=s.querySelector('img'),c=s.parentNode.querySelector('p');
   img.src=i.src;img.alt=i.alt;cap.textContent=c?c.textContent:'';
   if(box.showModal)box.showModal();
  })});
  box.addEventListener('click',function(e){if(e.target!==img&&e.target!==cap)box.close()});
 }

 // enquiry goes to WhatsApp
 var f=$('f'),send=$('send');
 if(f){
  var val=function(id){return $(id).value.trim()};
  var build=function(){
   var lines=['Hi, I found your website.'];
   if(val('name'))lines.push('Name: '+val('name'));
   if(val('biz'))lines.push('Business: '+val('biz'));
   lines.push('I need: '+val('need'));
   if(val('msg'))lines.push(val('msg'));
   send.href='https://wa.me/923256866851?text='+encodeURIComponent(lines.join('\n'));
  };
  f.addEventListener('input',build);f.addEventListener('change',build);
  f.addEventListener('submit',function(e){e.preventDefault()});
  send.addEventListener('click',build);build();
 }

 var share=$('share');
 if(share){
  var here=/claude/.test(location.hostname)?'https://www.instagram.com/eyesnagstudio/':new URL('./',location.href).href;
  share.href='https://wa.me/?text='+encodeURIComponent('Have a look at this ad studio: '+here);
 }
})();
