/* ═══════════════════════════════════════════
   EGYPT — LAND OF PHARAOHS
   main.js
   ═══════════════════════════════════════════ */

'use strict';

/* ── Utilities ──────────────────────────────── */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ══════════════════════════════════════════════
   DATA — EGYPT IMAGES
   (Unsplash photo IDs — shuffled each visit)
══════════════════════════════════════════════ */
const IMAGES = [
  { id: '1548013146-72479768bada', caption: 'Pyramids of Giza',        cat: 'Monuments', w: 1200, h: 800  },
  { id: '1568322445389-f64ac2515020', caption: 'Great Pyramid',        cat: 'Monuments', w: 1200, h: 800  },
  { id: '1572252009286-268acec5ca0a', caption: 'Pyramid at Sunset',    cat: 'Scenery',   w: 1200, h: 800  },
  { id: '1541807084-5c52b6b3adef',   caption: 'Cairo Cityscape',       cat: 'Cities',    w: 1200, h: 800  },
  { id: '1553913861-c0fddf2619ee',   caption: 'Ancient Temple',        cat: 'History',   w: 1200, h: 800  },
  { id: '1590001155093-a55c18e9bfb3', caption: 'Egyptian Desert',      cat: 'Nature',    w: 1200, h: 800  },
  { id: '1527631120741-5fbb3eb19c42', caption: 'Karnak Temple',        cat: 'History',   w: 1200, h: 800  },
  { id: '1559583985-c80d8ad9b29d',   caption: 'Luxor Temple',          cat: 'History',   w: 1200, h: 800  },
  { id: '1547471080-7cc2caa01a7e',   caption: 'Sahara Desert',         cat: 'Nature',    w: 1200, h: 800  },
  { id: '1560985577-3c63a53e3c6e',   caption: 'Red Sea Coast',         cat: 'Nature',    w: 1200, h: 800  },
  { id: '1596700010313-23a6c5a53f76', caption: 'Mediterranean Coast',  cat: 'Nature',    w: 1200, h: 800  },
  { id: '1598300042247-d088f8ab3a91', caption: 'Valley of the Kings',  cat: 'History',   w: 1200, h: 800  },
  { id: '1578662996442-48f60103fc96', caption: 'Egyptian Museum',      cat: 'Cities',    w: 1200, h: 800  },
  { id: '1601134467661-3d775b999c0b', caption: 'Abu Simbel Temple',    cat: 'Monuments', w: 1200, h: 800  },
  { id: '1581360742512-a5a5c4cae519', caption: 'Khan el-Khalili',      cat: 'Cities',    w: 1200, h: 800  },
  { id: '1562114808-b3913a9d0cf6',   caption: 'Nile River Cruise',     cat: 'Nature',    w: 1200, h: 800  },
  { id: '1584551246679-0daf3d275d0f', caption: 'Sphinx of Giza',       cat: 'Monuments', w: 1200, h: 800  },
  { id: '1567408212219-ebe7c34e17b0', caption: 'River Nile',           cat: 'Nature',    w: 1200, h: 800  },
  { id: '1590407534073-f8f9d4b4b76b', caption: 'White Desert',         cat: 'Nature',    w: 1200, h: 800  },
  { id: '1535666669445-e8c15cd2e7d9', caption: 'Nile Valley',          cat: 'Nature',    w: 1200, h: 800  },
  { id: '1549921296-3b0f9a6e3b8a',   caption: 'Alexandria Harbor',     cat: 'Cities',    w: 1200, h: 800  },
  { id: '1594489428504-5a5a1a6d55e8', caption: 'Desert Landscape',     cat: 'Nature',    w: 1200, h: 800  },
  { id: '1539768942893-daf53e448371', caption: 'Ancient Ruins',        cat: 'History',   w: 1200, h: 800  },
];

function imgUrl(id, w = 1200) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
}

/* ══════════════════════════════════════════════
   DATA — EGYPT FACTS
══════════════════════════════════════════════ */
const ALL_FACTS = [
  { icon: '🏛️', title: 'Oldest Civilization',    text: 'Egypt is one of the world\'s oldest civilizations, dating back over 7,000 years. The ancient Egyptian civilization began around 3100 BC when Upper and Lower Egypt were unified under the first pharaoh.' },
  { icon: '🔺', title: '138 Pyramids',            text: 'Egypt is home to approximately 138 pyramids. The Great Pyramid of Giza, built around 2560 BC, was the tallest man-made structure in the world for over 3,800 years — standing at 146.5 meters.' },
  { icon: '🌊', title: 'The Mighty Nile',         text: 'The Nile River is the longest river in the world at 6,650 km. Ancient Egyptians called it "Ar" meaning Black, referring to the rich dark soil left behind after annual floods that made the land incredibly fertile.' },
  { icon: '📜', title: 'Hieroglyphics',           text: 'The ancient Egyptians developed one of the world\'s first writing systems — hieroglyphics — around 3200 BC. The Rosetta Stone, discovered in 1799, finally allowed scholars to decode this ancient language.' },
  { icon: '😸', title: 'Sacred Cats',             text: 'Cats were considered sacred in ancient Egypt and were associated with the goddess Bastet. Killing a cat, even accidentally, was punishable by death. Thousands of mummified cats have been found in ancient tombs.' },
  { icon: '🏜️', title: 'Desert Land',            text: 'About 96% of Egypt is desert. Most Egyptians — over 95% — live within a few kilometers of the Nile River, one of the world\'s most densely populated corridors. The rest of the country is mostly uninhabited.' },
  { icon: '🌍', title: 'Africa\'s Largest City',  text: 'Cairo, Egypt\'s capital, is the largest city in Africa and the Arab world with over 21 million people in the greater metropolitan area. It\'s home to the famous Khan el-Khalili bazaar, over 1,000 years old.' },
  { icon: '🦂', title: 'Scorpion Kingdom',        text: 'Egypt\'s first ruler may have been "Scorpion I," who reigned around 3100 BC — even before the first official dynasty. His tomb discovered in Abydos contained over 400 imported jars filled with wine.' },
  { icon: '⚗️', title: 'Inventors of Makeup',    text: 'Ancient Egyptians were pioneers of cosmetics. Both men and women wore kohl eyeliner, not just for beauty, but as protection against the sun\'s glare and believed to have magical protective powers.' },
  { icon: '🚢', title: 'Suez Canal',              text: 'The Suez Canal, opened in 1869, connects the Mediterranean Sea to the Red Sea. It is one of the world\'s most important waterways, cutting the sea route between Europe and Asia by approximately 7,000 km.' },
  { icon: '📐', title: 'Mathematical Geniuses',   text: 'Ancient Egyptians were skilled mathematicians. The Rhind Mathematical Papyrus (1650 BC) shows they had knowledge of fractions, geometry, and could calculate the area of a circle with remarkable accuracy.' },
  { icon: '🌾', title: 'Breadbasket of the World', text: 'Ancient Egypt was called the "breadbasket of the world" because its fertile Nile Delta produced vast quantities of grain that fed the ancient world, including Rome, for centuries.' },
  { icon: '👁️', title: 'Eye of Horus',           text: 'The Eye of Horus is one of the most famous symbols of ancient Egypt, representing protection, royal power, and good health. Ancient Egyptians believed it had healing powers and wore it as an amulet.' },
  { icon: '🎭', title: 'World\'s First Theater',  text: 'Ancient Egyptians performed religious dramas and plays at temples — some historians consider these the world\'s first theatrical performances, dating back over 4,000 years.' },
  { icon: '🌅', title: 'Sun God Ra',              text: 'The sun god Ra was the most important deity in ancient Egypt. Egyptians believed Ra sailed across the sky in a solar boat during the day, and journeyed through the underworld at night to be reborn each morning.' },
  { icon: '💊', title: 'Ancient Medicine',        text: 'Ancient Egyptians were pioneers in medicine. The Ebers Papyrus (1500 BC) contains 700 medical prescriptions and remedies. They performed surgeries, treated dental problems, and even had a form of birth control.' },
  { icon: '🔯', title: 'Cleopatra\'s Legacy',     text: 'Cleopatra VII (69-30 BC) was the last active pharaoh of Egypt. She was fluent in 9 languages and was the first Ptolemaic ruler to learn the Egyptian language. She ruled Egypt for 21 years.' },
  { icon: '🪶', title: 'Papyrus Invention',       text: 'Ancient Egyptians invented papyrus paper around 4,000 BC, making it the world\'s first lightweight writing material. The word "paper" itself derives from the Greek word "papyros," referring to this Egyptian invention.' },
  { icon: '⏰', title: '365-Day Calendar',        text: 'Ancient Egyptians invented the 365-day calendar around 3000 BC, one of the earliest known. They divided the year into 12 months of 30 days each, with 5 extra days added at the end for festivals.' },
  { icon: '🏊', title: 'Olympic Sport Origin',    text: 'The earliest known depiction of swimming dates back to Egyptian cave paintings over 10,000 years old. Egypt also has one of Africa\'s most successful Olympic histories, winning gold medals across many sports.' },
  { icon: '🌺', title: 'Lotus Symbol',            text: 'The lotus flower is a powerful symbol in ancient Egypt, representing creation, rebirth, and the sun. It was sacred to the gods and depicted extensively in Egyptian art, appearing on temple columns and in paintings.' },
  { icon: '🎵', title: 'Music Tradition',          text: 'Egypt has a rich musical heritage. Um Kulthum, an Egyptian singer from the 20th century, is considered one of the greatest Arabic vocalists of all time and was beloved across the Arab world.' },
  { icon: '🌡️', title: 'Extreme Temperatures',    text: 'Egypt experiences extreme temperatures: from -2°C in the Sinai mountains in winter to 55°C in the Western Desert in summer. The Mediterranean coast enjoys a milder climate with Alexandria receiving rainfall.' },
  { icon: '🐊', title: 'Sacred Crocodiles',       text: 'The crocodile god Sobek was worshipped in ancient Egypt. Sacred crocodiles were kept in temples, adorned with golden jewelry, and fed the finest foods. After death, they were mummified with full honors.' },
];

/* ══════════════════════════════════════════════
   DATA — TIMELINE
══════════════════════════════════════════════ */
const TIMELINE = [
  { date: 'c. 7000 BC',  title: 'Prehistoric Egypt',      desc: 'Early settlements appear along the Nile valley. Hunter-gatherer communities begin transitioning to agriculture.' },
  { date: 'c. 3100 BC',  title: 'Unification of Egypt',   desc: 'Pharaoh Narmer unifies Upper and Lower Egypt, establishing the First Dynasty and beginning one of history\'s greatest civilizations.' },
  { date: 'c. 2560 BC',  title: 'Great Pyramid Built',    desc: 'Pharaoh Khufu constructs the Great Pyramid of Giza — one of the Seven Wonders of the Ancient World, standing for over 4,500 years.' },
  { date: 'c. 1350 BC',  title: 'Tutankhamun\'s Reign',   desc: 'The young pharaoh Tutankhamun takes the throne at age 9. His intact tomb, discovered in 1922, became one of archaeology\'s greatest finds.' },
  { date: 'c. 332 BC',   title: 'Alexander the Great',    desc: 'Alexander of Macedon conquers Egypt without a battle, founding the city of Alexandria which becomes a center of learning and the ancient world\'s greatest library.' },
  { date: 'c. 51 BC',    title: 'Cleopatra\'s Rule',      desc: 'Cleopatra VII becomes co-ruler of Egypt. Her reign marks the final chapter of ancient Egyptian civilization before Roman conquest.' },
  { date: '642 AD',      title: 'Arab Conquest',          desc: 'Arab armies under Amr ibn al-As conquer Egypt, bringing Islam and the Arabic language, transforming Egyptian culture and identity forever.' },
  { date: '1869',        title: 'Suez Canal Opens',       desc: 'The Suez Canal officially opens, connecting the Mediterranean and Red Seas and revolutionizing global maritime trade routes.' },
  { date: '1952',        title: 'Egyptian Revolution',    desc: 'The Free Officers Movement overthrows the monarchy, establishing the modern Republic of Egypt under Gamal Abdel Nasser.' },
  { date: '2011',        title: 'Arab Spring',            desc: 'Millions of Egyptians take to Tahrir Square in Cairo in one of the 21st century\'s most significant popular uprisings, changing the political landscape of the nation.' },
];

/* ══════════════════════════════════════════════
   DOM — NAVIGATION
══════════════════════════════════════════════ */
function initNav() {
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('navToggle');
  const links    = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  toggle.addEventListener('click', () => {
    const open = toggle.classList.toggle('open');
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  navItems.forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

/* ══════════════════════════════════════════════
   DOM — HERO BACKGROUND (random image each visit)
══════════════════════════════════════════════ */
function initHero() {
  const heroImages = shuffle([
    '1548013146-72479768bada',
    '1568322445389-f64ac2515020',
    '1572252009286-268acec5ca0a',
    '1553913861-c0fddf2619ee',
    '1547471080-7cc2caa01a7e',
    '1527631120741-5fbb3eb19c42',
    '1590001155093-a55c18e9bfb3',
    '1559583985-c80d8ad9b29d',
  ]);

  const bg = document.getElementById('heroBg');
  let attempt = 0;

  function tryLoad() {
    if (attempt >= heroImages.length) {
      bg.style.background =
        'linear-gradient(160deg, #1a0e00 0%, #3b2500 35%, #1e1000 65%, #0a0500 100%)';
      requestAnimationFrame(() => requestAnimationFrame(() => bg.classList.add('loaded')));
      return;
    }
    const id  = heroImages[attempt];
    const url = imgUrl(id, 1920);
    const img = new Image();
    img.onload = () => {
      bg.style.backgroundImage = `url('${url}')`;
      requestAnimationFrame(() => requestAnimationFrame(() => bg.classList.add('loaded')));
    };
    img.onerror = () => { attempt++; tryLoad(); };
    img.src = url;
  }

  tryLoad();
}

/* ══════════════════════════════════════════════
   DOM — ABOUT SECTION IMAGE
══════════════════════════════════════════════ */
function initAboutImage() {
  const aboutPool = shuffle(IMAGES).filter(img => img.cat !== 'Nature').slice(0, 5);
  const chosen = aboutPool[0] || IMAGES[0];
  const el = document.getElementById('aboutImg');
  const cap = document.getElementById('aboutCaption');
  if (!el) return;
  el.src = imgUrl(chosen.id, 800);
  el.alt = chosen.caption;
  el.onerror = () => {
    const next = aboutPool[1] || IMAGES[1];
    if (next) { el.src = imgUrl(next.id, 800); el.alt = next.caption; cap.textContent = next.caption; }
    else el.closest('.about-image-wrap').style.display = 'none';
  };
  if (cap) cap.textContent = chosen.caption;
}

/* ══════════════════════════════════════════════
   DOM — STATS COUNTER
══════════════════════════════════════════════ */
function animateCounter(el, target, duration = 1800) {
  const start    = performance.now();
  const startVal = 0;
  const update   = (now) => {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease     = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(startVal + (target - startVal) * ease).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function initStats() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

/* ══════════════════════════════════════════════
   DOM — FACTS CARDS
══════════════════════════════════════════════ */
let factsPage   = 0;
const FACTS_PER = 6;
let shuffledFacts = [];

function renderFacts() {
  const grid = document.getElementById('factsGrid');
  const pageEl = document.getElementById('factsPage');
  if (!grid) return;

  const start  = factsPage * FACTS_PER;
  const slice  = shuffledFacts.slice(start, start + FACTS_PER);
  const total  = Math.ceil(shuffledFacts.length / FACTS_PER);

  grid.innerHTML = '';
  slice.forEach((fact, i) => {
    const div = document.createElement('div');
    div.className = 'fact-card reveal-up';
    div.style.animationDelay = `${i * 0.08}s`;
    div.innerHTML = `
      <div class="fact-icon">${fact.icon}</div>
      <p class="fact-title">${fact.title}</p>
      <p class="fact-text">${fact.text}</p>
    `;
    grid.appendChild(div);
  });

  if (pageEl) pageEl.textContent = `${factsPage + 1} / ${total}`;
  setTimeout(() => grid.querySelectorAll('.fact-card').forEach(c => c.classList.add('revealed')), 50);
}

function initFacts() {
  shuffledFacts = shuffle(ALL_FACTS);
  renderFacts();

  document.getElementById('prevFacts').addEventListener('click', () => {
    const total = Math.ceil(shuffledFacts.length / FACTS_PER);
    factsPage = (factsPage - 1 + total) % total;
    renderFacts();
  });
  document.getElementById('nextFacts').addEventListener('click', () => {
    const total = Math.ceil(shuffledFacts.length / FACTS_PER);
    factsPage = (factsPage + 1) % total;
    renderFacts();
  });
}

/* ══════════════════════════════════════════════
   DOM — GALLERY
══════════════════════════════════════════════ */
let galleryImages  = [];
let lightboxIndex  = 0;

function buildGalleryItem(img, index) {
  const item = document.createElement('div');
  item.className = 'gallery-item';
  item.dataset.cat = img.cat;
  item.style.animationDelay = `${index * 0.06}s`;

  const image = document.createElement('img');
  image.src    = imgUrl(img.id, 600);
  image.alt    = img.caption;
  image.loading = 'lazy';

  image.onerror = () => { item.style.display = 'none'; };

  const overlay = document.createElement('div');
  overlay.className = 'gallery-item-overlay';
  overlay.innerHTML = `
    <div>
      <span class="gallery-item-caption">${img.caption}</span>
      <span class="gallery-item-cat">${img.cat}</span>
    </div>
  `;

  item.appendChild(image);
  item.appendChild(overlay);

  item.addEventListener('click', () => openLightbox(index));
  return item;
}

function initGallery() {
  galleryImages = shuffle(IMAGES);
  const grid    = document.getElementById('galleryGrid');
  if (!grid) return;

  galleryImages.forEach((img, i) => {
    grid.appendChild(buildGalleryItem(img, i));
  });

  document.getElementById('galleryFilter').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.gallery-item').forEach(item => {
      const show = cat === 'all' || item.dataset.cat === cat;
      item.classList.toggle('hidden', !show);
    });
  });
}

/* ══════════════════════════════════════════════
   DOM — LIGHTBOX
══════════════════════════════════════════════ */
function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const img = galleryImages[lightboxIndex];
  if (!img) return;
  document.getElementById('lightboxImg').src = imgUrl(img.id, 1200);
  document.getElementById('lightboxImg').alt  = img.caption;
  document.getElementById('lightboxCaption').textContent = `${img.caption} — ${img.cat}`;
}

function initLightbox() {
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);

  document.getElementById('lightboxPrev').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightbox();
  });

  document.getElementById('lightboxNext').addEventListener('click', () => {
    lightboxIndex = (lightboxIndex + 1) % galleryImages.length;
    updateLightbox();
  });

  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === document.getElementById('lightbox')) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')    closeLightbox();
    if (e.key === 'ArrowLeft')  { lightboxIndex = (lightboxIndex - 1 + galleryImages.length) % galleryImages.length; updateLightbox(); }
    if (e.key === 'ArrowRight') { lightboxIndex = (lightboxIndex + 1) % galleryImages.length; updateLightbox(); }
  });
}

/* ══════════════════════════════════════════════
   DOM — TIMELINE
══════════════════════════════════════════════ */
function initTimeline() {
  const wrap = document.getElementById('timelineWrap');
  if (!wrap) return;

  TIMELINE.forEach(item => {
    const div = document.createElement('div');
    div.className = 'timeline-item';
    div.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <p class="timeline-date">${item.date}</p>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-desc">${item.desc}</p>
      </div>
    `;
    wrap.appendChild(div);
  });
}

/* ══════════════════════════════════════════════
   SCROLL REVEAL — Intersection Observer
══════════════════════════════════════════════ */
function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .timeline-item').forEach(el => {
    observer.observe(el);
  });
}

/* ══════════════════════════════════════════════
   SMOOTH SCROLL for anchor links
══════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('navbar').offsetHeight;
      window.scrollTo({
        top: target.offsetTop - navH,
        behavior: 'smooth',
      });
    });
  });
}

/* ══════════════════════════════════════════════
   ACTIVE NAV LINK on scroll
══════════════════════════════════════════════ */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--gold)';
          }
        });
      }
    });
  }, { threshold: 0.4, rootMargin: '-80px 0px -30% 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ══════════════════════════════════════════════
   INIT — Run Everything
══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHero();
  initAboutImage();
  initStats();
  initFacts();
  initGallery();
  initLightbox();
  initTimeline();
  initSmoothScroll();
  initActiveNav();

  // Slight delay for scroll reveal to let DOM settle
  setTimeout(initScrollReveal, 100);

  // Re-observe dynamically added elements (timeline)
  setTimeout(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.timeline-item').forEach(el => observer.observe(el));
  }, 200);
});