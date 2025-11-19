
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

function resize(){ canvas.width=innerWidth; canvas.height=innerHeight; }
resize(); addEventListener("resize",resize);

let y = canvas.height/2, vy = 0, gravity=0.3, lift=-6;

canvas.addEventListener("touchstart",()=>{ vy = lift; });

function loop(){
  vy += gravity;
  y += vy;
  if(y<0)y=0;
  if(y>canvas.height)y=canvas.height;

  ctx.fillStyle="black"; ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="lime"; ctx.beginPath();
  ctx.arc(100,y,20,0,Math.PI*2);
  ctx.fill();

  requestAnimationFrame(loop);
}
loop();
