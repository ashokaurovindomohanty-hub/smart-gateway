const halo = document.querySelector('.halo');
const gate = document.querySelector('.gate');
halo.style.cursor="pointer";
halo.addEventListener('click',()=>{
 gate.style.transition="all 1s ease";
 gate.style.boxShadow="0 0 100px gold, 0 0 200px cyan";
 gate.style.transform="scale(1.2)";
 gate.innerHTML="<h2 style='color:gold;text-align:center;margin-top:150px;text-shadow:0 0 20px gold;'>GATE OPENED<br><span style='font-size:14px;color:cyan'>Welcome to your Empire</span></h2>";
 document.body.style.background="radial-gradient(circle, #0a2a5a, #050a1e)";
});

