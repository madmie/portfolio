document.addEventListener('DOMContentLoaded', () => {
  /* Loading */
  const loading = document.getElementById('loading-screen');
  setTimeout(() => loading.style.display='none',1500);

  /* Theme Toggle */
  const themeToggle = document.getElementById('theme-toggle-desktop');
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('theme-dark');
    document.body.classList.toggle('theme-light');
  });

  /* Smooth Reveal */
  const revealElements = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
      if(el.getBoundingClientRect().top < windowHeight-100) el.classList.add('visible');
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  /* Counters */
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    let count = 0;
    const updateCounter = () => {
      const increment = target / 100;
      count += increment;
      if(count<target){counter.innerText=Math.ceil(count); requestAnimationFrame(updateCounter);}
      else counter.innerText=target;
    };
    updateCounter();
  });

  /* Clock */
  const clockEl = document.getElementById('clock');
  const updateClock = () => {clockEl.textContent=new Date().toLocaleTimeString();}
  setInterval(updateClock,1000);
  updateClock();

  /* Project Modal */
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalImg = document.getElementById('modal-img');
  const modalDesc = document.getElementById('modal-desc');
  const closeModal = document.getElementById('close-modal');

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      modal.classList.add('active');
      modalTitle.textContent = card.dataset.title;
      modalDesc.textContent = card.dataset.desc;
      modalImg.src = card.dataset.img;
    });
  });
  closeModal.addEventListener('click', ()=>modal.classList.remove('active'));
  modal.addEventListener('click', e=>{if(e.target===modal) modal.classList.remove('active');});

  /* Ripple effect */
  const buttons = document.querySelectorAll('.ripple');
  buttons.forEach(btn=>{
    btn.addEventListener('click', function(e){
      const circle=document.createElement('span');
      circle.classList.add('ripple-effect');
      this.appendChild(circle);
      const d=Math.max(this.clientWidth,this.clientHeight);
      circle.style.width=circle.style.height=d+'px';
      circle.style.left=e.clientX-this.offsetLeft-d/2+'px';
      circle.style.top=e.clientY-this.offsetTop-d/2+'px';
      setTimeout(()=>circle.remove(),600);
    });
  });

  /* Footer Year */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Floating Particles */
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particlesArray;
  canvas.width=window.innerWidth;
  canvas.height=window.innerHeight;

  class Particle {
    constructor(x,y,size,speedX,speedY){this.x=x;this.y=y;this.size=size;this.speedX=speedX;this.speedY=speedY;}
    update(){this.x+=this.speedX; this.y+=this.speedY; if(this.x>canvas.width||this.x<0)this.speedX*=-1; if(this.y>canvas.height||this.y<0)this.speedY*=-1;}
    draw(){ctx.fillStyle='rgba(255,255,255,0.2)'; ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,Math.PI*2); ctx.fill();}
  }

  const initParticles=()=>{
    particlesArray=[];
    const count=Math.floor((canvas.width*canvas.height)/8000);
    for(let i=0;i<count;i++){
      const size=Math.random()*3+1;
      const x=Math.random()*canvas.width;
      const y=Math.random()*canvas.height;
      const speedX=(Math.random()-0.5)/1.5;
      const speedY=(Math.random()-0.5)/1.5;
      particlesArray.push(new Particle(x,y,size,speedX,speedY));
    }
  }

  const animateParticles=()=>{
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particlesArray.forEach(p=>{p.update(); p.draw();});
    requestAnimationFrame(animateParticles);
  }

  initParticles();
  animateParticles();
  window.addEventListener('resize', ()=>{
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
    initParticles();
  });

  /* Smooth scroll for nav */
  document.querySelectorAll('.nav-links a').forEach(link=>{
    link.addEventListener('click', e=>{
      e.preventDefault();
      document.querySelector(link.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
  });
});
