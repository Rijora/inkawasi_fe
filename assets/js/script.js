'use strict';



/**
 * PRELOAD
 * 
 * loading will be end after document is loaded
 */

const preloader = document.querySelector("[data-preaload]");

window.addEventListener("load", function () {
  preloader.classList.add("loaded");
  document.body.classList.add("loaded");
});



/**
 * add event listener on multiple elements
 */

const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}



/**
 * NAVBAR
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
}

addEventOnElements(navTogglers, "click", toggleNavbar);



/**
 * HEADER & BACK TOP BTN
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

let lastScrollPos = 0;

const hideHeader = function () {
  const isScrollBottom = lastScrollPos < window.scrollY;
  if (isScrollBottom) {
    header.classList.add("hide");
  } else {
    header.classList.remove("hide");
  }

  lastScrollPos = window.scrollY;
}

window.addEventListener("scroll", function () {
  if (window.scrollY >= 50) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
    hideHeader();
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});



/**
 * HERO SLIDER
 */

const heroSlider = document.querySelector("[data-hero-slider]");
const heroSliderItems = document.querySelectorAll("[data-hero-slider-item]");
const heroSliderPrevBtn = document.querySelector("[data-prev-btn]");
const heroSliderNextBtn = document.querySelector("[data-next-btn]");

let currentSlidePos = 0;
let lastActiveSliderItem = heroSliderItems[0];

const updateSliderPos = function () {
  lastActiveSliderItem.classList.remove("active");
  const activeSliderItem = heroSliderItems[currentSlidePos];
  activeSliderItem.classList.add("active");

  const deferredImage = activeSliderItem.querySelector("img[data-slide-src]");
  if (deferredImage) {
    deferredImage.src = deferredImage.dataset.slideSrc;
    deferredImage.removeAttribute("data-slide-src");
  }

  lastActiveSliderItem = activeSliderItem;
}

const slideNext = function () {
  if (currentSlidePos >= heroSliderItems.length - 1) {
    currentSlidePos = 0;
  } else {
    currentSlidePos++;
  }

  updateSliderPos();
}

heroSliderNextBtn.addEventListener("click", slideNext);

const slidePrev = function () {
  if (currentSlidePos <= 0) {
    currentSlidePos = heroSliderItems.length - 1;
  } else {
    currentSlidePos--;
  }

  updateSliderPos();
}

heroSliderPrevBtn.addEventListener("click", slidePrev);

/**
 * auto slide
 */

let autoSlideInterval;

const autoSlide = function () {
  autoSlideInterval = setInterval(function () {
    slideNext();
  }, 7000);
}

addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseover", function () {
  clearInterval(autoSlideInterval);
});

addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseout", autoSlide);

window.addEventListener("load", autoSlide);



/**
 * PARALLAX EFFECT
 */

const parallaxItems = document.querySelectorAll("[data-parallax-item]");

let x, y;

window.addEventListener("mousemove", function (event) {

  x = (event.clientX / window.innerWidth * 10) - 5;
  y = (event.clientY / window.innerHeight * 10) - 5;

  // reverse the number eg. 20 -> -20, -5 -> 5
  x = x - (x * 2);
  y = y - (y * 2);

  for (let i = 0, len = parallaxItems.length; i < len; i++) {
    x = x * Number(parallaxItems[i].dataset.parallaxSpeed);
    y = y * Number(parallaxItems[i].dataset.parallaxSpeed);
    parallaxItems[i].style.transform = `translate3d(${x}px, ${y}px, 0px)`;
  }

});



/**
 * RESERVATION DATE
 * Keep the sample reservation date from being set in the past.
 */

document.addEventListener('DOMContentLoaded', function() {
  const dateInput = document.querySelector('input[name="reservation-date"]');

  if (dateInput) {
    dateInput.setAttribute('min', new Date().toISOString().split('T')[0]);
  }
});

const lazyBackgroundElements = document.querySelectorAll("[data-background], [data-lazy-backgrounds]");
const lazyImages = document.querySelectorAll("img[data-lazy-src]");

const loadLazyBackground = function (element) {
  if (element.dataset.background) {
    element.style.backgroundImage = `url("${element.dataset.background}")`;
    delete element.dataset.background;
  }

  if (element.hasAttribute("data-lazy-backgrounds")) {
    element.classList.add("lazy-backgrounds-loaded");
    element.removeAttribute("data-lazy-backgrounds");
  }
}

const loadLazyImage = function (image) {
  image.src = image.dataset.lazySrc;
  image.removeAttribute("data-lazy-src");
}

if ("IntersectionObserver" in window) {
  const lazyImageObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        loadLazyImage(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "300px 0px" });

  lazyImages.forEach(function (image) {
    lazyImageObserver.observe(image);
  });

  const lazyBackgroundObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        loadLazyBackground(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "300px 0px" });

  lazyBackgroundElements.forEach(function (element) {
    lazyBackgroundObserver.observe(element);
  });
} else {
  lazyImages.forEach(loadLazyImage);
  lazyBackgroundElements.forEach(loadLazyBackground);
}