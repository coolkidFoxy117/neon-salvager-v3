
const c=document.getElementById('game'),x=c.getContext('2d');
function r(){c.width=innerWidth;c.height=innerHeight}r();onresize=r;
let p={x:200,y:200},score=0;
function loop(){
requestAnimationFrame(loop);
x.fillStyle='black';x.fillRect(0,0,c.width,c.height);
x.fillStyle='cyan';x.beginPath();x.arc(p.x,p.y,15,0,7);x.fill();
document.getElementById('score').textContent=Math.floor(score++/10);
}
c.addEventListener('touchmove',e=>{p.x=e.touches[0].clientX;p.y=e.touches[0].clientY;});
loop();
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js');}
