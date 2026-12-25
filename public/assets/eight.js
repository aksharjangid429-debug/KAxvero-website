(()=>{
 const bar=document.querySelector('.alert')
 const close=bar?.querySelector('button')
 if(close)close.onclick=()=>bar.remove()
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 if(!reduce.matches){
  document.querySelectorAll('.counts b').forEach(el=>{
   const node=el.firstChild, end=Number(node?.data)
   if(!node||!Number.isFinite(end))return
   const start=performance.now()
   const draw=t=>{
    const n=Math.min(1,Math.max(0,(t-start)/950))
    node.data=String(Math.round(end*(1-(1-n)**3)))
    if(n<1)requestAnimationFrame(draw)
   }
   requestAnimationFrame(draw)
  })
 }
})()
