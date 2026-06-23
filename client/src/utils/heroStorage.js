/**
 * Hero Slides localStorage utility.
 * Manages the dynamic hero carousel images that admins can upload/delete.
 * Each slide contains a title, subtitle, description, CTA text/link, and image.
 */

const STORAGE_KEY = 'prabhu_hero_slides';

const DEFAULT_SLIDES = [
  {
    id: 1,
    image: '/drone-shots/campus-training.png',
    title: 'Building India\'s UAV Innovation Infrastructure',
    subtitle: 'From advanced drone laboratories and UAV platforms to mission-critical training — we architect end-to-end airborne ecosystems designed with precision in India.',
    cta_text: 'Explore Solutions',
    cta_link: '/drone-labs',
    sort_order: 0,
    is_active: true,
  },
  {
    id: 2,
    image: '/drone-shots/students-drone.png',
    title: 'Industry-Leading Drone Training & Certification',
    subtitle: 'Get certified with hands-on UAV training programs designed for beginners, professionals, and engineers — with 100% practical lab experience.',
    cta_text: 'View Programs',
    cta_link: '/training',
    sort_order: 1,
    is_active: true,
  },
  {
    id: 3,
    image: '/drone-shots/lab-interior.png',
    title: 'Complete Drone Lab Setup for Institutions',
    subtitle: 'Turnkey drone laboratory ecosystems for schools, colleges, and research institutions — including all equipment, curriculum support, and training.',
    cta_text: 'Browse Labs',
    cta_link: '/drone-labs',
    sort_order: 2,
    is_active: true,
  },
  {
    id: 4,
    image: '/drone-shots/aerial-shot.png',
    title: 'High-Performance UAV Platforms & Components',
    subtitle: 'FPV racing drones, surveillance UAVs, agricultural sprayers, and precision-engineered components built for real-world operations.',
    cta_text: 'Shop Now',
    cta_link: '/shop',
    sort_order: 3,
    is_active: true,
  },
  {
    id: 5,
    image: '/drone-shots/fpv-racing.png',
    title: 'Precision Testing & Additive Manufacturing',
    subtitle: 'Aerospace-grade propulsion test benches, vibration diagnostics, and FDM 3D printing solutions — rapid prototyping for the UAV industry.',
    cta_text: 'Learn More',
    cta_link: '/about',
    sort_order: 4,
    is_active: true,
  },
];

export function getHeroSlides() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SLIDES));
    return DEFAULT_SLIDES;
  }
  return JSON.parse(stored);
}

export function getActiveHeroSlides() {
  return getHeroSlides()
    .filter(s => s.is_active)
    .sort((a, b) => a.sort_order - b.sort_order);
}

export function saveHeroSlides(slides) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slides));
}

export function addHeroSlide(slide) {
  const slides = getHeroSlides();
  const maxId = slides.reduce((max, s) => Math.max(max, s.id), 0);
  const newSlide = {
    ...slide,
    id: maxId + 1,
    sort_order: slides.length,
    is_active: true,
  };
  slides.push(newSlide);
  saveHeroSlides(slides);
  return newSlide;
}

export function updateHeroSlide(id, updates) {
  const slides = getHeroSlides();
  const idx = slides.findIndex(s => s.id === id);
  if (idx !== -1) {
    slides[idx] = { ...slides[idx], ...updates };
    saveHeroSlides(slides);
  }
  return slides;
}

export function deleteHeroSlide(id) {
  const slides = getHeroSlides().filter(s => s.id !== id);
  saveHeroSlides(slides);
  return slides;
}

export function resetHeroSlides() {
  localStorage.removeItem(STORAGE_KEY);
  return getHeroSlides();
}
