window.addEventListener("load",()=>{

document.getElementById("loader").style.display="none";

});

const darkBtn=document.getElementById("darkMode");

darkBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});