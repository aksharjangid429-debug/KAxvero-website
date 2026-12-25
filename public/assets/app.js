const menu=document.querySelector('.menu'),nav=document.querySelector('nav')
function toggle(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',String(open))
}
document.addEventListener('click',event=>{if(!event.target.closest('.drop button'))toggle(menu.contains(event.target)&&!nav.classList.contains('open'))})
document.addEventListener('keydown',e=>{if(e.key==='Escape') toggle(false)})
document.querySelectorAll('[data-open]').forEach(button=>button.onclick=()=>document.getElementById(button.dataset.open).showModal())
document.querySelectorAll('.legal-close').forEach(button=>{
 button.setAttribute('aria-label','Close')
 button.onclick=()=>button.closest('dialog').close()
})
document.querySelectorAll('.legal-modal').forEach(dialog=>{
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
})
const form=document.querySelector('form')
if(form){
 document.querySelectorAll('[data-plan]').forEach(link=>link.onclick=()=>{
  const box=form.elements.message
  form.elements.topic.value='Business Website Development'
  if(!box.value||box.value===box.dataset.template){
   box.value=box.dataset.template='I’m interested in the '+link.dataset.plan+' website package. '
  }
 })
 const output=form.querySelector('output')
 const copyBtn=form.querySelector('.copy-msg')
 const formatMessage=()=>{
  const {name,email,message,topic}=Object.fromEntries(new FormData(form))
  return {subject:'KAxvero - '+topic,body:name+' ('+email+')\n\n'+message}
 }
 if(copyBtn){
  copyBtn.onclick=async()=>{
   if(!form.reportValidity())return
   const {subject,body}=formatMessage()
   const text=`To: kaxvero@gmail.com\nSubject: ${subject}\n\n${body}`
   try{
    await navigator.clipboard.writeText(text)
    output.textContent='Message copied. Paste it into your email app and send to kaxvero@gmail.com.'
   }catch{
    output.textContent='Could not copy automatically. Please email kaxvero@gmail.com directly.'
   }
  }
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const {subject,body}=formatMessage()
  location.href='mailto:kaxvero@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
  output.textContent='If no email app opens, click “Copy message” and email kaxvero@gmail.com.'
 }
}
async function installer(link){
 for(const url of ['/api/latest-release','https://api.github.com/repos/aksharjangid429-debug/A.K.-Payroll/releases/latest']){
  try{
   const response=await fetch(url,{signal:AbortSignal.timeout(4500)})
   if(!response.ok)continue
   const release=await response.json()
   const asset=release.assets.find(a=>/\.(exe|msi)$/i.test(a.name))||release.assets.find(a=>/\.zip$/i.test(a.name))
   if(!asset?.browser_download_url.startsWith('https://github.com/aksharjangid429-debug/A.K.-Payroll/releases/download/'))continue
   link.href=asset.browser_download_url
   document.querySelector('.version').textContent='64-bit · '+release.tag_name
   return
  }catch{}
 }
}
const link=document.querySelector('.download')
if(link)installer(link)
document.querySelector('footer time').textContent=new Date().getFullYear()
document.querySelectorAll('[data-topic]').forEach(a=>a.onclick=()=>form.elements.topic.value=a.dataset.topic)
const ticker=document.querySelector('.ticker')
if(ticker){
 const button=ticker.querySelector('button')
 button.onclick=()=>{
  const paused=ticker.classList.toggle('paused')
  button.textContent=paused?'▶':'Ⅱ'
  button.setAttribute('aria-label',(paused?'Play':'Pause')+' product ticker')
 }
}
const motion=matchMedia('(prefers-reduced-motion: no-preference)')
if(motion.matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const item of entries)if(item.isIntersecting){
   const el=item.target
   observer.unobserve(el)
   if(!motion.matches)continue
   el.animate([{opacity:.2,transform:'translateY(18px) rotateX(-5deg)'},{opacity:1,transform:'none'}],{duration:540,easing:'ease-out',delay:Math.min(3,Array.from(el.parentNode.children).indexOf(el))*45,fill:'backwards'})
  }
 })
 document.querySelectorAll('main h2,article,.service,.project,.steps b,.columns>div').forEach(el=>observer.observe(el))
 if(matchMedia('(hover:hover)').matches){
  document.querySelectorAll('.service,.project,.wd-price-card').forEach(card=>{
   card.onpointermove=e=>{
    if(!motion.matches)return
    const r=card.getBoundingClientRect()
    card.style.transform='perspective(900px) translateY(-4px) rotateX('+(0.5-(e.clientY-r.top)/r.height)*6+'deg) rotateY('+((e.clientX-r.left)/r.width-.5)*7+'deg)'
   }
   card.onpointerleave=()=>card.style.removeProperty('transform')
  })
 }
}
const zoom=document.querySelector('#zoom')
if(zoom){
 const choices=[...document.querySelectorAll('.choices button')]
 const screens=[...document.querySelectorAll('.walk')]
 function showScreen(index){
  index=(index+screens.length)%screens.length
  screens.forEach((screen,i)=>{
   const isHidden=i!==index
   screen.hidden=isHidden
   if(!isHidden){
    const img=screen.querySelector('img')
    if(img)img.loading='eager'
   }
   choices[i].setAttribute('aria-pressed',String(!isHidden))
  })
 }
 choices.forEach((btn,i)=>btn.onclick=()=>showScreen(i))
 screens.forEach((screen,i)=>{
  for(const dir of ['previous','next']){
   screen.querySelector('.'+dir).onclick=()=>{
    showScreen(i+(dir==='next'?1:-1))
    const current=document.querySelector('.walk:not([hidden])')
    current.querySelector('.'+dir).focus({preventScroll:true})
    current.scrollIntoView({block:'nearest'})
   }
  }
 })
 document.querySelectorAll('.shot').forEach(link=>link.onclick=e=>{
  if(e.ctrlKey||e.metaKey||!zoom.showModal)return
  e.preventDefault()
  const image=zoom.querySelector('img')
  image.src=link.href
  image.alt=link.querySelector('img').alt
  zoom.showModal()
  zoom.querySelector('.pan').scrollTo(0,0)
 })
 zoom.querySelector('button').onclick=()=>zoom.close()
 zoom.onclick=e=>{if(e.target===zoom)zoom.close()}
}
