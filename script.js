/* ===========================
   SIJJIN - Main JavaScript
   =========================== */

// ===== FILM DATA =====
const films = {
  1: {
    title: 'سِجِّين - الجزء الأول (2014)',
    titleModal: 'سِجِّين | Siccîn (2014)',
    url: 'https://egyy36dffdvwerwe432vxcvxcvbcx321scvxv45cdsw1dfdsfsd.visitmycityfor365days.online/hls2/01/00087/4xf3sxe45j9y_l/index-v1-a1.m3u8?t=BaJDdOUfMslcC2q5v0XDDEEynkIms7jLAwG60hUSjts&s=1785192509&e=43200&f=439840&i=0.0&sp=0'
  },
  2: {
    title: 'سِجِّين 2 - الجزء الثاني (2015)',
    titleModal: 'سِجِّين 2 | Siccîn 2 (2015)',
    url: '' // أضف الرابط هنا
  },
  3: {
    title: 'سِجِّين 3 - الجزء الثالث (2016)',
    titleModal: 'سِجِّين 3 | Cürmü Aşk (2016)',
    url: '' // أضف الرابط هنا
  },
  4: {
    title: 'سِجِّين 4 - الجزء الرابع (2017)',
    titleModal: 'سِجِّين 4 | Siccîn 4 (2017)',
    url: '' // أضف الرابط هنا
  },
  5: {
    title: 'سِجِّين 5 - الجزء الخامس (2018)',
    titleModal: 'سِجِّين 5 | Siccîn 5 (2018)',
    url: '' // أضف الرابط هنا
  },
  6: {
    title: 'سِجِّين 6 - الجزء السادس (2019)',
    titleModal: 'سِجِّين 6 | Siccîn 6 (2019)',
    url: '' // أضف الرابط هنا
  },
  7: {
    title: 'سِجِّين 7 - الجزء السابع (2024)',
    titleModal: 'سِجِّين 7 | Siccîn 7 (2024)',
    url: '' // أضف الرابط هنا
  }
};

// ===== HLS.JS DYNAMIC LOAD =====
let hlsLoaded = false;
let hlsMainInstance = null;
let hlsModalInstance = null;

function loadHlsJs(callback) {
  if (hlsLoaded) { callback(); return; }
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/hls.js@latest/dist/hls.min.js';
  script.onload = () => { hlsLoaded = true; callback(); };
  script.onerror = () => { console.warn('HLS.js failed to load'); callback(); };
  document.head.appendChild(script);
}

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 2200);
});

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const count = window.innerWidth < 768 ? 20 : 40;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.5};
      background: ${Math.random() > 0.5 ? '#c0392b' : '#d4af37'};
    `;
    container.appendChild(p);
  }
}
createParticles();

// ===== NAVBAR SCROLL =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  updateActiveNav();
}, { passive: true });

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  }
});

// ===== ACTIVE NAV =====
function updateActiveNav() {
  const sections = ['hero', 'about', 'episodes', 'watch'];
  const links = navLinks.querySelectorAll('a');
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 100) current = id;
  });
  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
}

// ===== FADE IN ON SCROLL =====
const fadeEls = document.querySelectorAll('.episode-card, .stat, .about-text p');
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => observer.observe(el));

// ===== PLAY WITH HLS =====
function playWithHls(videoEl, url, instanceKey) {
  if (!url) {
    showNoUrl(videoEl);
    return;
  }

  // Destroy old instance
  if (instanceKey === 'main' && hlsMainInstance) {
    hlsMainInstance.destroy();
    hlsMainInstance = null;
  }
  if (instanceKey === 'modal' && hlsModalInstance) {
    hlsModalInstance.destroy();
    hlsModalInstance = null;
  }

  loadHlsJs(() => {
    if (typeof Hls !== 'undefined' && Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        backBufferLength: 90
      });
      hls.loadSource(url);
      hls.attachMedia(videoEl);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        videoEl.play().catch(() => {});
      });
      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          console.error('HLS fatal error:', data);
        }
      });
      if (instanceKey === 'main') hlsMainInstance = hls;
      else hlsModalInstance = hls;
    } else if (videoEl.canPlayType('application/vnd.apple.mpegurl')) {
      // Safari native HLS
      videoEl.src = url;
      videoEl.play().catch(() => {});
    } else {
      showNoUrl(videoEl);
    }
  });
}

function showNoUrl(videoEl) {
  const container = videoEl.closest('.video-container, .modal-video');
  if (container) {
    const msg = document.createElement('div');
    msg.style.cssText = `
      position:absolute;inset:0;display:flex;flex-direction:column;
      align-items:center;justify-content:center;background:rgba(0,0,0,0.9);
      color:#a89880;font-size:0.95rem;gap:12px;text-align:center;padding:20px;
    `;
    msg.innerHTML = `
      <div style="font-size:2.5rem;color:#c0392b;">⚠</div>
      <strong style="color:#f0ece4;">الرابط غير متوفر بعد</strong>
      <p>سيتم إضافة رابط هذا الجزء قريباً</p>
    `;
    container.style.position = 'relative';
    container.appendChild(msg);
  }
}

// ===== SELECT PART & WATCH =====
function selectPart(part) {
  const url = films[part].url;
  if (url) {
    window.open(url, '_blank');
  } else {
    alert('رابط هذا الجزء غير متوفر بعد. سيتم إضافته قريباً.');
  }
}

// Auto-load part 1 when watch section is visible
const watchSection = document.getElementById('watch');
let watchLoaded = false;
const watchObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !watchLoaded) {
    watchLoaded = true;
    const placeholder = document.getElementById('playerPlaceholder');
    if (placeholder) placeholder.classList.remove('hidden');
  }
}, { threshold: 0.3 });
if (watchSection) watchObserver.observe(watchSection);

// ===== OPEN PLAYER (REDIRECT TO NEW TAB) =====
function openPlayer(part) {
  const url = films[part].url;
  if (url) {
    window.open(url, '_blank');
  } else {
    alert('رابط هذا الجزء غير متوفر بعد. سيتم إضافته قريباً.');
  }
}

// ===== CLOSE MODAL =====
function closeModal(e) {
  if (e && e.target !== document.getElementById('modalOverlay') && !e.target.classList.contains('modal-close')) return;
  const modal = document.getElementById('modalOverlay');
  const video = document.getElementById('modalPlayer');
  if (!modal) return;

  modal.classList.remove('active');
  document.body.style.overflow = '';

  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  if (hlsModalInstance) {
    hlsModalInstance.destroy();
    hlsModalInstance = null;
  }

  // Remove any error messages
  const errorMsgs = modal.querySelectorAll('[style*="position:absolute"]');
  errorMsgs.forEach(m => m.remove());
}

// Close modal on ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('modalOverlay');
    if (modal && modal.classList.contains('active')) {
      closeModal({ target: modal });
    }
  }
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== CARD CLICK =====
document.querySelectorAll('.episode-card').forEach(card => {
  card.addEventListener('click', (e) => {
    if (!e.target.closest('.btn-watch') && !e.target.closest('.card-play')) {
      const part = parseInt(card.dataset.part);
      if (part) openPlayer(part);
    }
  });
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  updateActiveNav();
  // Set initial player title
  const titleEl = document.getElementById('playerTitle');
  if (titleEl) titleEl.textContent = films[1].title;
});
