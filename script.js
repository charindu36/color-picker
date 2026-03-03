const color=document.getElementById("color");
const colorValue=document.getElementById("colorValue");

color.addEventListener("input",()=>{
    document.body.style.backgroundColor=color.value;
    colorValue.textContent=color.value;
})