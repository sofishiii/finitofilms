
window.addEventListener('DOMContentLoaded', () => {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.error('GSAP or ScrollTrigger is not loaded.');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const landing = document.getElementById('landing');
  const mainSite = document.getElementById('main-site');

  const setupAnimations = () => {
    const animateFromTo = (selector, fromVars, toVars, triggerConfig) => {
      const els = gsap.utils.toArray(selector);
      if (els.length === 0) {
        console.warn(`Selector '${selector}' not found in DOM.`);
      }
      els.forEach(el => {
        gsap.fromTo(el,
          { ...fromVars, immediateRender: false },
          { ...toVars,
            scrollTrigger: {
              trigger: el,
              // default start if not provided
              start: triggerConfig.start || "top 90%",
              // default end if provided or same as start
              end: triggerConfig.end || triggerConfig.start || null,
              toggleActions: triggerConfig.toggleActions || "play none none none",
              scrub: triggerConfig.scrub || false,
              // debug markers
              markers: triggerConfig.markers !== undefined ? triggerConfig.markers : false
            }
          }
        );
      });
    };

    // animation .autoDisplay
    animateFromTo(".autoDisplay",
      { opacity: 0, y: 200, scale: 0.5 },
      { opacity: 1, y: 0, scale: 1, duration: 1 },
      { start: "top 10%", end: "top 80%", markers: false }
    );

    // animation .autoBlur
    animateFromTo(".autoBlur",
      { opacity: 0, y: 50, scale: 0.8, filter: "blur(10px)" },
      { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 1 },
      { start: "top 90%", markers: false }
    );

    // animation .autoTakeFull
    animateFromTo(".autoTakeFull",
      { scale: 0.8 },
      { scale: 1, duration: 1 },
      { start: "top 90%", markers: false }
    );
  };

  const hideLanding = () => {
    if (!landing || !mainSite) {
      console.warn('Landing or main-site elements not found.');
      setupAnimations(); // still try animations in case no landing screen
      return;
    }
    setTimeout(() => {
      landing.style.opacity = '0';
      landing.addEventListener('transitionend', () => {
        landing.style.display = 'none';
        mainSite.classList.remove('hidden');
        
        // Refresh ScrollTrigger now layout is shown
        ScrollTrigger.refresh();
        console.log('Landing hidden, mainSite shown. ScrollTrigger refreshed.');

        setupAnimations(); // now set up animations after main content visible
      }, { once: true });
    }, 3000);
  };

  hideLanding();

  // Nav toggle (kept)
  const menuToggle = document.getElementById('menu-toggle');
  const sideNav = document.getElementById('side-nav');
  if (menuToggle && sideNav) {
    menuToggle.addEventListener('click', () => {
      sideNav.classList.toggle('open');
    });
    sideNav.addEventListener('mouseleave', () => {
      sideNav.classList.remove('open');
    });
  }

});


gsap.registerPlugin(ScrollTrigger);

gsap.fromTo(".image-box.autoTakeFull img", 
  { scaleX: 1 }, 
  {
    scaleX: window.innerWidth / document.querySelector(".image-box.autoTakeFull img").offsetWidth, 
    // or just a value like scaleX: 2 etc if you want it double, etc
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".autoBlur",
      start: "top bottom",
      end: "top top",
      scrub: true
    }
  }
);

document.querySelectorAll('#side-nav a').forEach(link => {
  link.addEventListener('click', () => {
    sideNav.classList.remove('open');
  });
});
