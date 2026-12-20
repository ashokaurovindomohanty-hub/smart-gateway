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
  localStorage.setItem('nexusMW', Math.floor(field*12.5));
  draw(field);
  if(field>=100) clearInterval(intv);
if(field>=100){
 clearInterval(intv);
 let logs = JSON.parse(localStorage.getItem('nexusLogs')||'[]');
 logs.push({time:new Date().toISOString(), mw:1250, temp:150});
 localStorage.setItem('nexusLogs', JSON.stringify(logs));
}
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
let audio, osc;
function startHum(){
 audio = new (window.AudioContext||window.webkitAudioContext)();
 osc = audio.createOscillator(); let gain=audio.createGain();
 osc.frequency.value=60; gain.gain.value=0.05;
 osc.connect(gain); gain.connect(audio.destination); osc.start();
}
function stopHum(){ if(osc){osc.stop(); audio.close();} }
function alertCheck(){
 if(field>85 && field<100) document.body.style.boxShadow="0 0 30px gold inset";
 else if(field==100) {document.body.style.boxShadow="0 0 40px #00ff88 inset"; if(navigator.vibrate) navigator.vibrate(200);}
 else document.body.style.boxShadow="none";
}
// hook into ignite/shutdown
const _ignite=ignite; ignite=()=>{ startHum(); _ignite(); let a=setInterval(()=>{alertCheck(); if(field>=100) clearInterval(a)},150);}
const _shutdown=shutdown; shutdown=()=>{ stopHum(); document.body.style.boxShadow="none"; _shutdown();}
