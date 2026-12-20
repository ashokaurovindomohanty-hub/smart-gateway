function forge(){
 let mw = localStorage.getItem('nexusMW')||0;
 document.getElementById('in').innerText=mw;
 if(mw<1000) return alert("Insufficient NEXUS power — ignite core to 100% first!");
 let w=0; let i=setInterval(()=>{
  w+=5; document.getElementById('blade').style.width=w+"%";
  document.getElementById('ft').innerText= w*300;
  if(w>=100) clearInterval(i);
 },100);
}
setInterval(()=>{document.getElementById('in').innerText=localStorage.getItem('nexusMW')||0},1000);
