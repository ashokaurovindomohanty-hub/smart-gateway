const halo = document.querySelector('.halo');
const gate = document.querySelector('.gate');
halo.addEventListener('click', () => {
  gate.style.transition = "all 1s ease";
  gate.style.boxShadow = "0 0 80px gold, 0 0 150px #00ffff";
  gate.style.transform = "scale(1.1)";
  gate.innerHTML = "<h2 style='color:gold; text-align:center; margin-top:180px;'>GATE OPENED</h2>";
});
halo.style.cursor = "pointer";
