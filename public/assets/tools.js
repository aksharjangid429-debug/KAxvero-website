(()=>{
 const q=id=>document.getElementById(id)
 const buttons=[...document.querySelectorAll('[data-index]')]
 const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(n)
 const plans=[
 ['Gross pay before deductions','Monthly salary ÷ salary divisor × payable days, plus overtime hours × hourly rate.',[['Monthly salary',30000],['Salary divisor (days)',30,1,31],['Payable days',29.5,0,31],['Overtime hours',2],['Hourly OT rate',150]],([s,d,n,h,r])=>s*n/d+h*r],
 ['Overtime pay','Overtime hours × your applicable hourly overtime rate.',[['Overtime hours',8],['OT rate per hour',150]],([h,r])=>h*r],
 ['Monthly take-home','Gross earnings less employee contributions, tax and other deductions.',[['Gross earnings',40000],['Employee PF',1800],['Employee ESI',0],['Tax withheld',1000],['Other deductions',500]],([g,...ds])=>g-ds.reduce((a,b)=>a+b,0)],
 ['Annual cost to company','Monthly gross and monthly employer costs × 12, plus annual bonus and other annual costs.',[['Monthly gross',40000],['Employer costs per month',2000],['Annual bonus',15000],['Other annual costs',0]],([g,c,b,o])=>(g+c)*12+b+o],
 ['Monthly PF amount','Eligible PF wage × contribution rate. Enter the wage after any applicable cap. This estimates one contribution only.',[['Eligible PF wage',15000],['Contribution rate (%)',12,0,100]],([w,r])=>w*r/100],
 ['Monthly ESI amount','ESI wage × contribution rate, before statutory rounding. Use the rate for the contribution you want to estimate.',[['Eligible ESI wage',18000],['Contribution rate (%)',0.75,0,100]],([w,r])=>w*r/100],
 ['Indicative gratuity','Monthly wage × gratuity days per year ÷ wage divisor × eligible years. Enter eligible service after applicable rounding. Estimate excludes statutory caps.',[['Last monthly basic + DA',30000],['Eligible years',6,0,100],['Gratuity days per year',15,0,31],['Wage divisor',26,1,31]],([w,y,d,n])=>w*d*y/n],
 ['Sample net pay','Basic pay, allowances and overtime less total deductions.',[['Employee','Sample employee'],['Pay period','July 2026'],['Basic pay',25000],['Allowances',5000],['Overtime',1200],['Deductions',1800]],([,,b,a,o,d])=>b+a+o-d]
 ]
 let current,inputs
 function update(){
  const [title,method,fields,calc]=plans[current]
  const data=inputs.map(i=>i.type==='number'?i.valueAsNumber:i.value.trim())
  const bad=inputs.find(i=>!i.validity.valid||!i.value.trim())
  let error=bad?'Check '+bad.labels[0].textContent.toLowerCase()+' and its allowed range.':''
  if(!error&&current===0&&data[2]>data[1])error='Payable days exceed the divisor. Enter additional work as overtime for this estimate.'
  const result=calc(data)
  if(!error&&result<0)error='Deductions exceed earnings. Check the amounts.'
  q('value').textContent=error?'—':money(result)
  q('method').textContent=error||method
  q('print').hidden=!!error||current!==7
  q('receipt').replaceChildren()
  if(!error&&current===7)fields.forEach(([label],i)=>{
    const row=document.createElement('div'),v=document.createElement('b')
    v.textContent=i<2?data[i]:money(data[i])
    row.append(label,v)
    q('receipt').append(row)
  })
 }
 function show(idx){
  current=idx
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)))
  q('calcTitle').textContent=buttons[idx].textContent
  q('resultTitle').textContent=plans[idx][0]
  q('fields').replaceChildren()
  inputs=plans[idx][2].map(([name,value,min=0,max=1e9])=>{
   const label=document.createElement('label'),box=document.createElement('input')
   if(typeof value==='number')Object.assign(box,{type:'number',min,max,step:'any',inputMode:'decimal'})
   else box.maxLength=55
   box.required=true
   box.value=value
   box.oninput=update
   label.append(name,box)
   q('fields').append(label)
   return box
  })
  update()
 }
 const load=()=>show(/^#tool[0-7]$/.test(location.hash)?Number(location.hash.slice(-1)):0)
 buttons.forEach((b,i)=>b.onclick=()=>{if(i!==current)location.hash='tool'+i})
 window.addEventListener('hashchange',load)
 q('reset').onclick=()=>show(current)
 q('print').onclick=()=>window.print()
 load()
})()
