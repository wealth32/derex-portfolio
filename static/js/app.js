const loader=document.getElementById("loader");
const pct=document.getElementById("loaderPct");
if(loader && pct){
  let n=0;
  const loading=setInterval(()=>{
    n+=Math.floor(Math.random()*14)+5;
    if(n>=100){n=100;clearInterval(loading);setTimeout(()=>{loader.style.opacity="0";loader.style.visibility="hidden"},350)}
    pct.textContent=n+"%";
  },90);
}

const glow=document.querySelector(".cursor-glow");
window.addEventListener("pointermove",e=>{
  glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";
});

const nav=document.querySelector(".nav"), toggle=document.querySelector(".nav-toggle");
toggle.addEventListener("click",()=>nav.classList.toggle("open"));
document.querySelectorAll("#navMenu a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible")}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const counters=document.querySelectorAll("[data-count]");
const countObserver=new IntersectionObserver(entries=>{
 entries.forEach(entry=>{
  if(!entry.isIntersecting)return;
  const el=entry.target,max=Number(el.dataset.count);let value=0;
  const step=Math.max(1,Math.ceil(max/35));
  const timer=setInterval(()=>{value+=step;if(value>=max){value=max;clearInterval(timer)}el.textContent=value+(max===100?"%":"+")},28);
  countObserver.unobserve(el);
 });
},{threshold:.7});
counters.forEach(x=>countObserver.observe(x));

const canvas=document.getElementById("space"),ctx=canvas.getContext("2d");
let stars=[],W,H;
function resize(){W=canvas.width=innerWidth*devicePixelRatio;H=canvas.height=innerHeight*devicePixelRatio;canvas.style.width=innerWidth+"px";canvas.style.height=innerHeight+"px";stars=Array.from({length:Math.min(180,Math.floor(innerWidth/6))},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.5+.2,v:Math.random()*.35+.08}))}
function draw(){ctx.clearRect(0,0,W,H);ctx.fillStyle="rgba(255,255,255,.55)";for(const s of stars){s.y+=s.v*devicePixelRatio;if(s.y>H)s.y=0;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()}requestAnimationFrame(draw)}
resize();addEventListener("resize",resize);draw();

const contactForm=document.getElementById("contactForm");
if(contactForm){
  contactForm.addEventListener("submit",async e=>{
    e.preventDefault();
    const submitButton=contactForm.querySelector("button[type='submit']");
    const status=document.getElementById("formStatus");
    const payload={
      name:document.getElementById("name").value.trim(),
      email:document.getElementById("email").value.trim(),
      message:document.getElementById("message").value.trim()
    };

    submitButton.disabled=true;
    submitButton.textContent="TRANSMITTING...";
    if(status){status.textContent="";status.className="form-status";}

    try{
      const response=await fetch("/api/contact",{
        method:"POST",
        headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify(payload)
      });
      const result=await response.json();
      if(!response.ok) throw new Error(result.error || "Unable to send message.");

      if(status){status.textContent="MESSAGE RECEIVED BY THE LOCAL SERVER.";status.className="form-status success";}
      contactForm.reset();
    }catch(error){
      if(status){status.textContent=error.message || "Unable to send message. Please try again.";status.className="form-status error";}
    }finally{
      submitButton.disabled=false;
      submitButton.textContent="TRANSMIT MESSAGE ↗";
    }
  });
}

document.querySelectorAll("#navMenu a").forEach(a=>{
  if(a.getAttribute("href")===location.pathname.split("/").pop()) a.classList.add("page-nav-active");
});
