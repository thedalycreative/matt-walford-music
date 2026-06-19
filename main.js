/* =====================================================
   MATT WALFORD MUSIC — interactions & transitions
===================================================== */
(function () {
    'use strict';

    const $  = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    /* -------- Year in footer -------- */
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();

    /* -------- Navbar shrink + scroll progress -------- */
    const navbar    = $('#navbar');
    const progress  = $('#scrollProgress');
    const toTopBtn  = $('#toTop');

    function onScroll() {
        const y      = window.scrollY;
        const max    = document.documentElement.scrollHeight - window.innerHeight;
        const pct    = max > 0 ? (y / max) * 100 : 0;

        if (navbar)   navbar.classList.toggle('shrink', y > 40);
        if (progress) progress.style.width = pct + '%';
        if (toTopBtn) toTopBtn.classList.toggle('show', y > 600);

        // Parallax for hero / banner backgrounds
        parallaxEls.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;
            const offset = (rect.top - window.innerHeight) * 0.15;
            el.style.transform = `translate3d(0, ${offset * -0.4}px, 0)`;
        });
    }

    const parallaxEls = $$('[data-parallax]');
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* -------- Mobile nav -------- */
    const navToggle = $('#navToggle');
    const navLinks  = $('#navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            const open = navLinks.classList.toggle('open');
            navToggle.classList.toggle('open', open);
            navToggle.setAttribute('aria-expanded', String(open));
        });
        $$('a', navLinks).forEach(a => a.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        }));
    }

    /* -------- Reveal-on-scroll (IntersectionObserver) -------- */
    const revealTargets = $$('.reveal, .reveal-left, .reveal-right');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // stagger children inside a common section for nicer cascade
                    const delay = entry.target.dataset.delay || 0;
                    setTimeout(() => entry.target.classList.add('visible'), delay);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealTargets.forEach(el => io.observe(el));
    } else {
        revealTargets.forEach(el => el.classList.add('visible'));
    }

    /* -------- Animated stat counters -------- */
    const counters = $$('.stat-num[data-count]');
    if ('IntersectionObserver' in window && counters.length) {
        const cio = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el     = entry.target;
                const target = parseInt(el.dataset.count, 10);
                const dur    = 1400;
                const start  = performance.now();

                function tick(now) {
                    const t = Math.min(1, (now - start) / dur);
                    // easeOutCubic
                    const eased = 1 - Math.pow(1 - t, 3);
                    el.textContent = Math.round(target * eased);
                    if (t < 1) requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
                observer.unobserve(el);
            });
        }, { threshold: 0.5 });
        counters.forEach(c => cio.observe(c));
    }

    /* -------- Contact form (demo) -------- */
    const form = $('#contactForm');
    const msg  = $('#formMessage');
    if (form && msg) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name    = form.name.value.trim();
            const email   = form.email.value.trim();
            const service = form.service.value;

            if (!name || !email || !service) {
                msg.textContent = 'Please fill out your name, email, and service.';
                msg.style.color = '#e57373';
                return;
            }
            msg.textContent = `Thanks ${name.split(' ')[0]} — your message has been sent. Matt will be in touch shortly.`;
            msg.style.color = '';
            form.reset();
        });
    }
})();
