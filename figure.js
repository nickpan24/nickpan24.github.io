function draw(ctx,phase){
 const {sin,cos,PI}=Math, paths=[];
 for(let j=0;j<78;j++){
   let a=2*PI*j/78, points=[];
   for(let i=0;i<=650;i++){
     let t=i*2*PI/650,u=3*t+phase,v=2*t+.32;
     let r=147+63*cos(u)+43*cos(a+2*t);
     let z=74*sin(u)+43*sin(a+2*t);
     let x=r*cos(v),y=r*sin(v);
     points.push([310+x*1.13,220+y*.73+z*.49,z*.8-y*.6]);
   }
   for(let i=0;i<650;i+=10)paths.push([points[i+5][2],points.slice(i,i+11)])
 }
 paths.sort((a,b)=>a[0]-b[0]);
 ctx.clearRect(0,0,620,440);
 ctx.lineWidth=.87;
 for(let [z,p] of paths){
   let k=Math.min(1,Math.max(0,(z+80)/210));
   ctx.strokeStyle='rgba('+Math.round(77+157*k)+','+Math.round(47+28*k)+','+Math.round(48-33*k)+',.76)';
   ctx.beginPath();ctx.moveTo(...p[0]);for(let i=1;i<p.length;i++)ctx.lineTo(...p[i]);ctx.stroke();
 }
}
// controls
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),slider=document.querySelector('input'),play=document.querySelector('#play');
ctx.scale(2,2);
let phase=Number(slider.value),running=false,last=0;
function render(){
 draw(ctx,phase*Math.PI/180);
 slider.value=Math.round(phase);
 document.querySelector('output').textContent=slider.value+'°';
}
function tick(now){
 if(!running)return;
 if(now-last>=50){phase=(phase+Math.min(100,now-last)*.018)%360;last=now;render()}
 requestAnimationFrame(tick);
}
function animate(on){
 running=on;
 play.setAttribute('aria-label',on?'Pause animation':'Play animation');
 play.textContent=on?'Ⅱ':'▶';
 if(on){last=performance.now();requestAnimationFrame(tick)}
}
play.onclick=()=>animate(!running);
slider.oninput=()=>{animate(false);phase=Number(slider.value);render()};
render();
document.querySelector('#menu').onclick=function(){
 let open=document.querySelector('nav').classList.toggle('open');
 this.setAttribute('aria-expanded',open);this.textContent=open?'Close':'Menu'
};
document.querySelector('nav').onclick=()=>{if(document.querySelector('nav.open'))document.querySelector('#menu').click()};
