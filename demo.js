// Pytanie na probe. Nic nie jest zapisywane ani wysylane.
(function(){
var box=document.getElementById('demo'),turn=box.querySelector('.turn'),head=box.querySelector('h2'),area=box.querySelector('.opts'),i=0,a=null;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;e.textContent=x;return e}
function btn(x,f,c){var b=el('button',c||'',x);b.type='button';b.addEventListener('click',f);return b}
function ask(second,focus){
  box.classList.toggle('b',second);turn.textContent=second?D.pass:D.first;head.textContent=D.q[i][0];area.className='opts';area.textContent='';
  D.q[i][1].forEach(function(o,n){area.appendChild(btn(o,function(){if(second)show(n);else{a=n;ask(true,true)}}))});
  if(focus)area.firstChild.focus({preventScroll:true})}
function show(n){
  var o=D.q[i][1],r=el('div','res','');r.appendChild(el('span','',o[a]));r.appendChild(el('span','',o[n]));
  turn.textContent='';area.className='';area.textContent='';area.appendChild(r);area.appendChild(el('p','ver2',a===n?D.same:D.diff));
  var b=btn(D.next,function(){i=(i+1)%D.q.length;a=null;ask(false,true)},'go');area.appendChild(b);b.focus({preventScroll:true})}
ask(false);
document.addEventListener('click',function(e){var d=document.querySelector('.lang');if(d.open&&!d.contains(e.target))d.open=false});
})();
