(function(){
  var nav=document.querySelector('.nav');
  if(nav)addEventListener('scroll',function(){nav.classList.toggle('is-s',scrollY>10)},{passive:true});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(n){io.observe(n)});
  function count(el){var t=+el.dataset.count,s=el.dataset.suf||'',d=1100,t0=performance.now();
    (function f(n){var p=Math.min((n-t0)/d,1);el.textContent=Math.round(t*p).toLocaleString('en-US')+s;if(p<1)requestAnimationFrame(f)})(t0)}
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);co.unobserve(e.target)}})},{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(function(n){co.observe(n)});
  document.querySelectorAll('[data-t]').forEach(function(list){
    var btns=list.querySelectorAll('[data-k]'),box=document.querySelector(list.dataset.t);
    btns.forEach(function(b){b.addEventListener('click',function(){
      btns.forEach(function(x){x.classList.toggle('is-on',x===b);x.setAttribute('aria-selected',x===b)});
      box.querySelectorAll('[data-p]').forEach(function(p){p.hidden=p.dataset.p!==b.dataset.k})})})});
  document.querySelectorAll('.acc details').forEach(function(d){d.addEventListener('toggle',function(){
    if(d.open)document.querySelectorAll('.acc details').forEach(function(o){if(o!==d)o.open=false})})});
  var m=document.querySelector('.burger'),nl=document.querySelector('.nav__links');
  if(m&&nl)m.addEventListener('click',function(){nl.classList.toggle('open')});
})();
(function(){
  var grid=document.getElementById('grid');if(!grid)return;
  var cards=[].slice.call(grid.children),fb=document.querySelectorAll('[data-f]'),so=document.getElementById('sort'),cur='all';
  function render(){var list=cards.filter(function(c){return cur==='all'||c.dataset.c===cur});
    var v=so.value;if(v==='lo')list.sort(function(a,b){return a.dataset.p-b.dataset.p});else if(v==='hi')list.sort(function(a,b){return b.dataset.p-a.dataset.p});else list.sort(function(a,b){return a.dataset.i-b.dataset.i});
    cards.forEach(function(c){c.hidden=list.indexOf(c)<0});list.forEach(function(c){grid.appendChild(c)});
    document.getElementById('cnt').textContent=list.length+' pieces'}
  fb.forEach(function(b){b.addEventListener('click',function(){cur=b.dataset.f;fb.forEach(function(x){x.classList.toggle('is-on',x===b)});render()})});
  so.addEventListener('change',render);render();
  var items={},dr=document.getElementById('drawer'),bd=document.getElementById('bd');
  function fmt(n){return 'Rp '+n.toLocaleString('en-US')}
  function draw(){var ul=document.getElementById('lines'),keys=Object.keys(items),tot=0,q=0;ul.innerHTML='';
    keys.forEach(function(k){var it=items[k];tot+=it.p*it.q;q+=it.q;var li=document.createElement('li');
      li.innerHTML='<span><b></b><small></small></span><span class="qty"><button aria-label="Less">-</button><i></i><button aria-label="More">+</button></span>';
      li.querySelector('b').textContent=it.n;li.querySelector('small').textContent=fmt(it.p);li.querySelector('i').textContent=it.q;
      var bt=li.querySelectorAll('button');bt[0].onclick=function(){it.q--;if(it.q<1)delete items[k];draw()};bt[1].onclick=function(){it.q++;draw()};ul.appendChild(li)});
    document.getElementById('empty').hidden=keys.length>0;document.getElementById('total').textContent=fmt(tot);
    document.querySelectorAll('.cartn').forEach(function(n){n.textContent=q;n.hidden=!q})}
  function open(o){dr.classList.toggle('open',o);bd.classList.toggle('open',o);dr.setAttribute('aria-hidden',!o)}
  document.querySelectorAll('[data-add]').forEach(function(b){b.addEventListener('click',function(){
    var c=b.closest('[data-n]'),k=c.dataset.n;items[k]=items[k]||{n:k,p:+c.dataset.p,q:0};items[k].q++;draw();open(true)})});
  document.querySelectorAll('[data-cart]').forEach(function(b){b.addEventListener('click',function(){open(true)})});
  document.getElementById('close').addEventListener('click',function(){open(false)});bd.addEventListener('click',function(){open(false)});
  addEventListener('keydown',function(e){if(e.key==='Escape')open(false)});draw();
})();
