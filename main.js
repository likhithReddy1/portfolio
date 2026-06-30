/* ============================================
   SAI LIKHITH REDDY — PORTFOLIO SCRIPTS
   Vanilla JS only — no frameworks/libraries
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  (function preloader(){
    const pre = document.getElementById('preloader');
    const fill = document.getElementById('preloaderFill');
    const text = document.getElementById('preloaderText');
    const lines = ['booting interface…', 'loading profile…', 'establishing link…'];
    let li = 0, ci = 0, pct = 0;

    function typeLine(){
      if(li >= lines.length){ return; }
      const line = lines[li];
      if(ci <= line.length){
        text.textContent = line.slice(0, ci);
        ci++;
        setTimeout(typeLine, 28);
      } else {
        li++; ci = 0;
        setTimeout(typeLine, 220);
      }
    }
    typeLine();

    const barTimer = setInterval(() => {
      pct += Math.random()*18;
      if(pct >= 100){ pct = 100; clearInterval(barTimer); }
      fill.style.width = pct + '%';
    }, 160);

    window.addEventListener('load', () => {
      setTimeout(() => { pre.classList.add('is-hidden'); }, 700);
    });
    // failsafe
    setTimeout(() => pre.classList.add('is-hidden'), 3500);
  })();

  /* ---------- Header scroll state + mobile nav ---------- */
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
    updateScrollProgress();
  }, { passive:true });

  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open);
  });
  navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('is-open'));
  });

  /* ---------- Scroll progress bar ---------- */
  const progressEl = document.getElementById('scrollProgress');
  function updateScrollProgress(){
    const h = document.documentElement;
    const scrolled = (h.scrollTop || document.body.scrollTop);
    const height = h.scrollHeight - h.clientHeight;
    progressEl.style.width = height > 0 ? (scrolled/height*100) + '%' : '0%';
  }

  /* ---------- Cursor glow (desktop only) ---------- */
  const glow = document.getElementById('cursorGlow');
  if(window.matchMedia('(hover:hover)').matches){
    window.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      glow.classList.add('is-active');
    });
    window.addEventListener('mouseleave', () => glow.classList.remove('is-active'));
  }

  /* ---------- Back to top ---------- */
  document.getElementById('toTop').addEventListener('click', () => {
    window.scrollTo({ top:0, behavior:'smooth' });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    '.about-card, .stat-card, .skill-card, .cert-card, .project-card, .edu-item, .exp-card, .tool-chip, .achieve-card, .faq-item'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.12 });
  revealTargets.forEach(el => io.observe(el));

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('.stat-num');
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      let current = 0;
      const duration = 1400;
      const start = performance.now();
      function tick(now){
        const progress = Math.min((now-start)/duration, 1);
        current = target * progress;
        el.textContent = current.toFixed(decimals);
        if(progress < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(decimals);
      }
      requestAnimationFrame(tick);
      counterIO.unobserve(el);
    });
  }, { threshold:0.4 });
  counters.forEach(c => counterIO.observe(c));

  /* ---------- Hero role typing ---------- */
  (function typedRole(){
    const el = document.getElementById('typedRole');
    const roles = [
      'Network Engineer Trainee',
      'NOC Engineer',
      'Network Support Engineer',
      'SOC Analyst (Learning Path)'
    ];
    let r = 0, c = 0, deleting = false;

    function step(){
      const word = roles[r];
      el.textContent = deleting ? word.slice(0, c--) : word.slice(0, c++);

      let delay = deleting ? 40 : 70;
      if(!deleting && c === word.length + 1){ delay = 1400; deleting = true; }
      if(deleting && c === 0){ deleting = false; r = (r+1) % roles.length; delay = 400; }

      setTimeout(step, delay);
    }
    step();
  })();

  /* ---------- Terminal scan simulation ---------- */
  (function terminalSim(){
    const body = document.getElementById('terminalBody');
    const lines = [
      { t: 'dim', text: '$ nmap -sV -A target-lan' },
      { t: 'plain', text: 'Starting Nmap scan…' },
      { t: 'ok', text: 'Host is up (0.012s latency).' },
      { t: 'plain', text: 'PORT     STATE  SERVICE' },
      { t: 'plain', text: '22/tcp   open   ssh' },
      { t: 'plain', text: '80/tcp   open   http' },
      { t: 'plain', text: '443/tcp  open   https' },
      { t: 'accent', text: '[snort] rule match: port-scan detected' },
      { t: 'accent', text: '[snort] alert logged — 90%+ detection rate' },
      { t: 'dim', text: '$ python packet_analyzer.py --iface eth0' },
      { t: 'ok', text: 'captured 5,247 packets · validated vs Wireshark ✓' },
      { t: 'dim', text: '$ _' }
    ];
    let li = 0;

    function renderLine(){
      if(li >= lines.length) return;
      const { t, text } = lines[li];
      const span = document.createElement('span');
      span.className = t === 'plain' ? '' : t;
      body.appendChild(span);
      let ci = 0;
      const type = setInterval(() => {
        span.textContent += text[ci];
        ci++;
        if(ci >= text.length){
          clearInterval(type);
          body.appendChild(document.createTextNode('\n'));
          li++;
          setTimeout(renderLine, 220);
        }
      }, 14);
    }
    // start once visible
    const termIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){ renderLine(); termIO.disconnect(); }
      });
    }, { threshold:0.3 });
    termIO.observe(body);
  })();

  /* ---------- Network canvas background (hero) ---------- */
  (function networkCanvas(){
    const canvas = document.getElementById('netCanvas');
    const ctx = canvas.getContext('2d');
    let w, h, nodes = [];
    const NODE_COUNT = 46;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize(){
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    function init(){
      resize();
      nodes = Array.from({length:NODE_COUNT}, () => ({
        x: Math.random()*w,
        y: Math.random()*h,
        vx: (Math.random()-0.5)*0.3,
        vy: (Math.random()-0.5)*0.3
      }));
    }
    function draw(){
      ctx.clearRect(0,0,w,h);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if(n.x < 0 || n.x > w) n.vx *= -1;
        if(n.y < 0 || n.y > h) n.vy *= -1;
      });
      for(let i=0;i<nodes.length;i++){
        for(let j=i+1;j<nodes.length;j++){
          const a = nodes[i], b = nodes[j];
          const dist = Math.hypot(a.x-b.x, a.y-b.y);
          if(dist < 140){
            ctx.strokeStyle = `rgba(229,9,20,${(1-dist/140)*0.18})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y);
            ctx.stroke();
          }
        }
      }
      nodes.forEach(n => {
        ctx.fillStyle = 'rgba(229,9,20,0.55)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.8, 0, Math.PI*2);
        ctx.fill();
      });
      if(!reduceMotion) requestAnimationFrame(draw);
    }
    init();
    window.addEventListener('resize', init);
    draw();
  })();

  /* ---------- Skills data + render ---------- */
  const skills = [
    { name:'TCP/IP & Subnetting', cat:'networking', level:88 },
    { name:'OSI Model', cat:'networking', level:90 },
    { name:'Routing & Switching', cat:'networking', level:80 },
    { name:'VLANs / Inter-VLAN Routing', cat:'networking', level:82 },
    { name:'DNS / DHCP', cat:'networking', level:85 },
    { name:'VPN / NAT / ARP', cat:'networking', level:75 },
    { name:'Wireshark', cat:'security', level:88 },
    { name:'Nmap', cat:'security', level:80 },
    { name:'Snort IDS', cat:'security', level:85 },
    { name:'Iptables / UFW', cat:'security', level:82 },
    { name:'OWASP Top 10', cat:'security', level:70 },
    { name:'Vulnerability Assessment', cat:'security', level:72 },
    { name:'Log Analysis / SIEM Basics', cat:'security', level:75 },
    { name:'Linux (Kali / Ubuntu)', cat:'systems', level:88 },
    { name:'Windows Server', cat:'systems', level:70 },
    { name:'Bash Scripting', cat:'systems', level:78 },
    { name:'VirtualBox / VMware', cat:'systems', level:80 },
    { name:'Docker (Basics)', cat:'systems', level:60 },
    { name:'AWS Cloud Foundations', cat:'systems', level:65 },
    { name:'Python (Scapy, Socket)', cat:'programming', level:82 },
    { name:'Bash', cat:'programming', level:78 },
    { name:'Java', cat:'programming', level:65 },
    { name:'SQL / MongoDB', cat:'programming', level:60 },
    { name:'Git', cat:'programming', level:75 },
    { name:'Problem Solving', cat:'soft', level:90 },
    { name:'Self-Directed Learning', cat:'soft', level:92 },
    { name:'Documentation', cat:'soft', level:80 },
    { name:'Attention to Detail', cat:'soft', level:85 }
  ];

  const icons = {
    networking: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="5" cy="5" r="2.4"/><circle cx="19" cy="5" r="2.4"/><circle cx="12" cy="19" r="2.4"/><path d="M6.8 6.6 L11 17.6 M17.2 6.6 L13 17.6 M7.4 5 H16.6"/></svg>',
    security: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 L20 6.5 V11.5 C20 16 16.6 19.7 12 21 C7.4 19.7 4 16 4 11.5 V6.5 Z"/><path d="M9 12 l2 2 4-4"/></svg>',
    systems: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="12" rx="1.6"/><path d="M8 20h8 M12 16v4"/></svg>',
    programming: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 8 L4 12 L8 16 M16 8 L20 12 L16 16"/></svg>',
    soft: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg>'
  };

  const grid = document.getElementById('skillsGrid');
  function renderSkills(filter){
    grid.innerHTML = '';
    skills.filter(s => filter === 'all' || s.cat === filter).forEach(s => {
      const card = document.createElement('div');
      card.className = 'skill-card reveal';
      card.innerHTML = `
        <div class="skill-top">
          <span class="skill-icon">${icons[s.cat]}</span>
          <span class="skill-name">${s.name}</span>
        </div>
        <div class="skill-bar-track"><div class="skill-bar-fill" style="width:0%" data-level="${s.level}"></div></div>
        <span class="skill-level">${s.level}%</span>
      `;
      grid.appendChild(card);
      io.observe(card);
    });
    requestAnimationFrame(() => {
      setTimeout(() => {
        grid.querySelectorAll('.skill-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.level + '%';
        });
      }, 80);
    });
  }
  renderSkills('all');

  document.getElementById('skillFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if(!btn) return;
    document.querySelectorAll('#skillFilters .filter-chip').forEach(c => {
      c.classList.remove('is-active'); c.setAttribute('aria-selected','false');
    });
    btn.classList.add('is-active'); btn.setAttribute('aria-selected','true');
    renderSkills(btn.dataset.filter);
  });

  /* ---------- Project filtering ---------- */
  document.getElementById('projectFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if(!btn) return;
    document.querySelectorAll('#projectFilters .filter-chip').forEach(c => c.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.pfilter;
    document.querySelectorAll('.project-card').forEach(card => {
      const show = filter === 'all' || card.dataset.tags.includes(filter);
      card.style.display = show ? '' : 'none';
    });
  });

  /* ---------- Copy email ---------- */
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(btn.dataset.copy).then(() => showToast('Email copied to clipboard'));
    });
  });

  /* ---------- Toast ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  /* ---------- Contact form (static demo) ---------- */
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message captured — connect a backend to send it for real.');
    e.target.reset();
  });

  /* ---------- Smooth anchor scroll w/ header offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if(id.length < 2) return;
      const target = document.querySelector(id);
      if(!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior:'smooth' });
    });
  });

});
