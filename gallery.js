const photos=[
 [1,'Лес в лучах солнца',1],[8,'Заснеженные ели',2],[6,'Валуны и галька',3],
 [15,'Горная долина',1],[16,'Дом в зимнем лесу',2],[17,'Берёза и молодые сосны',3],
 [2,'Открытая поляна',1],[3,'Ручей в лесу',1],[4,'Лесная тропа',1],
 [5,'На опушке',1],[7,'Вид на долину',1],[9,'Свет сквозь ветви',2],
 [10,'Зимний туман',2],[11,'Солнечный склон',1],[12,'Снег на скалах',2],
 [13,'Брёвна у ручья',3],[14,'Каменистый склон',3],[18,'Лес на закате',1],
 [19,'Ветки и хвоя',3],[20,'Трава у ручья',3],[21,'Лес в снегу',2]
]
const el=id=>document.getElementById(id)
let filtered=photos, shown=0, current=0
const viewer=el('viewer'),pictures=el('pictures'),more=el('more')
function expand(){
 const stop=Math.min(shown+6,filtered.length)
 while(shown<stop){
  const index=shown++, [id,label]=filtered[index]
  const b=document.createElement('button')
  b.innerHTML='<img loading="lazy" width="1200" height="675" alt="" src="valley/'+id+'.jpg"><span>'+label+'</span>'
  b.onclick=()=>{showPhoto(index);viewer.showModal()}
  pictures.append(b)
 }
 more.hidden=shown===filtered.length
 more.textContent='Показать ещё '+Math.min(6,filtered.length-shown)+' · '+shown+' из '+filtered.length
}
function showPhoto(i){
 current=(i+filtered.length)%filtered.length
 const [id,label]=filtered[current]
 el('full').src='valley/'+id+'.jpg'
 el('full').alt=label
 el('desc').textContent='Valley Forest · '+label+' · '+(current+1)+' / '+filtered.length
}
document.querySelectorAll('#filters button').forEach((btn,n)=>btn.onclick=()=>{
 document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
 filtered=n?photos.filter(p=>p[2]===n):photos
 pictures.replaceChildren();shown=0;expand()
})
more.onclick=expand
el('exit').onclick=()=>viewer.close()
el('backPic').onclick=()=>showPhoto(current-1)
el('nextPic').onclick=()=>showPhoto(current+1)
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')showPhoto(current-1);if(e.key==='ArrowRight')showPhoto(current+1)}
let startX=0
el('full').ontouchstart=e=>startX=e.touches[0].clientX
el('full').ontouchend=e=>{const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>55)showPhoto(current-Math.sign(d))}
el('slider').oninput=e=>e.target.parentElement.style.setProperty('--pos',e.target.value+'%')
expand()
