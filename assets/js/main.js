
document.addEventListener("DOMContentLoaded",()=>{
 const root=document.documentElement;
 const saved=localStorage.getItem("bloghub-theme"); if(saved) root.dataset.theme=saved;
 document.querySelectorAll("[data-theme-toggle]").forEach(b=>b.addEventListener("click",()=>{let t=root.dataset.theme==="dark"?"light":"dark";root.dataset.theme=t;localStorage.setItem("bloghub-theme",t)}));
 const bar=document.querySelector(".progress"), top=document.querySelector(".backtop");
 window.addEventListener("scroll",()=>{let h=document.documentElement.scrollHeight-innerHeight; if(bar)bar.style.width=(scrollY/h*100)+"%";if(top)top.style.display=scrollY>500?"grid":"none";});
 if(top)top.onclick=()=>scrollTo({top:0,behavior:"smooth"});
 document.querySelectorAll("form[data-demo]").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();alert("Thanks! This static prototype does not submit data to a server.")}));
 document.querySelectorAll("[data-password]").forEach(btn=>btn.addEventListener("click",()=>{let i=document.querySelector(btn.dataset.password);if(i)i.type=i.type==="password"?"text":"password"}));
 document.querySelectorAll("[data-like]").forEach(b=>b.addEventListener("click",()=>{b.classList.toggle("active");b.innerHTML=b.classList.contains("active")?"♥ Liked":"♡ Like"}));
 document.querySelectorAll("[data-follow]").forEach(b=>b.addEventListener("click",()=>{b.classList.toggle("active");b.textContent=b.classList.contains("active")?"Following":"Follow"}));
 document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href)}catch(e){} b.textContent="Copied ✓";setTimeout(()=>b.textContent="Copy link",1500)}));
 const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
});
