/* =====================================================================
   Utility helpers
   ===================================================================== */
   /* --- MULTI-DIRECTION SCROLL REVEAL --- */
const revealElems = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");

const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
},{threshold:0.18});

revealElems.forEach(el => revealObserver.observe(el));



function $(sel, ctx=document) { return ctx.querySelector(sel) }
function $all(sel, ctx=document) { return Array.from(ctx.querySelectorAll(sel)) }
const supports = { intersectionObserver: 'IntersectionObserver' in window };

/* ---------------------------------------------------------------------
   Smooth scroll for quick actions
   --------------------------------------------------------------------- */
document.getElementById('seeProjectsBtn')?.addEventListener('click', () => {
  document.getElementById('projects').scrollIntoView({behavior:'smooth'});
});
document.getElementById('contactBtn')?.addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({behavior:'smooth'});
});

/* ---------------------------------------------------------------------
   Tiny typed intro (no external lib)
   --------------------------------------------------------------------- */
(function typedIntro(){
  const el = document.getElementById('typedLead');
  if (!el) return;
  const phrases = [
    'Specializing in Java Backend Development with Spring Boot.',
    'Building robust and scalable enterprise applications.',
    'Open to Software Development opportunities.'
  ];
  let p=0, i=0, forward=true, charIndex=0;
  function tick() {
    const text = phrases[p];
    el.textContent = text.slice(0, charIndex);
    if (forward) {
      charIndex++;
      if (charIndex>text.length) { forward=false; setTimeout(tick,900); return; }
    } else {
      charIndex--;
      if (charIndex<0) { forward=true; p=(p+1)%phrases.length; setTimeout(tick,200); return; }
    }
    setTimeout(tick, 40 + Math.random()*20);
  }
  tick();
})();

/* ---------------------------------------------------------------------
   Scroll reveal for cards / projects
   --------------------------------------------------------------------- */
if (supports.intersectionObserver) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('fade-in');
        io.unobserve(e.target);
      }
    });
  }, {threshold: 0.12});
  $all('.project, .card, .hero-card').forEach(el => io.observe(el));
} else {
  // fallback
  $all('.project, .card, .hero-card').forEach(el => el.classList.add('fade-in'));
}

/* ---------------------------------------------------------------------
   Skill bar animations on reveal
   --------------------------------------------------------------------- */
if (supports.intersectionObserver) {
  const bars = $all('.skill-bar');
  const barIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const i = e.target.querySelector('i');
        if (i && !i.dataset.animated) {
          // value set inline earlier (e.g. style width in percent)
          i.dataset.animated = '1';
          const w = i.style.width || '60%';
          setTimeout(()=> { i.style.width = w; }, 120);
        }
        barIO.unobserve(e.target);
      }
    });
  }, {threshold:0.2});
  bars.forEach(b => {
    // set fallback width if not present
    const inner = b.querySelector('i');
    if (!inner) {
      const iEl = document.createElement('i');
      b.appendChild(iEl);
      iEl.style.width = '60%';
    }
    barIO.observe(b);
  });
}

/* ---------------------------------------------------------------------
   CV download (creates a simple text CV and triggers download)
   --------------------------------------------------------------------- */
async function downloadCV(){
  const btn = document.getElementById('cvBtn');
  if (!btn) return;
  const original = btn.textContent;
  btn.textContent = 'Preparing...';
  btn.disabled = true;

  await new Promise(r => setTimeout(r,600));

  const resume = [
    'Ajay Yadav',
    'MCA Student, Lovely Professional University',
    'Email: ajay77bhai77@gmail.com',
    'Phone: +91 62638 60659',
    '',
    'Skills: Java, Spring Boot, Data Structures & Algorithms, MySQL, React',
    '',
    'Core Expertise:',
    '• Backend Development with Spring Boot',
    '• RESTful API Design & Implementation',
    '• Database Design & ORM (JPA/Hibernate)',
    '• Frontend Development with React',
    '',
    'Projects:',
    '• IoT Digital Clock (ESP32)',
    '• Enterprise Java Applications',
    '',
    'Education:',
    'MCA — Lovely Professional University (2025-2027)',
  ].join('\n');

  const blob = new Blob([resume], {type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Ajay_Yadav_Resume.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  btn.textContent = original;
  btn.disabled = false;
}

/* ---------------------------------------------------------------------
   Contact handler (opens mail client) and small animation
   --------------------------------------------------------------------- */
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  const formStatus = document.getElementById('formStatus');

  if (!name || !email || !subject || !message) {
    formStatus.textContent = 'Please complete all fields';
    setTimeout(()=> formStatus.textContent = '', 3000);
    return;
  }

  formStatus.textContent = 'Opening mail client...';

  // small animation: pulse submit button
  const btn = document.querySelector('.contact-form .btn');
  if (btn) {
    btn.animate([{transform:'scale(1)'},{transform:'scale(.96)'},{transform:'scale(1)'}], {duration:380,easing:'ease-in-out'});
  }

  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:ajay77bhai77@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
}

/* ---------------------------------------------------------------------
   Accessibility: close modal on ESC
   --------------------------------------------------------------------- */
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape') {
    closeDemoModal();
  }
});

/* ---------------------------------------------------------------------
   Small interactive touches: hover tilt effect for project cards
   --------------------------------------------------------------------- */
$all('.project').forEach(card => {
  card.addEventListener('mousemove', function(e){
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = -y * 5; const ry = x * 7;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
  });
  card.addEventListener('mouseleave', function(){ card.style.transform = ''; });
});

/* ---------------------------------------------------------------------
   Tiny particle background using canvas (decorative in container background)
   Non-critical: simple dots with slow movement
   --------------------------------------------------------------------- */
(function initParticles(){
  const canvas = document.createElement('canvas');
  canvas.style.position='absolute';
  canvas.style.left='0';
  canvas.style.top='0';
  canvas.style.width='100%';
  canvas.style.height='100%';
  canvas.style.zIndex='-1';
  canvas.style.pointerEvents='none';
  document.querySelector('.container').prepend(canvas);
  const ctx = canvas.getContext('2d');
  let w=canvas.width=canvas.offsetWidth, h=canvas.height=canvas.offsetHeight;
  window.addEventListener('resize', ()=> { w=canvas.width=canvas.offsetWidth; h=canvas.height=canvas.offsetHeight; });

  const dots = Array.from({length: Math.max(12, Math.round(w*h/80000))}).map(()=>({
    x: Math.random()*w, y: Math.random()*h,
    r: 0.8 + Math.random()*1.8,
    vx: (Math.random()-0.5)*0.2, vy: (Math.random()-0.5)*0.2,
    alpha: 0.15 + Math.random()*0.25
  }));
  function frame(){
    ctx.clearRect(0,0,w,h);
    for (const d of dots){
      d.x += d.vx; d.y += d.vy;
      if (d.x<0||d.x>w) d.vx*=-1;
      if (d.y<0||d.y>h) d.vy*=-1;
      ctx.beginPath();
      ctx.fillStyle = `rgba(2,132,199,${d.alpha})`;
      ctx.arc(d.x,d.y,d.r,0,Math.PI*2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  frame();
})();

/* ---------------------------------------------------------------------
   Theme initialization and toggle
   --------------------------------------------------------------------- */
(function themeInit(){
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');

  function applyTheme(t){
    if(t === 'light') root.setAttribute('data-theme','light');
    else root.removeAttribute('data-theme');
    // update icon color for contrast
    if(icon) icon.style.color = (t === 'light') ? '#06202b' : '#eaf6ff';
    localStorage.setItem('portfolio-theme', t);
  }

  // determine initial theme: saved -> system -> dark
  const saved = localStorage.getItem('portfolio-theme');
  if(saved){
    applyTheme(saved);
  } else {
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(prefersLight ? 'light' : 'dark');
  }

  toggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    // small feedback animation
    toggle.animate([{transform:'scale(1)'},{transform:'scale(.96)'},{transform:'scale(1)'}],{duration:200});
  });
})();

/* ---------------------------------------------------------------------
   End of main script
   --------------------------------------------------------------------- */