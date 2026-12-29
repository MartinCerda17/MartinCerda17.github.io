const modal=document.getElementById('note')
document.getElementById('about').onclick=()=>modal.showModal()
modal.addEventListener('click',e=>{
 if(e.target.closest('a'))modal.close()
 if(e.target===modal){
  const b=modal.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()
 }
})
if(location.protocol==='file:'){
 for(const link of document.querySelectorAll('[data-dest]')){
  if(link.dataset.dest==='meridiano'){link.href='https://martincerda17.github.io/meridiano/'+link.hash;continue}
  link.href='../../'+(location.pathname.includes('MuseoDeMundos-v2')?'Mesozoico-v2':'Mesozoico')+'/docs/index.html'+link.hash
 }
}
const canvas=document.getElementById('sky'),ctx=canvas.getContext('2d')
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let seed=17,stars=[]
const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
function draw(t=0){
 const w=innerWidth,h=innerHeight
 ctx.clearRect(0,0,w,h)
 ctx.fillStyle='#ffeabe'
 for(const [x,y,a,r] of stars){
  ctx.globalAlpha=.16+.52*a*(.73+.27*Math.sin(t*.0013+12*x))
  ctx.beginPath();ctx.arc(x*w,y*h,r,0,Math.PI*2);ctx.fill()
 }
 ctx.globalAlpha=1
}
function layout(){
 const d=Math.min(2,devicePixelRatio)
 canvas.width=innerWidth*d;canvas.height=innerHeight*d
 canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px'
 ctx.setTransform(d,0,0,d,0,0)
 seed=17
 stars=Array.from({length:Math.floor(innerHeight*innerWidth/4300)},()=>[rnd(),rnd(),rnd(),.28+rnd()*.91])
 draw()
}
layout()
addEventListener('resize',layout)
setInterval(()=>{if(!reduce.matches&&!document.hidden)draw(performance.now())},110)
