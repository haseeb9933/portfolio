// Scroll and load motion for the portfolio. Pure progressive enhancement: the markup is
// complete without this file, and people who prefer reduced motion get the static page.

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
(window as unknown as { __motion: boolean }).__motion = true;

// ---------- count-up for headline numbers ----------
function countUp(el: HTMLElement) {
  const text = (el.textContent || '').trim();
  const m = text.match(/^(\D*?)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!m) return;
  const [, prefix, num, suffix] = m;
  const decimals = (num.split('.')[1] || '').length;
  const target = parseFloat(num.replace(/,/g, ''));
  const grouped = num.includes(',');
  const format = (v: number) => {
    const fixed = v.toFixed(decimals);
    if (!grouped) return fixed;
    const [int, frac] = fixed.split('.');
    return int.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (frac ? '.' + frac : '');
  };
  const start = performance.now();
  const duration = 1300;
  el.classList.add('counting');
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = prefix + format(target * eased) + suffix;
    if (t < 1) requestAnimationFrame(tick);
    else {
      el.textContent = text;
      el.classList.remove('counting');
    }
  };
  requestAnimationFrame(tick);
}

// ---------- scroll reveals ----------
function reveal(el: HTMLElement, delay = 0) {
  el.style.setProperty('--d', `${delay}ms`);
  el.classList.add('in');
  // a number counts once, when its own nearest animated ancestor arrives (not an outer section)
  const numbers = Array.from(el.querySelectorAll<HTMLElement>('[data-count]')).filter((c) => c.closest('[data-anim]') === el);
  if (el.matches('[data-count]')) numbers.push(el);
  numbers.forEach((c) => {
    if (c.dataset.counted) return;
    c.dataset.counted = '1';
    setTimeout(() => countUp(c), delay + 150);
  });
  // once it has arrived, drop the stagger delay so hover transitions respond immediately
  setTimeout(() => el.style.setProperty('--d', '0ms'), delay + 1400);
}

if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target as HTMLElement;
        io.unobserve(target);
        if (target.hasAttribute('data-stagger')) {
          const step = Number(target.getAttribute('data-stagger')) || 80;
          const kids = Array.from(target.querySelectorAll<HTMLElement>(':scope > [data-anim]')).filter((k) => !k.hidden);
          kids.forEach((kid, i) => reveal(kid, Math.min(i, 10) * step));
        } else {
          reveal(target, Number(target.getAttribute('data-delay')) || 0);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
  );
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => io.observe(group));
  document.querySelectorAll<HTMLElement>('[data-anim]').forEach((el) => {
    if (!el.parentElement?.hasAttribute('data-stagger')) io.observe(el);
  });
} else {
  document.querySelectorAll('[data-anim]').forEach((el) => el.classList.add('in'));
}

// ---------- sticky bar, progress line, hero depth, section highlight ----------
const topbar = document.querySelector<HTMLElement>('[data-topbar]');
const hero = document.querySelector<HTMLElement>('.hero');
const spyLinks = topbar ? Array.from(topbar.querySelectorAll<HTMLAnchorElement>('a[data-spy]')) : [];
const spySections = spyLinks
  .map((a) => document.getElementById(a.dataset.spy || ''))
  .filter((s): s is HTMLElement => Boolean(s));

let ticking = false;
function onScroll() {
  ticking = false;
  const y = window.scrollY;
  const max = Math.max(1, root.scrollHeight - window.innerHeight);
  if (topbar) {
    const threshold = hero ? hero.offsetHeight - 80 : 220;
    const show = y > threshold;
    topbar.classList.toggle('show', show);
    topbar.toggleAttribute('inert', !show);
    topbar.style.setProperty('--p', String(Math.min(1, y / max)));
  }
  if (hero && !reduce && y < hero.offsetHeight) hero.style.setProperty('--sy', String(Math.round(y)));
  if (spySections.length) {
    const line = y + window.innerHeight * 0.35;
    let current = '';
    for (const s of spySections) if (s.offsetTop <= line) current = s.id;
    spyLinks.forEach((a) => {
      if (a.dataset.spy === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
}
window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true }
);
window.addEventListener('resize', onScroll);
onScroll();

// ---------- project filter ----------
const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-filter]'));
const rows = Array.from(document.querySelectorAll<HTMLElement>('[data-group]'));
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const group = btn.dataset.filter;
    filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    let shown = 0;
    rows.forEach((row) => {
      const visible = group === 'all' || row.dataset.group === group;
      row.hidden = !visible;
      row.classList.remove('row-in');
      if (visible) {
        row.classList.add('in');
        row.style.setProperty('--d', `${Math.min(shown++, 10) * 45}ms`);
        if (!reduce) {
          void row.offsetWidth; // restart the entrance animation
          row.classList.add('row-in');
        }
      }
    });
  });
});

// ---------- case cards always fit the window ----------
// The whole card is scaled (CSS zoom via --z); no content is removed. For each possible
// column count the largest scale that fits is found, and the layout with the larger text wins.
const grid = document.querySelector<HTMLElement>('.cases');
if (grid) {
  const cards = Array.from(grid.querySelectorAll<HTMLElement>('.case'));
  const MIN = 0.6;
  const tallest = () => Math.max(...cards.map((c) => c.getBoundingClientRect().height));
  const bestScale = (cols: number, room: number) => {
    grid.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
    grid.style.setProperty('--z', '1');
    if (tallest() <= room) return 1;
    let lo = MIN;
    let hi = 1;
    for (let i = 0; i < 9; i++) {
      const mid = (lo + hi) / 2;
      grid.style.setProperty('--z', mid.toFixed(3));
      if (tallest() <= room) lo = mid;
      else hi = mid;
    }
    return lo;
  };
  const fit = () => {
    const bar = topbar ? topbar.offsetHeight : 0;
    const room = window.innerHeight - bar - 28;
    const width = grid.clientWidth;
    const options = width < 640 ? [1] : width < 900 ? [2] : [2, 3];
    let best = { cols: options[0], z: 0 };
    for (const cols of options) {
      const z = bestScale(cols, room);
      if (z > best.z + 0.02) best = { cols, z };
    }
    grid.style.gridTemplateColumns = `repeat(${best.cols}, minmax(0, 1fr))`;
    grid.style.setProperty('--z', best.z.toFixed(3));
  };
  let timer = 0;
  const refit = () => {
    clearTimeout(timer);
    timer = window.setTimeout(fit, 120);
  };
  fit();
  document.fonts?.ready.then(fit);
  window.addEventListener('resize', refit);
}

// ---------- hero exit: a small scroll carries the whole hero away ----------
// From anywhere in the hero, scrolling down glides to the case studies; scrolling up from
// there glides back to the top. Past the case-study heading the page scrolls normally.
const landing = document.querySelector<HTMLElement>('#work .eyebrow');
if (hero && landing && !reduce) {
  let gliding = false;
  let quietUntil = 0;
  const target = () => Math.max(0, Math.round(landing.getBoundingClientRect().top + window.scrollY - (topbar ? topbar.offsetHeight : 0) - 24));
  const glide = (to: number) => {
    const from = window.scrollY;
    const distance = to - from;
    if (Math.abs(distance) < 2) return;
    gliding = true;
    const duration = Math.min(1100, Math.max(650, Math.abs(distance) * 1.1));
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      window.scrollTo({ top: from + distance * eased, behavior: 'instant' as ScrollBehavior });
      if (t < 1) requestAnimationFrame(step);
      else {
        gliding = false;
        quietUntil = performance.now() + 350; // swallow the tail of a trackpad fling
      }
    };
    requestAnimationFrame(step);
  };
  window.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey) return; // pinch zoom
      if (gliding || performance.now() < quietUntil) {
        e.preventDefault();
        return;
      }
      const y = window.scrollY;
      const to = target();
      if (e.deltaY > 0 && y < to - 4) {
        e.preventDefault();
        glide(to);
      } else if (e.deltaY < 0 && y > 0 && y <= to + 8) {
        e.preventDefault();
        glide(0);
      }
    },
    { passive: false }
  );
  let touchStartScroll = -1;
  window.addEventListener('touchstart', () => { touchStartScroll = gliding ? -1 : window.scrollY; }, { passive: true });
  window.addEventListener(
    'touchend',
    () => {
      if (touchStartScroll < 0) return;
      const y = window.scrollY;
      const to = target();
      if (touchStartScroll <= to + 8 && y > 12 && y < to - 4 && Math.abs(y - touchStartScroll) > 12) glide(y > touchStartScroll ? to : 0);
      touchStartScroll = -1;
    },
    { passive: true }
  );
  document.querySelector<HTMLElement>('[data-scroll-cue]')?.addEventListener('click', (e) => {
    e.preventDefault();
    glide(target());
  });
}

// ---------- copy email ----------
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  const label = btn.querySelector<HTMLElement>('[data-copy-label]');
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy || '');
      btn.classList.add('done');
      if (label) label.textContent = 'Copied';
      setTimeout(() => {
        btn.classList.remove('done');
        if (label) label.textContent = 'Copy';
      }, 1800);
    } catch {
      if (label) label.textContent = 'Press Ctrl+C';
    }
  });
});
