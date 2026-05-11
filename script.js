(() => {
  // Year stamp
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  // Sticky header state
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu toggle
  const toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav a').forEach(a => {
      a.addEventListener('click', () => {
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reveal-on-scroll
  const targets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          // small stagger when several entries land at once
          const delay = Math.min(i * 60, 240);
          setTimeout(() => e.target.classList.add('is-in'), delay);
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(t => io.observe(t));
  } else {
    targets.forEach(t => t.classList.add('is-in'));
  }

  // Subtle parallax on hero stack cards
  const visual = document.querySelector('.hero-visual');
  if (visual && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const cards = visual.querySelectorAll('.stack-card');
    visual.addEventListener('mousemove', (e) => {
      const rect = visual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      cards.forEach((c, i) => {
        const depth = (i + 1) * 4;
        c.style.translate = `${x * depth}px ${y * depth}px`;
      });
    });
    visual.addEventListener('mouseleave', () => {
      cards.forEach(c => { c.style.translate = ''; });
    });
  }

  // Form (front-end only — opens a prefilled mail draft)
  window.__sazSubmit = (event) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const topics = data.getAll('topic').join(', ') || '—';
    const body =
      `Name: ${data.get('name') || ''}\n` +
      `Email: ${data.get('email') || ''}\n` +
      `Company: ${data.get('company') || ''}\n` +
      `Topic: ${topics}\n\n` +
      `${data.get('message') || ''}`;
    const subject = `New enquiry from ${data.get('name') || 'the SAZICOR site'}`;
    window.location.href =
      `mailto:hello@sazicor.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return false;
  };
})();
