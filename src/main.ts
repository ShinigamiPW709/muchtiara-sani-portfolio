import '@fontsource/big-shoulders-display/800';
import '@fontsource/big-shoulders-display/900';
import '@fontsource/bodoni-moda/600-italic';
import '@fontsource/bodoni-moda/700-italic';
import '@fontsource/newsreader/400';
import '@fontsource/newsreader/400-italic';
import '@fontsource/newsreader/500';
import './styles/main.css';
import { i18n } from './scripts/i18n';
import { assets } from './data/assets';
import { links } from './data/links';
import { getToolIcon, icons } from './data/icons';
import type { Language, ContentSchema } from './types/content';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ============================================================================
// 1. DYNAMIC CONTENT RENDERING
// ============================================================================

function renderCapabilityStrip(content: ContentSchema): void {
  const container = document.getElementById('capability-list');
  if (!container) return;

  container.innerHTML = content.marquee
    .map((item) => `<li class="capability-item">${item.replace(/\.$/, '')}</li>`)
    .join('');
}

function renderAboutCoursework(content: ContentSchema): void {
  const list = document.getElementById('about-coursework-list');
  if (!list) return;

  list.innerHTML = content.about.coursework
    .map((course) => `<li>${course}</li>`)
    .join('');
}

function renderHighlightBox(content: ContentSchema): void {
  const list = document.getElementById('about-highlight-list');
  if (!list) return;

  list.innerHTML = content.about.highlightItems
    .map((item) => `<li>${item}</li>`)
    .join('');
}

function renderFeaturedProjects(content: ContentSchema): void {
  const container = document.getElementById('featured-projects-list');
  if (!container) return;

  const projectAssetMap: Record<string, { cover: string; detail: string; coverAlt: string; detailAlt: string }> = {
    basoeki: {
      cover: assets.projects.basoeki.cover.src,
      detail: assets.projects.basoeki.detail.src,
      coverAlt: content.assetsAlt.basoekiCoverAlt,
      detailAlt: content.assetsAlt.basoekiDetailAlt
    },
    stooday: {
      cover: assets.projects.stooday.cover.src,
      detail: assets.projects.stooday.detail.src,
      coverAlt: content.assetsAlt.stoodayCoverAlt,
      detailAlt: content.assetsAlt.stoodayDetailAlt
    },
    parenthink: {
      cover: assets.projects.parenthink.cover.src,
      detail: assets.projects.parenthink.detail.src,
      coverAlt: content.assetsAlt.parenthinkCoverAlt,
      detailAlt: content.assetsAlt.parenthinkDetailAlt
    },
    indosat: {
      cover: assets.projects.indosat.cover.src,
      detail: assets.projects.indosat.detail.src,
      coverAlt: content.assetsAlt.indosatCoverAlt,
      detailAlt: content.assetsAlt.indosatDetailAlt
    }
  };

  container.innerHTML = content.projects.items
    .map((item, index) => {
      const isReversed = index % 2 === 1;
      const asset = projectAssetMap[item.id] || {
        cover: assets.projects.basoeki.cover.src,
        detail: assets.projects.basoeki.detail.src,
        coverAlt: item.title,
        detailAlt: item.title
      };

      const toolBadges = item.tools
        .map(
          (tool) => `
          <span class="tool-badge">
            ${getToolIcon(tool)}
            <span>${tool}</span>
          </span>`
        )
        .join('');

      return `
        <article class="project-case ${isReversed ? 'layout-reversed' : ''}" id="project-${item.id}">
          <div class="project-visuals">
            <div class="mockup-stack" data-tilt-target>
              <!-- Detail Mockup Frame (Behind) -->
              <div class="mockup-frame mockup-frame-detail">
                <div class="film-edge film-edge-left" aria-hidden="true">
                  <div class="sprocket-hole"></div><div class="sprocket-hole"></div><div class="sprocket-hole"></div>
                </div>
                <img
                  class="mockup-img"
                  src="${asset.detail}"
                  alt="${asset.detailAlt}"
                  width="1600"
                  height="1000"
                  loading="lazy"
                />
              </div>

              <!-- Cover Mockup Frame (Foreground) -->
              <div class="mockup-frame mockup-frame-cover">
                <div class="tape-strip tape-top-right" aria-hidden="true"></div>
                <img
                  class="mockup-img"
                  src="${asset.cover}"
                  alt="${asset.coverAlt}"
                  width="1600"
                  height="1000"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div class="project-details">
            <span class="project-period">${item.period}</span>
            <h3 class="project-title">${item.title}</h3>
            <p class="project-role-line"><strong>Role:</strong> ${item.role}</p>
            <p class="project-narrative">${item.what}</p>
            <div class="project-outcome-box">
              <strong>Outcome:</strong> ${item.outcome}
            </div>
            <div class="project-tools">
              ${toolBadges}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderMoreCoursework(content: ContentSchema): void {
  const container = document.getElementById('coursework-grid');
  if (!container) return;

  const courseworkMedia: Record<string, Array<{ src: string; alt: string }>> = {
    pjbl: [
      { src: assets.coursework.pjbl1.src, alt: content.assetsAlt.pjbl1Alt },
      { src: assets.coursework.pjbl2.src, alt: content.assetsAlt.pjbl2Alt }
    ]
  };

  container.innerHTML = content.projects.moreCoursework
    .map((item) => {
      const photos = item.id ? courseworkMedia[item.id] : undefined;
      const photosMarkup = photos
        ? `<div class="coursework-photos">${photos
            .map(
              (p) =>
                `<img class="coursework-photo-img" src="${p.src}" alt="${p.alt}" width="1200" height="900" loading="lazy" />`
            )
            .join('')}</div>`
        : '';

      return `
      <div class="coursework-card">
        <span class="coursework-period">${item.period} • ${item.course}</span>
        <h4 class="coursework-title">${item.title}</h4>
        <p class="coursework-desc">${item.description}</p>
        ${photosMarkup}
      </div>
    `;
    })
    .join('');
}

function renderSkills(content: ContentSchema): void {
  const grid = document.getElementById('skills-grid');
  if (grid) {
    grid.innerHTML = content.skills.groups
      .map((group) => {
        const toolsMarkup = group.tools
          .map(
            (t) => `
            <span class="tool-badge">
              ${getToolIcon(t)}
              <span>${t}</span>
            </span>`
          )
          .join('');

        const itemsMarkup = group.items
          .map((item) => `<li>${item}</li>`)
          .join('');

        return `
          <div class="skills-column">
            <h3 class="skills-column-title">${group.name}</h3>
            <div class="skills-tools-row">
              ${toolsMarkup}
            </div>
            <ul class="skills-list">
              ${itemsMarkup}
            </ul>
          </div>
        `;
      })
      .join('');
  }

  const workingStyleList = document.getElementById('working-style-grid');
  if (workingStyleList) {
    workingStyleList.innerHTML = content.skills.workingStyleItems
      .map((item) => `<li>${item}</li>`)
      .join('');
  }
}

function extractTimelineYear(period: string): string {
  const years = period.match(/\d{4}/g);
  if (!years || years.length === 0) return '';
  if (years.length === 1) return years[0];
  return `${years[0]}–${years[years.length - 1].slice(-2)}`;
}

function renderOrganization(content: ContentSchema): void {
  const container = document.getElementById('timeline-list');
  if (!container) return;

  const orgImages: Record<string, { src: string; alt: string } | null> = {
    '01': { src: assets.organization.puloJahe.src, alt: content.assetsAlt.orgPuloJaheAlt },
    '02': { src: assets.organization.abdimas.src, alt: content.assetsAlt.orgAbdimasAlt },
    '03': { src: assets.organization.hutRi.src, alt: content.assetsAlt.orgHutRiAlt }
  };

  container.innerHTML = content.organization.items
    .map((item) => {
      const img = orgImages[item.order] ?? null;
      const yearLabel = extractTimelineYear(item.period) || item.order;
      const photoMarkup = img
        ? `
          <div class="timeline-photo-wrapper">
            <div class="timeline-photo-card">
              <div class="tape-strip tape-top-center" aria-hidden="true"></div>
              <img
                class="timeline-photo-img"
                src="${img.src}"
                alt="${img.alt}"
                width="1200"
                height="900"
                loading="lazy"
              />
            </div>
          </div>`
        : '';

      return `
        <div class="timeline-item ${img ? '' : 'timeline-no-photo'}">
          <div class="timeline-order" aria-hidden="true">${yearLabel}</div>

          <div class="timeline-body">
            <span class="timeline-period">${item.period}</span>
            <h3 class="timeline-role">${item.role}</h3>
            <div class="timeline-org">${item.organization}</div>
            <p class="timeline-desc">${item.description}</p>
          </div>
          ${photoMarkup}
        </div>
      `;
    })
    .join('');
}

function renderCertifications(content: ContentSchema): void {
  const container = document.getElementById('cert-gallery-wall');
  if (!container) return;

  const certImages: Record<string, { src: string; alt: string }> = {
    excel: { src: assets.certifications.excel.src, alt: content.assetsAlt.certExcelAlt },
    ibmData: { src: assets.certifications.ibmData.src, alt: content.assetsAlt.certIbmDataAlt },
    ibmTableau: { src: assets.certifications.ibmTableau.src, alt: content.assetsAlt.certIbmTableauAlt },
    ibmGranite: { src: assets.certifications.ibmGranite.src, alt: content.assetsAlt.certIbmGraniteAlt },
    canva: { src: assets.certifications.canva.src, alt: content.assetsAlt.certCanvaAlt }
  };

  container.innerHTML = content.certifications.items
    .map((item, idx) => {
      const isLeft = idx % 2 === 0;
      const img = certImages[item.id] || certImages.excel;

      return `
        <div class="cert-frame-wrapper">
          <div class="cert-card ${isLeft ? 'cert-card-left' : 'cert-card-right'}">
            <div class="tape-strip tape-top-center" aria-hidden="true"></div>

            <div class="cert-img-container">
              <div class="photo-corner corner-tl">${icons.cornerPin}</div>
              <div class="photo-corner corner-tr">${icons.cornerPin}</div>
              <div class="photo-corner corner-bl">${icons.cornerPin}</div>
              <div class="photo-corner corner-br">${icons.cornerPin}</div>

              <img
                class="cert-img"
                src="${img.src}"
                alt="${img.alt}"
                width="1200"
                height="900"
                loading="lazy"
              />
            </div>

            <div class="cert-info">
              <span class="cert-badge">${item.badge}</span>
              <h3 class="cert-title">${item.title}</h3>
              <p class="cert-meta">${item.issuer} • ${item.period} (${item.hours})</p>
              <p class="cert-details">${item.details}</p>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

function updateStaticTextNodes(content: ContentSchema): void {
  const elements = document.querySelectorAll<HTMLElement>('[data-i18n]');
  elements.forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;

    // Resolve dot-notation path
    const parts = key.split('.');
    let val: unknown = content;
    for (const part of parts) {
      if (val && typeof val === 'object' && part in val) {
        val = (val as Record<string, unknown>)[part];
      } else {
        val = null;
        break;
      }
    }

    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  // Special bindings
  const emailLink = document.getElementById('contact-email-link') as HTMLAnchorElement | null;
  if (emailLink) {
    emailLink.href = `mailto:${links.email}`;
    emailLink.textContent = links.email;
  }

  const linkedinItem = document.getElementById('contact-linkedin-item');
  const linkedinLink = document.getElementById('contact-linkedin-link') as HTMLAnchorElement | null;
  if (linkedinLink) {
    if (links.linkedin) {
      linkedinLink.href = links.linkedin;
      linkedinLink.textContent = links.linkedinHandle;
      linkedinItem?.removeAttribute('hidden');
    } else {
      linkedinItem?.setAttribute('hidden', '');
    }
  }

  const igItem = document.getElementById('contact-instagram-item');
  const igLink = document.getElementById('contact-instagram-link') as HTMLAnchorElement | null;
  if (igLink) {
    if (links.instagram) {
      igLink.href = links.instagram;
      igLink.textContent = links.instagramHandle;
      igItem?.removeAttribute('hidden');
    } else {
      igItem?.setAttribute('hidden', '');
    }
  }

  const cvBtn = document.getElementById('hero-cv-btn') as HTMLAnchorElement | null;
  if (cvBtn) {
    if (links.cv) {
      cvBtn.href = links.cv;
      cvBtn.removeAttribute('hidden');
    } else {
      cvBtn.setAttribute('hidden', '');
    }
  }

  const majorPeriod = document.getElementById('about-major-period');
  if (majorPeriod) {
    majorPeriod.textContent = `${content.about.major}, ${content.about.period}`;
  }

  // Update alt attributes
  const heroCutout = document.getElementById('hero-cutout-img') as HTMLImageElement | null;
  if (heroCutout) heroCutout.alt = content.assetsAlt.heroCutoutAlt;

  const aboutPortrait = document.getElementById('about-portrait-img') as HTMLImageElement | null;
  if (aboutPortrait) aboutPortrait.alt = content.assetsAlt.aboutPortraitAlt;
}

function updateLanguageUI(lang: Language): void {
  const toggleBtn = document.getElementById('lang-toggle-btn');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-checked', lang === 'id' ? 'true' : 'false');
    const options = toggleBtn.querySelectorAll<HTMLElement>('.lang-option');
    options.forEach((opt) => {
      const optLang = opt.getAttribute('data-lang');
      if (optLang === lang) {
        opt.classList.add('active');
      } else {
        opt.classList.remove('active');
      }
    });
  }
}

function renderAll(content: ContentSchema, lang: Language): void {
  updateLanguageUI(lang);
  updateStaticTextNodes(content);
  renderCapabilityStrip(content);
  renderHighlightBox(content);
  renderAboutCoursework(content);
  renderFeaturedProjects(content);
  renderMoreCoursework(content);
  renderSkills(content);
  renderOrganization(content);
  renderCertifications(content);
  initDesktopPointerTilt();
  initSectionReveals();
}

// ============================================================================
// 2. HERO ENTRANCE ORCHESTRATION (Plays Once, Restrained Ease-Out)
// ============================================================================

const isHeadlessOrStatic =
  typeof navigator !== 'undefined' &&
  (navigator.userAgent.includes('Headless') || window.location.search.includes('static'));

function initHeroAnimation(): void {
  const words = document.querySelectorAll<HTMLElement>('.hero-display-word');
  const cutout = document.getElementById('hero-cutout-img');

  if (isReducedMotion || isHeadlessOrStatic) {
    words.forEach((word) => {
      word.style.transform = 'none';
      word.style.opacity = '1';
      word.style.filter = 'none';
    });
    if (cutout) {
      cutout.style.transform = 'none';
      cutout.style.opacity = '1';
    }
    return;
  }

  const heroTimeline = gsap.timeline({
    defaults: { ease: 'power3.out' }
  });

  heroTimeline.fromTo(
    '.hero-display-word',
    { y: 12, opacity: 0.85 },
    { y: 0, opacity: 1, duration: 0.55 }
  );

  heroTimeline.fromTo(
    '#hero-cutout-img',
    { y: 16, opacity: 0.9 },
    { y: 0, opacity: 1, duration: 0.55 },
    '-=0.35'
  );
}

// ============================================================================
// 3. SMOOTH SCROLL, MULTI-PLANE HERO DEPTH & READING PROGRESS
// ============================================================================

function updateScrollProgress(): void {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;
  const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
  bar.style.transform = `scaleX(${progress.toFixed(4)})`;
}

function initScrollEffects(): void {
  updateScrollProgress();
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', updateScrollProgress, { passive: true });

  if (isReducedMotion || isHeadlessOrStatic) return;

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    touchMultiplier: 2
  });

  lenis.on('scroll', ScrollTrigger.update);

  function raf(time: number): void {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  const isDesktop = window.innerWidth > 768;

  // Multi-plane hero depth: rear bg -> ambient glow -> mid type -> foreground subject
  gsap.to('#hero-bg-img', {
    y: 70,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  gsap.to('#hero-ambient-glow', {
    y: 36,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  if (isDesktop) {
    gsap.to('.hero-display-word', {
      y: -32,
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    gsap.to('#hero-cutout-img', {
      y: -12,
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
    });
  }
}

// ============================================================================
// 4. ACTIVE NAVIGATION & PROGRESSIVE SECTION REVEALS
// ============================================================================

function initActiveNavTracking(): void {
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-link'));
  const sectionEntries = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.replace('#', '');
      const el = id ? document.getElementById(id) : null;
      return id && el ? { id, el, link } : null;
    })
    .filter((entry): entry is { id: string; el: HTMLElement; link: HTMLAnchorElement } => entry !== null);

  if (!sectionEntries.length) return;

  let currentActiveId = '';
  const setActive = (id: string) => {
    if (id === currentActiveId) return;
    currentActiveId = id;
    sectionEntries.forEach((entry) => {
      entry.link.classList.toggle('is-active', entry.id === id);
    });
  };

  const updateActiveSection = () => {
    const header = document.querySelector<HTMLElement>('.site-header');
    const headerHeight = header ? header.getBoundingClientRect().height : 72;
    const probeLine = Math.max(headerHeight + 48, window.innerHeight * 0.28);

    // At the very bottom of the document, highlight the final section (#contact)
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      setActive(sectionEntries[sectionEntries.length - 1].id);
      return;
    }

    // If still in Hero above the first nav section, clear active state
    if (sectionEntries[0].el.getBoundingClientRect().top > probeLine) {
      setActive('');
      return;
    }

    let activeId = sectionEntries[0].id;
    for (const entry of sectionEntries) {
      if (entry.el.getBoundingClientRect().top <= probeLine) {
        activeId = entry.id;
      }
    }
    setActive(activeId);
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateActiveSection();
      ticking = false;
    });
  };

  updateActiveSection();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
}

function initSectionReveals(): void {
  const targets = document.querySelectorAll<HTMLElement>(
    '.project-case, .coursework-card, .skills-column, .timeline-item, .cert-frame-wrapper'
  );

  if (isReducedMotion || isHeadlessOrStatic) {
    targets.forEach((el) => {
      el.classList.remove('reveal-pending');
      el.classList.add('is-revealed');
    });
    return;
  }

  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.classList.add('is-revealed');
    } else {
      el.classList.add('reveal-pending');
    }
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      let batchIdx = 0;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(batchIdx * 45, 180)}ms`;
          el.classList.remove('reveal-pending');
          el.classList.add('is-revealed');
          obs.unobserve(el);
          batchIdx++;
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
  );

  targets.forEach((el) => {
    if (el.classList.contains('reveal-pending')) {
      observer.observe(el);
    }
  });
}

// ============================================================================
// 5. DESKTOP POINTER PARALLAX TILT ON PROJECTS
// ============================================================================

function initDesktopPointerTilt(): void {
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (isReducedMotion || !hasFinePointer || window.innerWidth < 1025) return;

  const cases = document.querySelectorAll<HTMLElement>('.project-case');
  cases.forEach((caseEl) => {
    const stack = caseEl.querySelector<HTMLElement>('[data-tilt-target]');
    if (!stack || stack.dataset.tiltBound === '1') return;
    stack.dataset.tiltBound = '1';

    caseEl.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = caseEl.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const tiltX = -y * 6;
      const tiltY = x * 6;

      stack.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    caseEl.addEventListener('mouseleave', () => {
      stack.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  });
}

// ============================================================================
// 5. MOBILE DRAWER NAVIGATION & ACCESSIBILITY
// ============================================================================

function initNavigation(): void {
  const menuToggle = document.getElementById('menu-toggle-btn');
  const mobileNav = document.getElementById('mobile-nav-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuToggle || !mobileNav) return;

  function toggleMenu(open?: boolean): void {
    const isOpen = open !== undefined ? open : !mobileNav?.classList.contains('is-open');
    mobileNav?.classList.toggle('is-open', isOpen);
    menuToggle?.classList.toggle('is-active', isOpen);
    menuToggle?.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', () => toggleMenu());

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  window.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
      toggleMenu(false);
      menuToggle.focus();
    }
  });
}

// ============================================================================
// 6. INITIALIZATION & LANGUAGE SWITCHING WITH 150MS CROSSFADE
// ============================================================================

function setupLanguageSwitching(): void {
  const toggleBtn = document.getElementById('lang-toggle-btn');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mainEl.style.transition = 'opacity 150ms ease';
      mainEl.style.opacity = '0.4';
    }

    setTimeout(() => {
      i18n.toggleLanguage();
      if (mainEl) {
        mainEl.style.opacity = '1';
      }
    }, 150);
  });

  i18n.subscribe((lang, content) => {
    renderAll(content, lang);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const currentLang = i18n.getLanguage();
  const currentContent = i18n.getContent();

  renderAll(currentContent, currentLang);
  initHeroAnimation();
  initScrollEffects();
  initActiveNavTracking();
  initNavigation();
  setupLanguageSwitching();
});
