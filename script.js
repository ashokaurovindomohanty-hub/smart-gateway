const halo = document.querySelector('.halo');
const gate = document.querySelector('.gate');
halo.style.cursor="pointer";
halo.innerHTML="<span style='color:cyan;display:flex;align-items:center;justify-content:center;height:100%;font-weight:bold;letter-spacing:2px'>EMPIRE GATEWAY</span>";
halo.addEventListener('click',()=>{
 gate.style.transition="all 1s ease";
 gate.style.boxShadow="0 0 100px gold, 0 0 200px cyan";
 gate.style.transform="scale(1.1)";
 gate.style.background="black";
 gate.style.color="gold";
 gate.style.display="flex";
 gate.style.alignItems="center";
 gate.style.justifyContent="center";
 gate.style.fontSize="24px";
 let n=1;
 gate.innerHTML="WELCOME TO EMPIRE - "+n;
 let timer=setInterval(()=>{
  n++;
  if(n<=5) gate.innerHTML="WELCOME TO EMPIRE - "+n;
  else { clearInterval(timer); location.href='dashboard.html'; }
 },1000);
});
