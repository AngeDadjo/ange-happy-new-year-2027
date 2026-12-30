const params=new URLSearchParams(location.search);
const clean=v=>(v||"").trim().replace(/[<>]/g,"").slice(0,70);
const name=clean(params.get("nom")||params.get("name"));
const customMessage=clean(params.get("message"));
const intro=document.getElementById("intro"), countdown=document.getElementById("countdown"), reveal=document.getElementById("reveal");
const countNumber=document.getElementById("countNumber"), canvas=document.getElementById("fireworks"), ctx=canvas.getContext("2d");
document.getElementById("introCopy").textContent=name?`${name}, une belle surprise t'attend pour 2027.`:"Prêt(e) à découvrir tes vœux pour 2027 ?";
document.getElementById("recipientTitle").textContent=name?`Une merveilleuse année à toi, ${name} !`:"Une merveilleuse année à toi !";
document.getElementById("wishText").textContent=customMessage||"Que cette nouvelle année t'apporte la santé, la paix du cœur, la joie et la force de réaliser tes projets. Que chaque jour soit une occasion d'apprendre, d'avancer et de partager de beaux moments avec ceux qui te sont chers. Je te souhaite une année remplie de belles opportunités, de réussite et de bénédictions. Bonne et heureuse année 2027 !";
let timers=[],particles=[],raf=null,lastLaunch=0;
function resize(){const d=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*d;canvas.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0)}addEventListener("resize",resize);resize();
function burst(x,y){const colors=["#f5d98f","#fff2c6","#d6a64e","#dce9ff","#f2b6a8"];for(let i=0;i<58;i++){const a=Math.random()*Math.PI*2,s=1.2+Math.random()*4.2;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:70+Math.random()*20,max:90,color:colors[Math.floor(Math.random()*colors.length)],size:1+Math.random()*2})}}
function fireworks(t){ctx.clearRect(0,0,innerWidth,innerHeight);if(t-lastLaunch>650&&particles.length<500){burst(innerWidth*(.18+Math.random()*.64),innerHeight*(.12+Math.random()*.45));lastLaunch=t}particles=particles.filter(p=>p.life>0);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;raf=requestAnimationFrame(fireworks)}
function clearTimers(){timers.forEach(clearTimeout);timers=[]}
function start(){clearTimers();intro.hidden=true;reveal.hidden=true;countdown.hidden=false;let n=3;countNumber.textContent=n;function tick(){n--;if(n>0){countNumber.textContent=n;timers.push(setTimeout(tick,900))}else{countdown.hidden=true;reveal.hidden=false;burst(innerWidth/2,innerHeight*.25);if(!raf)raf=requestAnimationFrame(fireworks)}}timers.push(setTimeout(tick,900))}
function replay(){clearTimers();particles=[];ctx.clearRect(0,0,innerWidth,innerHeight);if(raf)cancelAnimationFrame(raf);raf=null;reveal.hidden=true;countdown.hidden=true;intro.hidden=false}
document.getElementById("startButton").addEventListener("click",start);document.getElementById("replayButton").addEventListener("click",replay);