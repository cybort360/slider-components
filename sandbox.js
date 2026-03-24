'use strict';

// ============================================
// SLIDER PRACTICE - 4 REAL-WORLD SLIDERS
// ============================================

// ============================================
// SLIDER 1: HERO SLIDER
// Full-width promotional banners
// ============================================

// DOM Elements
const heroSlides = document.querySelectorAll('.hero-slide');
const heroLeft = document.getElementById('heroLeft');
const heroRight = document.getElementById('heroRight');
const heroDots = document.getElementById('heroDots');

// State
let heroCurrentSlide = 0;
const heroMaxSlide = heroSlides.length - 1;

// ------------------------------------------
// TASK 1: Position hero slides side by side
// Formula: translateX(index * 100%)
// ------------------------------------------

// ------------------------------------------
// TASK 2: Go to specific hero slide
// Formula: translateX((index - currentSlide) * 100%)
// ------------------------------------------
const goToHeroSlide = function (slideNum) {
  heroSlides.forEach(function (s, i) {
    s.style.transform = `translateX(${100 * (i - slideNum)}%)`;
  });
};

// ------------------------------------------
// TASK 3: Next hero slide (loop to 0 at end)
// ------------------------------------------
const nextHeroSlide = function () {
  if (heroCurrentSlide === heroMaxSlide) {
    heroCurrentSlide = 0;
  } else {
    heroCurrentSlide++;
  }

  goToHeroSlide(heroCurrentSlide);
  updateHeroDots();
};

// ------------------------------------------
// TASK 4: Previous hero slide (loop to max at start)
// ------------------------------------------
const prevHeroSlide = function () {
  if (heroCurrentSlide === 0) {
    heroCurrentSlide = heroMaxSlide;
  } else {
    heroCurrentSlide--;
  }

  goToHeroSlide(heroCurrentSlide);
  updateHeroDots();
};

// ------------------------------------------
// TASK 5: Create hero dots
// ------------------------------------------
const createHeroDots = function () {
  heroSlides.forEach(function (_, i) {
    heroDots.insertAdjacentHTML(
      'beforeend',
      `<button class = "slider-dot" data-slide="${i}"></button>`,
    );
  });
};

// ------------------------------------------
// TASK 6: Update hero dots (active state)
// ------------------------------------------
const updateHeroDots = function () {
  document.querySelectorAll('.slider-dot').forEach(function (dot) {
    dot.classList.remove('active');
  });

  document
    .querySelector(`.slider-dot[data-slide="${heroCurrentSlide}"]`)
    .classList.add('active');
};

document.querySelector('.slider-dots').addEventListener('click', function (e) {
  if (e.target.classList.contains('slider-dot')) {
    heroCurrentSlide = Number(e.target.dataset.slide);
    goToHeroSlide(heroCurrentSlide);
    updateHeroDots();
  }
});

const initHeroSlider = function () {
  goToHeroSlide(0);
  createHeroDots();
  updateHeroDots();
};

initHeroSlider();

// ------------------------------------------
// TASK 7: Hero arrow button listeners
// ------------------------------------------
heroRight.addEventListener('click', nextHeroSlide);
heroLeft.addEventListener('click', prevHeroSlide);

document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowRight') nextHeroSlide();
  e.key === 'ArrowLeft' && prevHeroSlide();
});

// ============================================
// SLIDER 2: PRODUCTS CAROUSEL
// Horizontal scroll, shows multiple items
// Different technique: translateX on track
// ============================================

// DOM Elements
const productsTrack = document.getElementById('productsTrack');
const productsLeft = document.getElementById('productsLeft');
const productsRight = document.getElementById('productsRight');
const productCards = document.querySelectorAll('.product-card');

// State
let productsPosition = 0;
const cardWidth = 300 + 24; // card width + margin
const visibleCards = 3; // how many cards visible at once
const maxPosition = (productCards.length - visibleCards) * cardWidth;

// ------------------------------------------
// TASK 10: Move products track right
// Increase productsPosition by cardWidth
// Don't go past maxPosition
// Set transform: translateX(-${productsPosition}px)
// ------------------------------------------
const nextProduct = function () {
  if (productsPosition < maxPosition) {
    productsPosition += cardWidth;
    productsTrack.style.transform = `translateX(-${productsPosition}px)`;
  }
};

// ------------------------------------------
// TASK 11: Move products track left
// Decrease productsPosition by cardWidth
// Don't go below 0
// ------------------------------------------
const prevProduct = function () {
  if (productsPosition > 0) {
    productsPosition -= cardWidth;
    productsTrack.style.transform = `translateX(-${productsPosition}px)`;
  }
};

// ------------------------------------------
// TASK 12: Products arrow button listeners
// ------------------------------------------
productsRight.addEventListener('click', nextProduct);
productsLeft.addEventListener('click', prevProduct);

// ============================================
// SLIDER 3: TESTIMONIALS
// Fade transition (not slide)
// Uses opacity + active class
// ============================================

// DOM Elements
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const testimonialsDots = document.getElementById('testimonialsDots');

// State
let testimonialCurrent = 0;
const testimonialMax = testimonialSlides.length - 1;

// ------------------------------------------
// TASK 13: Go to testimonial slide
// Remove 'active' class from all slides
// Add 'active' class to target slide
// (CSS handles the fade animation)
// ------------------------------------------
const goToTestimonial = function (slideNum) {
  testimonialSlides.forEach(function (slide) {
    slide.classList.remove('active');
  });
  testimonialSlides[slideNum].classList.add('active');
};

// ------------------------------------------
// TASK 14: Next testimonial (loop at end)
// ------------------------------------------
const nextTestimonial = function () {
  if (testimonialCurrent === testimonialMax) {
    testimonialCurrent = 0;
  } else {
    testimonialCurrent++;
  }
  goToTestimonial(testimonialCurrent);
  updateTestimonialDots();
};

// ------------------------------------------
// TASK 15: Create testimonial dots
// ------------------------------------------
const createTestimonialDots = function () {
  testimonialSlides.forEach(function (_, i) {
    testimonialsDots.insertAdjacentHTML(
      'beforeend',
      `<button class = "slider-dot" data-slide="${i}"></button>`,
    );
  });
};

// ------------------------------------------
// TASK 16: Update testimonial dots
// ------------------------------------------
const updateTestimonialDots = function () {
  testimonialsDots.querySelectorAll('.slider-dot').forEach(function (dot) {
    dot.classList.remove('active');
  });

  testimonialsDots
    .querySelector(`.slider-dot[data-slide="${testimonialCurrent}"]`)
    .classList.add('active');
};

// ------------------------------------------
// TASK 17: Testimonial dot click handler
// ------------------------------------------
testimonialsDots.addEventListener('click', function (e) {
  if (e.target.classList.contains('slider-dot')) {
    testimonialCurrent = Number(e.target.dataset.slide);
    goToTestimonial(testimonialCurrent);
    updateTestimonialDots();
  }
});

// ------------------------------------------
// TASK 18: Auto-play testimonials
// Use setInterval to call nextTestimonial every 5 seconds
// ------------------------------------------
let testimonialInterval;

const startTestimonialAutoPlay = function () {
  testimonialInterval = setInterval(nextTestimonial, 5000);
};

startTestimonialAutoPlay();
// ------------------------------------------
// TASK 19: Initialize testimonials
// ------------------------------------------
const initTestimonial = function () {
  goToTestimonial(0);
  createTestimonialDots();
  updateTestimonialDots();
};

initTestimonial();
// ============================================
// SLIDER 4: IMAGE GALLERY WITH THUMBNAILS
// Click thumbnails to navigate
// ============================================

// DOM Elements
const gallerySlides = document.querySelectorAll('.gallery-slide');
const galleryThumbs = document.querySelectorAll('.gallery-thumb');
const galleryLeft = document.getElementById('galleryLeft');
const galleryRight = document.getElementById('galleryRight');

// State
let galleryCurrent = 0;
const galleryMax = gallerySlides.length - 1;

// ------------------------------------------
// TASK 20: Position gallery slides
// Same as hero slider
// ------------------------------------------
const initGallerySlider = function () {
  goToGallerySlide(0);
  updateGalleryThumbs(galleryCurrent);
};

// ------------------------------------------
// TASK 21: Go to gallery slide
// Move slides + update active thumbnail
// ------------------------------------------
const goToGallerySlide = function (slideNum) {
  gallerySlides.forEach(function (slide, i) {
    slide.style.transform = `translateX(${100 * (i - slideNum)}%)`;
  });
};

// ------------------------------------------
// TASK 22: Update active thumbnail
// Remove 'active' from all thumbs
// Add 'active' to current thumb
// ------------------------------------------
const updateGalleryThumbs = function () {
  galleryThumbs.forEach(function (thumb, i) {
    thumb.classList.remove('active');
  });
  galleryThumbs[galleryCurrent].classList.add('active');
};

// ------------------------------------------
// TASK 23: Next/Previous gallery slide
// ------------------------------------------
const nextGallerySlide = function () {
  if (galleryCurrent === galleryMax) {
    galleryCurrent = 0;
  } else {
    galleryCurrent++;
  }

  goToGallerySlide(galleryCurrent);
  updateGalleryThumbs();
};

const prevGallerySlide = function () {
  if (galleryCurrent === 0) {
    galleryCurrent = galleryMax;
  } else {
    galleryCurrent--;
  }

  goToGallerySlide(galleryCurrent);
  updateGalleryThumbs();
};

// ------------------------------------------
// TASK 24: Gallery arrow button listeners
// ------------------------------------------
galleryRight.addEventListener('click', nextGallerySlide);
galleryLeft.addEventListener('click', prevGallerySlide);

document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowRight') nextGallerySlide();
  e.key === 'ArrowLeft' && prevGallerySlide();
});

// ------------------------------------------
// TASK 25: Thumbnail click handler
// Get slide number from data-slide attribute
// Go to that slide
// ------------------------------------------
galleryThumbs.forEach(function (thumb) {
  thumb.addEventListener('click', function (e) {
    galleryCurrent = Number(thumb.dataset.slide);
    goToGallerySlide(galleryCurrent);
    updateGalleryThumbs();
  });
});

// ------------------------------------------
// TASK 26: Initialize gallery
// ------------------------------------------
initGallerySlider();

// ============================================
// BONUS TASKS
// ============================================

// ------------------------------------------
// BONUS 2: Pause testimonial auto-play on hover
// ------------------------------------------
document
  .querySelector('.testimonials-slider')
  .addEventListener('mouseenter', function () {
    clearInterval(testimonialInterval);
    console.log('PAUSED');
  });

document
  .querySelector('.testimonials-slider')
  .addEventListener('mouseleave', function () {
    clearInterval(testimonialInterval);
    testimonialInterval = setInterval(nextTestimonial, 5000);
    console.log('RESUMED');
  });
// ------------------------------------------
// BONUS 3: Touch/swipe support for mobile
// (Advanced - research touchstart, touchmove, touchend)
// ------------------------------------------

console.log('Slider Practice loaded! Complete all tasks. 🚀');
