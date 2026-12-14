/* Zubair Ali — Portfolio JS */

// --- Navbar scroll + progress bar ---
const navbar = document.getElementById('navbar');
const scrollBar = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    if (scrollBar) scrollBar.style.width = (window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100) + '%';
});

// --- Mobile menu ---
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});
document.addEventListener('click', e => {
    if (!hamburger?.contains(e.target) && !navMenu?.contains(e.target)) {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    }
});

// --- Smooth scroll ---
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if (t) {
            window.scrollTo({ top: t.offsetTop - 64, behavior: 'smooth' });
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
        }
    });
});

// --- Active nav link ---
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const setActive = () => {
    const y = window.scrollY + 100;
    sections.forEach(s => {
        if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
            navLinks.forEach(l => {
                l.classList.toggle('active', l.getAttribute('href') === '#' + s.id);
            });
        }
    });
};
window.addEventListener('scroll', setActive);

// --- Scroll reveal ---
const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
        }
    });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));

// --- Staggered card entrance ---
document.querySelectorAll('.projects-grid .project-card').forEach((c, i) => {
    c.style.transitionDelay = `${(i % 4) * 60}ms`;
});

// --- Stat counter ---
const countObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const numEl = el.querySelector('.stat-num');
        if (!numEl || numEl.dataset.done) return;
        numEl.dataset.done = '1';
        const target = +el.dataset.target;
        const suffix = el.dataset.suffix || '';
        const dur = 1500;
        const start = performance.now();
        const tick = now => {
            const p = Math.min((now - start) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            numEl.textContent = Math.floor(target * ease) + suffix;
            if (p < 1) requestAnimationFrame(tick); else numEl.classList.add('pop');
        };
        requestAnimationFrame(tick);
        countObs.unobserve(el);
    });
}, { threshold: 0.5 });
document.querySelectorAll('.stat[data-target]').forEach(el => countObs.observe(el));

// --- Project filter (animated) ---
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const f = btn.dataset.filter;
        let shown = 0;
        cards.forEach(c => {
            const match = f === 'all' || c.dataset.status.split(' ').includes(f);
            if (match) {
                c.hidden = false;
                c.style.setProperty('--d', (shown++ * 60) + 'ms');
                c.classList.remove('flip-in'); void c.offsetWidth; c.classList.add('flip-in');
                // next frame so display:block registers before transition
                requestAnimationFrame(() => c.classList.remove('hiding'));
            } else {
                c.classList.add('hiding');
                c.addEventListener('transitionend', () => {
                    if (c.classList.contains('hiding')) c.hidden = true;
                }, { once: true });
            }
        });
    });
});

// --- 3D card tilt ---
document.querySelectorAll('.project-card, .service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * 8;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * -8;
        card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// --- Hero cursor spotlight ---
const heroEl = document.querySelector('.hero');
heroEl?.addEventListener('mousemove', e => {
    const r = heroEl.getBoundingClientRect();
    heroEl.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    heroEl.style.setProperty('--my', (e.clientY - r.top) + 'px');
});

// --- Particles ---
const pc = document.getElementById('particles');
if (pc) {
    for (let i = 0; i < 15; i++) {
        const d = document.createElement('div');
        d.className = 'dot';
        d.style.left = Math.random() * 100 + '%';
        d.style.top = Math.random() * 100 + '%';
        d.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px');
        d.style.setProperty('--dy', (Math.random() * 200 - 100) + 'px');
        d.style.animationDelay = -(Math.random() * 18) + 's';
        d.style.animationDuration = (12 + Math.random() * 10) + 's';
        pc.appendChild(d);
    }
}

// --- ESC closes mobile menu ---
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    }
});

/* ===========================================
   MOTION UPGRADE
   =========================================== */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- Typing role text ---
const roleEl = document.getElementById('roleText');
if (roleEl && !reduceMotion) {
    const roles = roleEl.dataset.roles.split('|');
    let ri = 0, ci = roles[0].length, deleting = true;
    const tick = () => {
        const word = roles[ri];
        ci += deleting ? -1 : 1;
        roleEl.textContent = word.slice(0, ci);
        let wait = deleting ? 35 : 70;
        if (!deleting && ci === word.length) { deleting = true; wait = 1800; }
        else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length; wait = 300; }
        setTimeout(tick, wait);
    };
    setTimeout(tick, 2200);
}

// --- Neural network canvas (hero) ---
const canvas = document.getElementById('neuralBg');
if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let w, h, nodes = [], visible = true;
    const mouse = { x: -9999, y: -9999 };
    const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = canvas.offsetWidth; h = canvas.offsetHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.round(Math.min(70, (w * h) / 16000)); // ponytail: O(n²) links, fine at ≤70 nodes
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * w, y: Math.random() * h,
            vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
        }));
    };
    const accent = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#4f46e5';
    let color = accent();
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => color = accent());
    const hexToRgb = hx => { const n = parseInt(hx.replace('#', ''), 16); return `${n >> 16 & 255},${n >> 8 & 255},${n & 255}`; };
    const draw = () => {
        if (visible) {
            const rgb = hexToRgb(color);
            ctx.clearRect(0, 0, w, h);
            for (const n of nodes) {
                n.x += n.vx; n.y += n.vy;
                if (n.x < 0 || n.x > w) n.vx *= -1;
                if (n.y < 0 || n.y > h) n.vy *= -1;
                const dm = Math.hypot(n.x - mouse.x, n.y - mouse.y);
                if (dm < 140) { n.x += (n.x - mouse.x) / dm * .8; n.y += (n.y - mouse.y) / dm * .8; }
            }
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < 130) {
                        ctx.strokeStyle = `rgba(${rgb},${(1 - d / 130) * .35})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                    }
                }
            }
            ctx.fillStyle = `rgba(${rgb},.75)`;
            for (const n of nodes) { ctx.beginPath(); ctx.arc(n.x, n.y, 2.2, 0, Math.PI * 2); ctx.fill(); }
        }
        requestAnimationFrame(draw);
    };
    new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(canvas);
    heroEl?.addEventListener('mousemove', e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    heroEl?.addEventListener('mouseleave', () => { mouse.x = mouse.y = -9999; });
    window.addEventListener('resize', resize);
    resize();
    const bootEl = document.getElementById('boot');
    let bootPlaying = false;
    try { bootPlaying = !!bootEl && sessionStorage.getItem('za-booted') !== '1'; } catch (_) {}
    setTimeout(draw, bootPlaying ? 2200 : 0);
}

// --- Timeline draws as you scroll ---
const timeline = document.querySelector('.exp-timeline');
if (timeline) {
    const update = () => {
        const r = timeline.getBoundingClientRect();
        const p = (window.innerHeight * .7 - r.top) / r.height;
        timeline.style.setProperty('--progress', Math.max(0, Math.min(1, p)).toFixed(3));
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
}

// --- Stagger index for tech tiles ---
document.querySelectorAll('.about-skills .tech-item').forEach((t, i) => t.style.setProperty('--i', i));

// --- Magnetic hero buttons ---
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.hero-btns .btn, .nav-cta').forEach(b => {
        b.classList.add('magnetic');
        b.addEventListener('mousemove', e => {
            const r = b.getBoundingClientRect();
            b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
        });
        b.addEventListener('mouseleave', () => b.style.transform = '');
    });
}

/* ===========================================
   SIGNATURE EFFECTS
   =========================================== */

// --- Live AI terminal ---
const termBody = document.getElementById('terminalBody');
if (termBody) {
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const script = [
        { cmd: 'whoami' },
        { out: '<span class="t-key">Zubair Ali</span> — AI Game Engineer &amp; Full-Stack Developer' },
        { cmd: 'cat skills.json' },
        { out: '{\n  <span class="t-key">"ai"</span>:    ["LLMs", "RAG", "AI Agents", "Prompt Engineering"],\n  <span class="t-key">"web"</span>:   ["React", "Next.js", "Node.js", "TypeScript"],\n  <span class="t-key">"games"</span>: ["Unity", "C#", "Game AI", "AR/VR"],\n  <span class="t-key">"apps"</span>:  ["Flutter", "Dart", "Firebase"]\n}' },
        { cmd: 'npm run ship --idea="your next product"' },
        { out: '<span class="t-dim">▸ designing architecture…</span>\n<span class="t-dim">▸ wiring the LLM layer…</span>\n<span class="t-dim">▸ building UI for web &amp; mobile…</span>\n<span class="t-ok">✔ shipped — 20+ titles · 10M+ downloads</span>' },
        { cmd: 'echo $STATUS' },
        { out: '<span class="t-ok">● open to AI Engineer roles &amp; freelance projects</span>' }
    ];
    const prompt = '<span class="t-prompt">❯</span> ';
    const caret = '<span class="t-caret"></span>';
    let html = '';
    if (reduceMotion) {
        termBody.innerHTML = script.map(s => s.cmd ? prompt + '<span class="t-cmd">' + esc(s.cmd) + '</span>' : s.out).join('\n') + '\n' + prompt + caret;
    } else {
        const sleep = ms => new Promise(r => setTimeout(r, ms));
        const run = async () => {
            for (const step of script) {
                if (step.cmd) {
                    html += prompt;
                    for (let i = 1; i <= step.cmd.length; i++) {
                        termBody.innerHTML = html + '<span class="t-cmd">' + esc(step.cmd.slice(0, i)) + '</span>' + caret;
                        await sleep(38 + Math.random() * 40);
                    }
                    html += '<span class="t-cmd">' + esc(step.cmd) + '</span>\n';
                    await sleep(350);
                } else {
                    for (const line of step.out.split('\n')) {
                        html += line + '\n';
                        termBody.innerHTML = html + caret;
                        await sleep(140);
                    }
                    await sleep(500);
                }
            }
            termBody.innerHTML = html + prompt + caret;
        };
        const termObs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { termObs.disconnect(); run(); }
        }, { threshold: .4 });
        termObs.observe(termBody);
    }
}

// --- Decode / scramble headings ---
if (!reduceMotion) {
    const glyphs = '!<>-_\\/[]{}—=+*^?#01ABCDEF';
    const scramble = el => {
        const target = el.textContent;
        let frame = 0;
        const total = 24;
        el.classList.add('decoding');
        const step = () => {
            const revealed = Math.floor((frame / total) * target.length);
            el.textContent = target.split('').map((ch, i) =>
                i < revealed || ch === ' ' ? ch : glyphs[Math.random() * glyphs.length | 0]).join('');
            if (++frame <= total) requestAnimationFrame(() => setTimeout(step, 28));
            else { el.textContent = target; el.classList.remove('decoding'); }
        };
        step();
    };
    const decodeObs = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { decodeObs.unobserve(e.target); scramble(e.target); }
    }), { threshold: .6 });
    document.querySelectorAll('.section-head h2').forEach(h => decodeObs.observe(h));
}

// --- Cursor glow + ring (desktop only) ---
if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const glow = Object.assign(document.createElement('div'), { className: 'cursor-glow' });
    const ring = Object.assign(document.createElement('div'), { className: 'cursor-ring' });
    document.body.append(glow, ring);
    let tx = innerWidth / 2, ty = innerHeight / 2, gx = tx, gy = ty;
    addEventListener('mousemove', e => {
        tx = e.clientX; ty = e.clientY;
        ring.style.transform = `translate(${tx}px,${ty}px)`; // ring sticks to the pointer: no lag
    }, { passive: true });
    document.addEventListener('mouseleave', () => { glow.style.opacity = ring.style.opacity = 0; });
    document.addEventListener('mouseenter', () => { glow.style.opacity = ring.style.opacity = 1; });
    const follow = () => {
        gx += (tx - gx) * .18; gy += (ty - gy) * .18;
        glow.style.transform = `translate(${gx}px,${gy}px)`;
        requestAnimationFrame(follow);
    };
    follow();
    document.querySelectorAll('a, button, .project-card, .service-card').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
    });
}

// --- Spotlight inside cards ---
document.querySelectorAll('.service-card, .project-card, .exp-content, .contact-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--sx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--sy', (e.clientY - r.top) + 'px');
    });
});

/* ===========================================
   ANIMATION PACK 3
   =========================================== */

// --- AI boot intro (once per session) ---
const boot = document.getElementById('boot');
if (boot) {
    let seen = false;
    try { seen = sessionStorage.getItem('za-booted') === '1'; sessionStorage.setItem('za-booted', '1'); } catch (_) {}
    if (seen || reduceMotion) {
        boot.classList.add('skip');
    } else {
        const lines = document.getElementById('bootLines');
        const bar = document.getElementById('bootBar');
        const steps = ['> loading neural weights…', '> connecting LLM layer…', '> compiling games & apps…', '<span class="ok">✔ ready</span>'];
        steps.forEach((s, i) => setTimeout(() => {
            lines.insertAdjacentHTML('beforeend', `<div>${s}</div>`);
            bar.style.width = ((i + 1) / steps.length * 100) + '%';
        }, 250 + i * 380));
        setTimeout(() => boot.classList.add('done'), 250 + steps.length * 380 + 250);
    }
}

// --- Hero chips drift with the mouse (depth parallax) ---
const chips = document.querySelectorAll('.hero-chips .chip');
if (chips.length && !reduceMotion) {
    heroEl?.addEventListener('mousemove', e => {
        const r = heroEl.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
        chips.forEach((c, i) => {
            const depth = 14 + (i % 3) * 12;
            c.style.translate = `${-nx * depth}px ${-ny * depth}px`;
        });
    });
}

// --- Word-by-word reveal for the About lead ---
document.querySelectorAll('.about-text .lead').forEach(p => {
    let i = 0;
    const wrap = node => {
        [...node.childNodes].forEach(n => {
            if (n.nodeType === 3) {
                const frag = document.createDocumentFragment();
                n.textContent.split(/(\s+)/).forEach(part => {
                    if (!part) return;
                    if (/^\s+$/.test(part)) { frag.append(part); return; }
                    const s = document.createElement('span');
                    s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = part;
                    frag.append(s);
                });
                n.replaceWith(frag);
            } else if (n.nodeType === 1) wrap(n);
        });
    };
    wrap(p);
    p.classList.add('word-reveal');
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { p.classList.add('visible'); o.disconnect(); } }, { threshold: .3 });
    o.observe(p);
});

// --- Scroll parallax on hero orbs ---
if (!reduceMotion) {
    const orbs = document.querySelectorAll('.gradient-orb');
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if (y > innerHeight * 1.2) return;
        orbs.forEach((o, i) => o.style.setProperty('--py', (y * (0.15 + i * 0.12)).toFixed(1) + 'px'));
    }, { passive: true });
}

// --- Click spark bursts ---
if (!reduceMotion) {
    const colors = ['#22d3ee', '#818cf8', '#a855f7', '#4ade80'];
    document.addEventListener('click', e => {
        if (!e.target.closest('a, button, .project-card, .service-card, .chip')) return;
        for (let i = 0; i < 12; i++) {
            const s = document.createElement('span');
            const ang = (Math.PI * 2 * i) / 12 + Math.random() * .4;
            const dist = 30 + Math.random() * 40;
            s.className = 'spark';
            s.style.left = e.clientX - 3 + 'px';
            s.style.top = e.clientY - 3 + 'px';
            s.style.setProperty('--c', colors[i % colors.length]);
            s.style.setProperty('--tx', Math.cos(ang) * dist + 'px');
            s.style.setProperty('--ty', Math.sin(ang) * dist + 'px');
            document.body.appendChild(s);
            s.addEventListener('animationend', () => s.remove());
        }
    });
}

// --- Footer wave letters ---
const wave = document.querySelector('.footer-wave');
if (wave && !reduceMotion) {
    const text = wave.textContent;
    wave.textContent = '';
    [...text].forEach((ch, i) => {
        const s = document.createElement('span');
        s.className = 'l'; s.style.setProperty('--i', i);
        s.textContent = ch === ' ' ? ' ' : ch;
        s.setAttribute('aria-hidden', 'true');
        wave.appendChild(s);
    });
}

// --- Pause service scenes while off-screen ---
const svcIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('paused', !e.isIntersecting)));
document.querySelectorAll('.svc-anim').forEach(el => svcIO.observe(el));

// --- About / Experience: reveal items one by one as they scroll in ---
const inIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); inIO.unobserve(e.target); }
}), { threshold: .25 });
document.querySelectorAll('.about-text p, .exp-item, .edu-card, .cert-item').forEach((el, i, all) => {
    el.style.setProperty('--k', [...el.parentElement.children].indexOf(el));
    inIO.observe(el);
});
const firstExp = document.querySelector('.exp-timeline .exp-item');
const setTl = () => firstExp && firstExp.style.setProperty('--tl-h', firstExp.parentElement.offsetHeight + 'px');
setTl(); addEventListener('resize', setTl);

// --- Contact: live Lahore clock + magnetic contact cards ---
const lt = document.getElementById('lahoreTime');
if (lt) {
    const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', hour: 'numeric', minute: '2-digit' });
    const tickClock = () => lt.textContent = fmt.format(new Date());
    tickClock(); setInterval(tickClock, 30000);
}
if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.contact-card').forEach(c => {
        c.addEventListener('animationend', e => { if (e.animationName === 'cardPop') c.classList.add('popped'); });
        c.addEventListener('mousemove', e => {
            const r = c.getBoundingClientRect();
            c.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .06}px, ${(e.clientY - r.top - r.height / 2) * .12 - 2}px)`;
        });
        c.addEventListener('mouseleave', () => c.style.transform = '');
    });
}
