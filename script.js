(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector("#site-header");
  const nav = document.querySelector("#primary-nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const audio = new Audio("assets/audio/Alipin.m4a");
  audio.loop = true;
  let audioStarted = false;

function initLoadingAnimation() {
  const loader = document.querySelector("#page-loader");

  const hideLoader = () => {
    loader.classList.add("is-hidden");

    window.setTimeout(() => {
      loader.remove();
    }, 600);
  };

  if (window.gsap && !reducedMotion) {
    window.gsap.timeline({ onComplete: hideLoader })
    .to(".loader-heart", {
      scale: 1.22,
      duration: 0.12,
      ease: "power2.out"
    })
    .to(".loader-heart", {
      scale: 1,
      duration: 0.12,
      ease: "power2.in"
    })
    .to(".loader-heart", {
      scale: 1.12,
      duration: 0.12,
      ease: "power2.out"
    })
    .to(".loader-heart", {
      scale: 1,
      duration: 0.45,
      ease: "power2.inOut"
    })
    .repeat(2);

    return;
  }

  window.setTimeout(hideLoader, reducedMotion ? 250 : 700);
}


function initHeroAnimation() {
  if (!window.gsap || !window.ScrollTrigger) return;

  const gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);

  const heading = document.querySelector("#hero-title");
  const text = heading.dataset.reveal;

  heading.setAttribute("aria-label", text);
  heading.innerHTML = `${text.split(/\s+/).map((word) => `<span class="hero-word">${[...word].map((letter) => `<span class="hero-letter" aria-hidden="true">${letter}</span>`).join("")}</span>`).join(" ")} <span class="heart-accent" aria-hidden="true">♥</span>`;

  const media = gsap.matchMedia();

  media.add("(prefers-reduced-motion: no-preference)", () => {

    // Hide before animation starts
    gsap.set([
      ".hero-letter",
      ".heart-accent",
      ".hero-subtitle",
      ".hero-button",
      ".hero .eyebrow",
      ".hero-bottom-note"
    ], {
      opacity: 0
    });


    // Wait until loader fade is done
const timeline = gsap.timeline({
  delay: 3.95,
  defaults: {
    ease: "power3.out"
  }
});

timeline
  .to(".hero .eyebrow", {
    opacity: 1,
    duration: 0.6
  })
  .to(".hero-letter", {
    y: 0,
    opacity: 1,
    rotateX: 0,
    stagger: 0.045,
    duration: 0.75
  }, "-=0.15")
.to(".heart-accent", {
    scale: 1,
    opacity: 1,
    duration: 0.5,
    ease: "back.out(1.7)"
    }, "-=0.3")
  .to(".hero-subtitle", {
    y: 0,
    opacity: 1,
    duration: 0.65
  }, "-=0.2")
  .to(".hero-button", {
    scale: 1,
    opacity: 1,
    duration: 0.65
  }, "-=0.15")
  .to(".hero-bottom-note", {
    opacity: 1,
    duration: 0.66
  }, "-=0.1");


    gsap.to(".hero-orbit span", {
      x: "random(-16, 16)",
      y: "random(-22, 22)",
      rotation: "random(-20, 20)",
      scale: "random(0.88, 1.16)",
      duration: "random(2.4, 3.8)",
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: 0.18
    });


    gsap.to(".hero-glow-one", {
      x: 30,
      y: -24,
      scale: 1.22,
      duration: 3.8,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });

    gsap.to(".hero-glow-two", {
      x: -26,
      y: 22,
      scale: 1.16,
      duration: 4.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });


    gsap.to(".hero-outline-one", {
      rotation: 360,
      duration: 26,
      ease: "none",
      repeat: -1
    });

    gsap.to(".hero-outline-two", {
      rotation: -360,
      duration: 32,
      ease: "none",
      repeat: -1
    });

    gsap.to(".hero-outline-one", {
      x: 24,
      y: -18,
      duration: 4.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });

    gsap.to(".hero-outline-two", {
      x: -20,
      y: 16,
      duration: 4.8,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    });


    gsap.to(".hero-outline-three", {
      rotation: -360,
      x: 12,
      y: -10,
      duration: 29,
      ease: "none",
      yoyo: true,
      repeat: -1
    });

    gsap.to(".hero-outline-four", {
      rotation: 360,
      x: -12,
      y: 10,
      duration: 33,
      ease: "none",
      yoyo: true,
      repeat: -1
    });


    const desktop = gsap.matchMedia();

    desktop.add("(min-width: 761px) && (hover: hover)", () => {
      const onMove = (event) => {
        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;

        gsap.to(".hero-orbit", {
          x: x * 16,
          y: y * 16,
          duration: 0.8,
          ease: "power2.out",
          overwrite: "auto"
        });
      };

      window.addEventListener("pointermove", onMove, { passive: true });

      return () => {
        window.removeEventListener("pointermove", onMove);
        gsap.set(".hero-orbit", { clearProps: "transform" });
      };
    });

    return () => desktop.revert();

  });
}

  function initScrollAnimations() {
    if (!window.gsap || !window.ScrollTrigger || reducedMotion) return;
    const { gsap } = window;
    gsap.registerPlugin(window.ScrollTrigger);
    const media = gsap.matchMedia();
    const animateSections = (isMobile) => {
      const startAfterQuarter = (element) => () => `top+=${Math.round(element.offsetHeight * 0.28)} bottom`;
      const distance = isMobile ? 22 : 42;
      gsap.utils.toArray(".section-pad").forEach((section) => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: section,
            start: startAfterQuarter(section),
            end: () => `+=${Math.round(Math.max(section.offsetHeight * 0.9, window.innerHeight * 0.9))}`,
            scrub: isMobile ? 0.55 : 0.85,
            invalidateOnRefresh: true
          }
        });
        const eyebrow = section.querySelector(".section-eyebrow");
        const title = section.querySelector(".section-title");
        const bodyCopy = section.querySelector(".about-description, .gallery-intro, .wish-intro");
        if (eyebrow) timeline.fromTo(eyebrow, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0);
        if (title) {
          timeline.fromTo(title, { y: distance, rotationX: isMobile ? 0 : -8, opacity: 0 }, { y: 0, rotationX: 0, opacity: 1, duration: 0.75 }, 0.08);
          const highlight = title.querySelector("em");
          if (highlight) timeline.fromTo(highlight, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.6)" }, 0.34);
        }
        if (bodyCopy) timeline.fromTo(bodyCopy, { y: isMobile ? 14 : 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, 0.28);

        const qualityCards = section.querySelector(".qualities");
        if (qualityCards) {
          timeline.fromTo(section.querySelector(".about-photo"), {
            x: isMobile ? -16 : -38, y: 18, rotation: isMobile ? 0 : -2, scale: isMobile ? 0.97 : 0.93, opacity: 0
          }, {
            x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.9
          }, 0.12);
          timeline.fromTo(qualityCards.children, {
            y: isMobile ? 18 : 32, scale: 0.88, opacity: 0
          }, {
            y: 0, scale: 1, opacity: 1, stagger: 0.11, duration: 0.65, ease: "back.out(1.45)"
          }, 0.48);
        }

        const memorySlider = section.querySelector(".memory-slider");
        if (memorySlider) {
          timeline.fromTo(memorySlider, {
            x: isMobile ? 0 : 24, y: isMobile ? 24 : 42, scale: 0.97, opacity: 0
          }, {
            x: 0, y: 0, scale: 1, opacity: 1, duration: 0.85
          }, 0.42);
          timeline.fromTo(section.querySelector(".slider-controls"), {
            y: 16, opacity: 0
          }, {
            y: 0, opacity: 1, duration: 0.55
          }, 0.78);
        }

        const wishes = section.querySelector(".wish-list");
        if (wishes) {
          timeline.fromTo(wishes.children, {
            x: (index) => (index % 2 === 0 ? -1 : 1) * (isMobile ? 12 : 34),
            y: isMobile ? 12 : 20,
            rotation: (index) => (index % 2 === 0 ? -1 : 1) * (isMobile ? 0.4 : 1.5),
            scale: 0.96,
            opacity: 0
          }, {
            x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, stagger: 0.14, duration: 0.72, ease: "back.out(1.35)"
          }, 0.44);
          timeline.fromTo(section.querySelector("#surprise-button"), {
            y: 22, scale: 0.88, opacity: 0
          }, {
            y: 0, scale: 1, opacity: 1, duration: 0.65, ease: "back.out(1.7)"
          }, 1.12);
        }
      });

      const footerTimeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: ".site-footer",
          start: startAfterQuarter(document.querySelector(".site-footer")),
          end: "bottom bottom",
          scrub: isMobile ? 0.45 : 0.75,
          invalidateOnRefresh: true
        }
      });
      footerTimeline.fromTo(".footer-top > *", {
        y: isMobile ? 16 : 30, opacity: 0
      }, {
        y: 0, opacity: 1, stagger: 0.12, duration: 0.65
      }).fromTo(".footer-bottom > *", {
        y: 12, opacity: 0
      }, {
        y: 0, opacity: 1, stagger: 0.08, duration: 0.45
      }, "-=0.15");
      gsap.to(".photo-stamp", {
        y: -12,
        rotation: -10,
        scale: 1.06,
        duration: 1.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        scrollTrigger: { trigger: "#about", start: startAfterQuarter(document.querySelector("#about")), end: "bottom top", toggleActions: "play pause resume pause" }
      });
      gsap.to(".photo-note span:last-child", {
        y: -3,
        scale: 1.32,
        rotation: -18,
        duration: 0.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        scrollTrigger: { trigger: "#about", start: startAfterQuarter(document.querySelector("#about")), end: "bottom top", toggleActions: "play pause resume pause" }
      });
      gsap.to(".wish-sparkles span", {
        y: (index) => (index % 2 === 0 ? -18 : 18),
        rotation: (index) => (index % 2 === 0 ? 20 : -20),
        scale: (index) => (index % 2 === 0 ? 1.2 : 0.9),
        duration: 1.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.18,
        scrollTrigger: { trigger: "#wish", start: startAfterQuarter(document.querySelector("#wish")), end: "bottom top", toggleActions: "play pause resume pause" }
      });
      gsap.to(".footer-top h2 span", {
        scale: 1.28,
        rotation: 16,
        duration: 0.8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        scrollTrigger: { trigger: ".site-footer", start: startAfterQuarter(document.querySelector(".site-footer")), end: "bottom top", toggleActions: "play pause resume pause" }
      });
      gsap.to(".hero-orbit", {
        yPercent: -7,
        ease: "none",
        scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 0.7 }
      });
    };

    media.add("(min-width: 761px)", () => animateSections(false));
    media.add("(max-width: 760px)", () => animateSections(true));
  }

  function initGallery() {
    const slider = document.querySelector(".memory-slider");
    if (!slider) return;
    if (!window.jQuery || !window.jQuery.fn || !window.jQuery.fn.slick) {
      console.error("Slick carousel could not be loaded.");
      return;
    }

    const $slider = window.jQuery(slider);
    const cards = [...slider.querySelectorAll(".memory-card")];
    cards.forEach((card, index) => {
      card.dataset.galleryIndex = String(index);
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", `Open memory ${index + 1} in photo gallery`);
    });

    const toggle = document.querySelector("#marquee-toggle");
    let paused = reducedMotion;
    let marqueeAnimation;
    let resizeTimer;

    $slider.slick({
      accessibility: true,
      arrows: false,
      dots: false,
      infinite: true,
      autoplay: false,
      speed: 0,
      slidesToShow: 3,
      slidesToScroll: 1,
      swipeToSlide: true,
      responsive: [
        { breakpoint: 900, settings: { slidesToShow: 2 } },
        { breakpoint: 560, settings: { slidesToShow: 1 } }
      ]
    });

    initGalleryViewer(cards);

    const startMarquee = () => {
      const carousel = $slider.slick("getSlick");
      const track = slider.querySelector(".slick-track");
      if (!track || carousel.slideCount < 2) return;

      const startX = carousel.getLeft(0);
      const stepWidth = Math.abs(carousel.getLeft(1) - startX);
      const distance = stepWidth * carousel.slideCount;
      if (!distance) return;

      if (marqueeAnimation) marqueeAnimation.cancel();
      marqueeAnimation = track.animate([
        { transform: `translate3d(${startX}px, 0, 0)` },
        { transform: `translate3d(${startX - distance}px, 0, 0)` }
      ], {
        duration: distance / 55 * 1000,
        iterations: Infinity,
        easing: "linear"
      });
      if (paused) marqueeAnimation.pause();
    };

    startMarquee();

    if (paused) {
      toggle.setAttribute("aria-pressed", "false");
      toggle.setAttribute("aria-label", "Resume scrolling memories");
      toggle.querySelector("i").className = "fa-solid fa-play";
    }

    toggle.addEventListener("click", () => {
      paused = !paused;
      if (marqueeAnimation) marqueeAnimation[paused ? "pause" : "play"]();
      toggle.setAttribute("aria-pressed", String(!paused));
      toggle.setAttribute("aria-label", paused ? "Resume scrolling memories" : "Pause scrolling memories");
      toggle.querySelector("i").className = paused ? "fa-solid fa-play" : "fa-solid fa-pause";
    });

    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        $slider.slick("setPosition");
        startMarquee();
      }, 180);
    }, { passive: true });

    /*
    // Previous Slick carousel settings backup
    $slider.slick({
      accessibility: true,
      arrows: true,
      prevArrow: window.jQuery(".slider-prev"),
      nextArrow: window.jQuery(".slider-next"),
      dots: true,
      infinite: true,
      autoplay: true,
      autoplaySpeed: 4200,
      speed: 650,
      slidesToShow: 3,
      slidesToScroll: 1,
      pauseOnFocus: true,
      pauseOnHover: true,
      responsive: [
        { breakpoint: 900, settings: { slidesToShow: 2 } },
        { breakpoint: 560, settings: { slidesToShow: 1, centerMode: true, centerPadding: "8%" } }
      ]
    });
    */
  }

  function initGalleryViewer(cards) {
    const dialog = document.querySelector("#gallery-dialog");
    const mainSlider = dialog.querySelector("#gallery-main-slider");
    const thumbnailSlider = dialog.querySelector("#gallery-thumbnail-slider");
    const counter = dialog.querySelector("#gallery-counter");
    const $main = window.jQuery(mainSlider);
    const $thumbnails = window.jQuery(thumbnailSlider);
    const images = cards.map((card) => card.querySelector("img"));
    let initialized = false;
    let returnFocusIndex = 0;

    if (typeof dialog.showModal !== "function") {
      console.error("The photo gallery dialog is not supported by this browser.");
      return;
    }

    const updateCounter = (index) => {
      const current = ((index % images.length) + images.length) % images.length;
      counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
    };

    const buildSlides = (selectedIndex) => {
      images.forEach((source, index) => {
        const mainSlide = document.createElement("div");
        mainSlide.className = "gallery-main-slide";
        const mainImage = source.cloneNode();
        mainImage.loading = index === selectedIndex ? "eager" : "lazy";
        mainImage.decoding = "async";
        mainSlide.append(mainImage);
        mainSlider.append(mainSlide);

        const thumbnailSlide = document.createElement("div");
        thumbnailSlide.className = "gallery-thumbnail-slide";
        const thumbnailButton = document.createElement("button");
        thumbnailButton.className = "gallery-thumbnail";
        thumbnailButton.type = "button";
        thumbnailButton.setAttribute("aria-label", `Show photo ${index + 1}`);
        const thumbnailImage = source.cloneNode();
        thumbnailImage.alt = "";
        thumbnailImage.loading = "lazy";
        thumbnailImage.decoding = "async";
        thumbnailButton.append(thumbnailImage);
        thumbnailSlide.append(thumbnailButton);
        thumbnailSlider.append(thumbnailSlide);
      });
    };

    const initializeSliders = (selectedIndex) => {
      buildSlides(selectedIndex);
      $main.on("afterChange", (_event, _slick, currentSlide) => updateCounter(currentSlide));
      $main.slick({
        accessibility: true,
        adaptiveHeight: false,
        arrows: false,
        asNavFor: "#gallery-thumbnail-slider",
        dots: false,
        fade: true,
        initialSlide: selectedIndex,
        infinite: true,
        slidesToScroll: 1,
        slidesToShow: 1,
        speed: 450
      });
      $thumbnails.slick({
        accessibility: true,
        arrows: false,
        asNavFor: "#gallery-main-slider",
        centerMode: true,
        centerPadding: "0px",
        focusOnSelect: true,
        infinite: true,
        initialSlide: selectedIndex,
        responsive: [
          { breakpoint: 761, settings: { slidesToShow: 3 } }
        ],
        slidesToScroll: 1,
        slidesToShow: 7,
        speed: 350
      });
      initialized = true;
      updateCounter(selectedIndex);
    };

    const openGallery = (index) => {
      const selectedIndex = ((index % images.length) + images.length) % images.length;
      returnFocusIndex = selectedIndex;
      document.body.classList.add("dialog-open");
      dialog.showModal();
      window.requestAnimationFrame(() => {
        if (!initialized) {
          initializeSliders(selectedIndex);
          return;
        }
        $main.slick("slickGoTo", selectedIndex, true);
        $main.slick("setPosition");
        $thumbnails.slick("setPosition");
      });
    };

    dialog.querySelector(".gallery-dialog-close").addEventListener("click", () => dialog.close());
    dialog.querySelector(".gallery-viewer-prev").addEventListener("click", () => {
      if (initialized) $main.slick("slickPrev");
    });
    dialog.querySelector(".gallery-viewer-next").addEventListener("click", () => {
      if (initialized) $main.slick("slickNext");
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("dialog-open");
      cards[returnFocusIndex].focus();
    });

    const slider = document.querySelector(".memory-slider");
    slider.addEventListener("click", (event) => {
      const card = event.target instanceof Element ? event.target.closest(".memory-card") : null;
      if (card && slider.contains(card)) openGallery(Number(card.dataset.galleryIndex));
    });
    slider.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const card = event.target instanceof Element ? event.target.closest(".memory-card") : null;
      if (!card || !slider.contains(card)) return;
      event.preventDefault();
      openGallery(Number(card.dataset.galleryIndex));
    });
  }

  function initSmoothScrolling() {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let scrollTarget = window.scrollY;
    let animationFrame = 0;
    let smoothing = 0.1;

    const animateScroll = () => {
      const distance = scrollTarget - window.scrollY;
      if (Math.abs(distance) < 0.8) {
        window.scrollTo(0, scrollTarget);
        animationFrame = 0;
        return;
      }
      window.scrollTo(0, window.scrollY + distance * smoothing);
      animationFrame = window.requestAnimationFrame(animateScroll);
    };

    const startScroll = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(animateScroll);
    };

    const cancelScroll = () => {
      if (!animationFrame) return;
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      scrollTarget = window.scrollY;
    };

    document.addEventListener("click", (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!link || link.classList.contains("skip-link")) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;

      event.preventDefault();
      if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
      const offset = target.id === "home" ? 0 : header.offsetHeight + 12;
      scrollTarget = Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset);
      if (reducedMotion) {
        window.scrollTo(0, scrollTarget);
        return;
      }
      smoothing = 0.045;
      startScroll();
    });

    window.addEventListener("wheel", (event) => {
      if (!finePointer.matches || reducedMotion || event.ctrlKey || event.shiftKey ||
          document.body.classList.contains("dialog-open") ||
          Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const target = event.target instanceof Element ? event.target : null;
      if (target && target.closest("input, textarea, select, [contenteditable='true'], [role='textbox']")) return;

      let delta = event.deltaY;
      if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) delta *= 16;
      if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) delta *= window.innerHeight;
      if (!delta) return;

      event.preventDefault();
      if (!animationFrame) scrollTarget = window.scrollY;
      smoothing = 0.06;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget = Math.max(0, Math.min(maxScroll, scrollTarget + delta));
      startScroll();
    }, { passive: false });

    window.addEventListener("pointerdown", cancelScroll, { passive: true });
    window.addEventListener("keydown", (event) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) cancelScroll();
    });
  }

  function initNavigation() {
    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !expanded);
    });
    navLinks.forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }));

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
        });
      }, { rootMargin: "-35% 0px -55% 0px" });
      sections.forEach((section) => observer.observe(section));
    }
  }

  function launchHearts() {
    if (reducedMotion) return;
    const dialog = document.querySelector("#surprise-dialog");
    const colors = ["#ffffff", "#f4f4f4", "#dedede", "#c7c7c7"];
    for (let index = 0; index < 24; index += 1) {
      const heart = document.createElement("span");
      heart.className = "floating-heart";
      heart.textContent = index % 3 === 0 ? "♥" : "♡";
      heart.setAttribute("aria-hidden", "true");
      heart.style.left = `${8 + Math.random() * 84}%`;
      heart.style.fontSize = `${18 + Math.random() * 16}px`;
      heart.style.color = colors[index % colors.length];
      dialog.append(heart);
      if (window.gsap) {
        const timeline = window.gsap.timeline({ delay: Math.random() * 0.65, onComplete: () => heart.remove() });
        timeline.fromTo(heart, { y: 0, scale: 0.55, opacity: 0 }, { scale: 1.1, opacity: 0.95, duration: 0.35, ease: "back.out(1.7)" })
          .to(heart, {
            y: -(window.innerHeight * (0.75 + Math.random() * 0.35)),
            x: (Math.random() - 0.5) * 180,
            rotation: (Math.random() - 0.5) * 90,
            scale: 0.85,
            opacity: 0,
            duration: 3.2 + Math.random() * 1.1,
            ease: "power1.out"
          });
      } else {
        heart.animate([{ transform: "translateY(0) scale(.55)", opacity: 0 }, { transform: "translateY(-15vh) scale(1.1)", opacity: .95, offset: .12 }, { transform: `translateY(-${window.innerHeight}px) scale(.85)`, opacity: 0 }], { duration: 4200, easing: "ease-out", delay: Math.random() * 650 }).onfinish = () => heart.remove();
      }
    }
  }

  function launchConfetti() {
    if (reducedMotion) return;
    const canvas = document.querySelector("#confetti-canvas");
    const context = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ["#111111", "#555555", "#999999", "#d4d4d4", "#ffffff"];
    const particles = Array.from({ length: width < 600 ? 70 : 120 }, () => ({
      x: width / 2 + (Math.random() - 0.5) * 80,
      y: height * 0.42,
      vx: (Math.random() - 0.5) * 9,
      vy: -Math.random() * 10 - 4,
      gravity: 0.16 + Math.random() * 0.12,
      size: 3 + Math.random() * 5,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.22,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 1
    }));
    const start = performance.now();
    const draw = (now) => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += particle.gravity;
        particle.rotation += particle.spin;
        particle.opacity = Math.max(0, 1 - (now - start) / 3000);
        context.save();
        context.globalAlpha = particle.opacity;
        context.translate(particle.x, particle.y);
        context.rotate(particle.rotation);
        context.fillStyle = particle.color;
        context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 1.7);
        context.restore();
      });
      if (now - start < 3000) window.requestAnimationFrame(draw);
      else context.clearRect(0, 0, width, height);
    };
    window.requestAnimationFrame(draw);
  }

  function initSurprise() {
    const button = document.querySelector("#surprise-button");
    const dialog = document.querySelector("#surprise-dialog");
    button.addEventListener("click", () => {
      launchConfetti();
      launchHearts();
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
        document.body.classList.add("dialog-open");
      } else {
        window.alert("You make every day special ♥");
      }
    });
    dialog.querySelectorAll("[data-close-dialog]").forEach((closeButton) => closeButton.addEventListener("click", () => dialog.close()));
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
  }

  async function toggleMusic(button) {
    const status = document.querySelector("#music-status");
    if (!audio.paused) {
      audio.pause();
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", "Play birthday soundtrack");
      document.querySelector("#music-label").textContent = "play a little music";
      status.textContent = "Birthday soundtrack paused.";
      return;
    }
    try {
      if (!audioStarted) audio.currentTime = 2;
      await audio.play();
      audioStarted = true;
      button.setAttribute("aria-pressed", "true");
      button.setAttribute("aria-label", "Pause birthday soundtrack");
      document.querySelector("#music-label").textContent = "pause a little music";
      status.textContent = "Birthday soundtrack playing.";
    } catch (error) {
      status.textContent = "The birthday soundtrack could not be played.";
      console.error("Could not start birthday soundtrack:", error);
    }
  }

  function initMusic() {
    document.querySelector("#music-button").addEventListener("click", (event) => toggleMusic(event.currentTarget));
  }

  function initFooter() {
    document.querySelector("#current-year").textContent = new Date().getFullYear();
  }

  function init() {
    initLoadingAnimation();
    initHeroAnimation();
    initScrollAnimations();
    initGallery();
    initSmoothScrolling();
    initNavigation();
    initSurprise();
    initMusic();
    initFooter();
  }

  init();
})();
