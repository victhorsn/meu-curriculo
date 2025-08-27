// Menu toggle mobile
const menuToggle = document.getElementById("menu-toggle");
const menuItems = document.getElementById("menu-items");
menuToggle.addEventListener("click", ()=>{ menuItems.classList.toggle("show"); });

// Scroll menu e destaque do link ativo
const menu = document.querySelector(".menu");
const links = document.querySelectorAll(".menu a");
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", ()=>{
  if(window.scrollY>50) menu.classList.add("scrolled");
  else menu.classList.remove("scrolled");

  let len = sections.length;
  while(--len && window.scrollY + 150 < sections[len].offsetTop){}
  links.forEach(link=>link.classList.remove("active"));
  links[len].classList.add("active");
});

// Typing effect
function typeText(elementId, text, speed=50){
  const el = document.getElementById(elementId);
  let i = 0;
  el.textContent = "";
  function type(){ 
    if(i<text.length){ el.textContent += text.charAt(i); i++; setTimeout(type, speed); }
  }
  type();
}

document.addEventListener("DOMContentLoaded", ()=>{
  typeText("typed-name", "Victhor Guilherme");
  typeText("typed-title", "Desenvolvedor Back-End | Futuro Engenheiro de Software");
  typeText("typed-about", "Tenho 17 anos, estudo Engenharia de Software e estou focado em me tornar um desenvolvedor back-end Java. Sou apaixonado por tecnologia, programação e busco sempre evoluir em minhas habilidades.");
});
