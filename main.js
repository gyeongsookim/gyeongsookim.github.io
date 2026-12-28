'use strict';

// 1. Scrollspy: Sync aria-current natively where scroll-target-group is supported,
//    or fall back to IntersectionObserver in browsers without scroll-target-group.
const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
const trackedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const supportsScrollTargetGroup =
  typeof CSS !== 'undefined' &&
  typeof CSS.supports === 'function' &&
  CSS.supports('scroll-target-group: auto');

if (supportsScrollTargetGroup) {
  const syncAriaCurrent = () => {
    const activeLink = document.querySelector('.primary-nav a:target-current');
    navLinks.forEach((link) => {
      link.setAttribute('aria-current', link === activeLink ? 'true' : 'false');
    });
  };
  syncAriaCurrent();
  document.addEventListener('scrollend', syncAriaCurrent, { passive: true });
} else if ('IntersectionObserver' in window && trackedSections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const activeId = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === `#${activeId}`;
          link.classList.toggle('target-current', isActive);
          link.setAttribute('aria-current', isActive ? 'true' : 'false');
        });
      }
    },
    { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
  );
  trackedSections.forEach((section) => observer.observe(section));
}

// 2. Lite YouTube Embed: Load iframe only on user activation to keep LCP fast and prevent CLS.
document.querySelectorAll('.video-play-btn[data-youtube-id]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const videoId = btn.dataset.youtubeId;
    const title = btn.dataset.videoTitle || '시연 영상 재생';
    const container = btn.closest('.video-embed');
    if (!videoId || !container) return;

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
    iframe.title = title;
    iframe.loading = 'lazy';
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;

    container.replaceChildren(iframe);
    iframe.focus();
  });
});

// 3. Respect prefers-reduced-motion for any future autoplaying local clips
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const syncReducedMotion = (prefersReduced) => {
  if (!prefersReduced) return;
  document.querySelectorAll('video[autoplay]').forEach((video) => {
    video.removeAttribute('autoplay');
    video.pause();
  });
};
syncReducedMotion(reducedMotionQuery.matches);
reducedMotionQuery.addEventListener('change', (event) => syncReducedMotion(event.matches));
