document.addEventListener("DOMContentLoaded",()=>{
  const loader=document.querySelector("#preloader");
  const finish=()=>loader.classList.add("done");
  setTimeout(finish,1450);
  document.querySelector("#year").textContent=new Date().getFullYear();

  const menu=document.querySelector("#indexPanel");
  document.querySelector("#menuButton").addEventListener("click",()=>{
    menu.classList.add("open");
    document.querySelector("#menuButton").setAttribute("aria-expanded","true");
  });
  const close=()=>{
    menu.classList.remove("open");
    document.querySelector("#menuButton").setAttribute("aria-expanded","false");
  };
  document.querySelector("#closeIndex").addEventListener("click",close);
  menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));

  // Pointer follows the cursor on desktop.
  const dot=document.querySelector("#cursorDot");
  if(matchMedia("(pointer:fine)").matches){
    addEventListener("pointermove",e=>{
      dot.style.left=e.clientX+"px";
      dot.style.top=e.clientY+"px";
    },{passive:true});
  }

  // Accordion practice list.
  document.querySelectorAll(".practice-toggle").forEach(button=>{
    button.addEventListener("click",()=>{
      const row=button.closest(".practice-row");
      const active=row.classList.toggle("active");
      button.setAttribute("aria-expanded",String(active));
      button.querySelector("b").textContent=active?"×":"＋";
    });
  });

  // Intersection-based entrance animations. Core effects work without GSAP.
  const revealTargets=document.querySelectorAll(".section-meta,.intro-left h2,.intro-right,.practice-head,.practice-row,.projects-heading,.project,.notes-layout,.contact-body");
  revealTargets.forEach(el=>el.classList.add("will-reveal"));
  if("IntersectionObserver" in window){
    const io=new IntersectionObserver((entries,observer)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.12});
    revealTargets.forEach(el=>io.observe(el));
  }else revealTargets.forEach(el=>el.classList.add("revealed"));

  // Subtle pointer tilt on project art; no library needed.
  if(matchMedia("(pointer:fine)").matches){
    document.querySelectorAll(".project-art").forEach(card=>{
      card.addEventListener("pointermove",e=>{
        const r=card.getBoundingClientRect();
        const x=(e.clientX-r.left)/r.width-.5;
        const y=(e.clientY-r.top)/r.height-.5;
        card.style.transform=`perspective(900px) rotateX(${-y*3}deg) rotateY(${x*3}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave",()=>card.style.transform="");
    });
  }

  // Scroll progress accent at the top edge.
  const progress=document.createElement("div");
  progress.className="reading-progress";
  document.body.appendChild(progress);
  const update=()=>{
    const max=document.documentElement.scrollHeight-innerHeight;
    progress.style.transform=`scaleX(${max>0?scrollY/max:0})`;
  };
  addEventListener("scroll",update,{passive:true});
  update();
});