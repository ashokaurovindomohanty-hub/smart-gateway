let field=0, intv, gctx=document.getElementById('graph').getContext('2d'), x=0;
function draw(v){ gctx.fillStyle='#7ef9ff'; gctx.fillRect(x,120-v,2,2); x=(x+2)%600; if(x==0) gctx.clearRect(0,0,600,120); }
function ignite(){
 field=0; 
 document.getElementById('fission').innerText='CRITICAL';
 document.getElementById('fission').style.color='#ff3b3b';
 let flux=0, temp=0;
 clearInterval(intv);
 intv=setInterval(()=>{
  field=Math.min(100, field+2); flux+=120; temp=Math.min(150, temp+3);
  document.getElementById('field').innerText=field+'%';
  document.getElementById('flux').innerText=flux;
  document.getElementById('temp').innerText=temp;
  document.getElementById('fusion').innerText=field>30?'BURNING':'IGNITING';
  document.getElementById('power').innerText=Math.floor(field*12.5);
  document.getElementById('f-bar').style.width=field+'%';
  document.getElementById('c-bar').style.width=field+'%';
  document.getElementById('u-bar').style.width=(temp/1.5)+'%';
  draw(field);
  if(field>=100) clearInterval(intv);
 },150);
}
function shutdown(){
 clearInterval(intv); field=0;
 document.getElementById('fission').innerText='OFF';
 document.getElementById('fusion').innerText='IDLE';
 document.getElementById('field').innerText='0%';
 document.getElementById('flux').innerText='0';
 document.getElementById('temp').innerText='0';
 document.getElementById('power').innerText='0';
 document.querySelectorAll('.bar div').forEach(b=>b.style.width='0%');
 gctx.clearRect(0,0,600,120); x=0;
 document.getElementById('fission').style.color='#7ef9ff';
}
