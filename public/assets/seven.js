(()=>{
 const groups=[...document.querySelectorAll('.drop button')]
 function closeExcept(active){
  for(const b of groups)if(b!==active){
   b.setAttribute('aria-expanded','false')
   b.nextElementSibling.hidden=true
  }
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('.drop button')
  closeExcept(b)
  if(!b)return
  const open=b.nextElementSibling.hidden
  b.nextElementSibling.hidden=!open
  b.setAttribute('aria-expanded',String(open))
 })
 document.addEventListener('focusin',e=>closeExcept(e.target.closest('.drop')?.querySelector('button')))
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return
  const open=groups.find(b=>!b.nextElementSibling.hidden)
  closeExcept()
  if(open)(matchMedia('(max-width:850px)').matches?document.querySelector('.menu'):open).focus()
 })
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 if(reduced.matches)return
 const counter=document.querySelector('[data-counter]')
 if(counter){
  const start=performance.now()
  function tick(t){
   const progress=Math.min(1,Math.max(0,(t-start)/1150))
   counter.textContent='₹'+Math.round(+counter.dataset.counter*(1-(1-progress)**3)).toLocaleString('en-IN')
   if(progress<1)requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
 }
 if(matchMedia('(hover:hover)').matches)for(const btn of document.querySelectorAll('.hero .btn')){
  btn.onpointermove=e=>{
   const r=btn.getBoundingClientRect()
   btn.style.translate=(e.clientX-r.left-r.width/2)*.045+'px '+(e.clientY-r.top-r.height/2)*.09+'px'
  }
  btn.onpointerleave=()=>btn.style.translate=''
 }
 for(const d of document.querySelectorAll('main details'))d.addEventListener('toggle',()=>{
  if(d.open&&d.children[1])d.children[1].animate([{opacity:0,translate:'0 -5px'},{opacity:1,translate:'0 0'}],{duration:240})
 })
})()
document.querySelectorAll('[data-step]').forEach(link=>{
 link.onclick=()=>document.querySelector('[aria-controls="screen-'+link.dataset.step+'"]').click()
})
