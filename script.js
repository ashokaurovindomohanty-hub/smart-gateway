const halo = document.querySelector('.halo');
const gate = document.querySelector('.gate');
halo.style.cursor="pointer";
halo.innerHTML="<span style='color:cyan;display:flex;align-items:center;justify-content:center;height:100%;font-weight:bold;letter-spacing:2px'>EMPIRE GATEWAY</span>";
halo.addEventListener('click',()=>{
 gate.style.transition="all 1s ease";
 gate.style.boxShadow="0 0 100px gold, 0 0 200px cyan";
 gate.style.transform="scale(1.1)";
 gate.style.background="black";
 gate.style.display="flex";
 gate.style.flexDirection="column";
 gate.style.alignItems="center";
 gate.style.justifyContent="center";
 let n=1;
 gate.innerHTML=`<div style='color:gold;font-size:24px;letter-spacing:2px'>WELCOME TO EMPIRE</div><div id='countCircle' style='margin-top:15px;width:70px;height:70px;border-radius:50%;border:3px solid gold;background:rgba(255,215,0,0.15);box-shadow:0 0 20px gold;display:flex;align-items:center;justify-content:center;color:gold;font-size:42px;font-weight:bold;text-shadow:0 0 10px gold'>${n}</div>`;
 let timer=setInterval(()=>{
  n++;
  if(n<=5) document.getElementById('countCircle').innerHTML=n;
  else { clearInterval(timer); location.href='dashboard.html'; }
 },1000);
});
