let field = 0;
function ignite(){
  document.getElementById('fission').innerText = "CRITICAL";
  setTimeout(()=>{
    document.getElementById('fusion').innerText = "BURNING";
    let i = setInterval(()=>{
      field += 5;
      document.getElementById('field').innerText = field+"%";
      if(field>=100) clearInterval(i);
    },200);
  },1000);
}
