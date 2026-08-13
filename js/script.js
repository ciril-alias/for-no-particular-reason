document.addEventListener("DOMContentLoaded",()=>{
  const loading=document.querySelector("#loading"),bar=document.querySelector("#loadBar"),num=document.querySelector("#loadNumber");
  let p=0;
  const timer=setInterval(()=>{
    p+=4;
    if(p>=100){p=100;clearInterval(timer);setTimeout(()=>loading?.classList.add("done"),250)}
    if(bar) bar.style.width=p+"%";
    if(num) num.textContent=String(p).padStart(3,"0");
  },35);

  const links=[...document.querySelectorAll("nav a")];
  const sections=[...document.querySelectorAll("main section[id]")];
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){
      links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id));
    }
  }),{threshold:.3});
  sections.forEach(s=>io.observe(s));

  document.querySelectorAll(".card-action").forEach(btn=>{
    btn.addEventListener("click",()=>document.querySelector(btn.dataset.target)?.scrollIntoView({behavior:"smooth"}));
  });

  const audio=document.querySelector("#backgroundAudio");
  const music=document.querySelector("#musicButton");
  const progress=document.querySelector(".progress i");
  let playing=false;

  async function startMusic(){
    if(!audio || !audio.paused) return;
    try{
      await audio.play();
      playing=true;
      if(music) music.textContent="Ⅱ";
    }catch(e){}
  }
  function stopMusic(){
    if(!audio)return;
    audio.pause(); playing=false;
    if(music) music.textContent="▶";
  }
  window.addEventListener("load",()=>startMusic());
  document.addEventListener("pointerdown",()=>{if(!playing)startMusic()},{once:true});
  document.addEventListener("keydown",()=>{if(!playing)startMusic()},{once:true});
  music?.addEventListener("click",e=>{
    e.stopPropagation();
    if(audio?.paused)startMusic();else stopMusic();
  });
  audio?.addEventListener("timeupdate",()=>{
    if(audio.duration&&progress)progress.style.width=(audio.currentTime/audio.duration*100)+"%";
  });

  const input=document.querySelector("#thoughtInput"),save=document.querySelector("#saveThought"),msg=document.querySelector("#savedMessage");
  save?.addEventListener("click",()=>{
    const v=input.value.trim();
    if(!v){msg.textContent="Write something first :)";return}
    localStorage.setItem("littleThought",v);
    msg.textContent="Saved. It can stay here for a while. ♡";
    input.value="";
  });

  const stored=localStorage.getItem("littleThought");
  if(stored&&input) input.placeholder="You left a thought here before. Add another one…";

  document.querySelector("#readLines")?.addEventListener("click",()=>{
    const note=document.querySelector("#quietNote");
    note?.classList.toggle("reveal");
    const b=document.querySelector("#readLines");
    if(b)b.textContent=note?.classList.contains("reveal")?"okay, that's enough ↙":"Read between the lines ↗";
  });

  const modal=document.querySelector("#assetModal"), modalImage=document.querySelector("#assetModalImage"), modalCaption=document.querySelector("#assetModalCaption");
  const closeModal=()=>{modal?.classList.remove("show");modal?.setAttribute("aria-hidden","true")};
  document.querySelectorAll("[data-image]").forEach(btn=>{
    btn.addEventListener("click",()=>{
      if(!modal||!modalImage)return;
      modalImage.src=btn.dataset.image;
      modalImage.alt=btn.querySelector("img")?.alt||"";
      if(modalCaption)modalCaption.textContent=btn.dataset.caption||"";
      modal.classList.add("show");modal.setAttribute("aria-hidden","false");
    });
  });
  document.querySelector("#assetModalClose")?.addEventListener("click",closeModal);
  document.querySelector(".asset-modal-backdrop")?.addEventListener("click",closeModal);
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

  const playground=document.querySelector(".playground"),shapes=document.querySelectorAll(".drag-shape");
  shapes.forEach(s=>{
    let drag=false,ox=0,oy=0;
    s.addEventListener("pointerdown",e=>{
      drag=true;const r=s.getBoundingClientRect();ox=e.clientX-r.left;oy=e.clientY-r.top;
      s.setPointerCapture?.(e.pointerId);s.style.transition="none";
    });
    s.addEventListener("pointermove",e=>{
      if(!drag||!playground)return;
      const r=playground.getBoundingClientRect();
      let x=e.clientX-r.left-ox,y=e.clientY-r.top-oy;
      x=Math.max(0,Math.min(x,r.width-s.offsetWidth));y=Math.max(0,Math.min(y,r.height-s.offsetHeight));
      s.style.left=x+"px";s.style.top=y+"px";s.style.right="auto";s.style.bottom="auto";
    });
    ["pointerup","pointercancel"].forEach(ev=>s.addEventListener(ev,()=>{drag=false;s.style.transition=""}));
  });

  document.querySelector("#restart")?.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
});
