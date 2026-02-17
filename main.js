/* ============================================
   SWED Initiative — Main JavaScript
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. SCROLL REVEAL ANIMATIONS
  // ==========================================
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ==========================================
  // 2. NAVIGATION — Scroll State
  // ==========================================
  const nav = document.getElementById("mainNav");

  const handleNavScroll = () => {
    if (window.scrollY > 60) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleNavScroll, { passive: true });
  handleNavScroll();

  // ==========================================
  // 3. NAVIGATION — Mobile Toggle
  // ==========================================
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    // Close mobile nav on link click
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // ==========================================
  // 4. WHAT WE DO — Interactive Panels
  // ==========================================
  const navItems = document.querySelectorAll(".what-we-do__nav-item");
  const panels = document.querySelectorAll(".what-we-do__panel");
  const accordionContents = document.querySelectorAll(
    ".what-we-do__accordion-content",
  );

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      const panelId = item.dataset.panel;

      // Update nav active state
      navItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");

      // Update desktop panels
      panels.forEach((p) => p.classList.remove("active"));
      const targetPanel = document.querySelector(
        `[data-panel-content="${panelId}"]`,
      );
      if (targetPanel) {
        targetPanel.classList.add("active");
      }

      // Update mobile accordion
      accordionContents.forEach((a) => a.classList.remove("active"));
      const targetAccordion = document.querySelector(
        `[data-accordion="${panelId}"]`,
      );
      if (targetAccordion) {
        targetAccordion.classList.add("active");
      }
    });
  });

  // ==========================================
  // 5. FLAGSHIP PROGRAMS — Horizontal Scroll + Dots
  // ==========================================
  const programsScroller = document.getElementById("programsScroller");
  const programsDots = document.querySelectorAll(".programs__dot");
  const slides = document.querySelectorAll(".programs__slide");

  // Dot navigation click
  programsDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const slideIndex = parseInt(dot.dataset.slide);
      const targetSlide = slides[slideIndex];
      if (targetSlide && programsScroller) {
        programsScroller.scrollTo({
          left: targetSlide.offsetLeft,
          behavior: "smooth",
        });
      }
    });
  });

  // Update active dot on scroll
  if (programsScroller) {
    let scrollTimeout;
    programsScroller.addEventListener(
      "scroll",
      () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          const scrollLeft = programsScroller.scrollLeft;
          const scrollWidth = programsScroller.scrollWidth;
          const clientWidth = programsScroller.clientWidth;
          const totalScrollable = scrollWidth - clientWidth;

          let activeIndex = 0;
          if (totalScrollable > 0) {
            activeIndex = Math.round(
              (scrollLeft / totalScrollable) * (slides.length - 1),
            );
          }
          activeIndex = Math.max(0, Math.min(activeIndex, slides.length - 1));

          programsDots.forEach((d, i) => {
            d.classList.toggle("active", i === activeIndex);
          });
        }, 50);
      },
      { passive: true },
    );

    // Auto-scroll programs every 5 seconds
    let currentSlide = 0;
    let autoScrollInterval;

    const autoScrollPrograms = () => {
      currentSlide = (currentSlide + 1) % slides.length;
      const targetSlide = slides[currentSlide];
      if (targetSlide) {
        programsScroller.scrollTo({
          left: targetSlide.offsetLeft,
          behavior: 'smooth'
        });
      }
    };

    const startAutoScroll = () => {
      autoScrollInterval = setInterval(autoScrollPrograms, 5000);
    };

    const stopAutoScroll = () => {
      clearInterval(autoScrollInterval);
    };

    // Pause on hover, resume on leave
    programsScroller.addEventListener('mouseenter', stopAutoScroll);
    programsScroller.addEventListener('mouseleave', startAutoScroll);

    // Sync currentSlide when user scrolls manually
    programsScroller.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const scrollLeft = programsScroller.scrollLeft;
        const scrollWidth = programsScroller.scrollWidth;
        const clientWidth = programsScroller.clientWidth;
        const totalScrollable = scrollWidth - clientWidth;
        if (totalScrollable > 0) {
          currentSlide = Math.round((scrollLeft / totalScrollable) * (slides.length - 1));
          currentSlide = Math.max(0, Math.min(currentSlide, slides.length - 1));
        }
      }, 100);
    }, { passive: true });

    startAutoScroll();
  }

  // ==========================================
  // 6. PARTNERS MARQUEE — Clone for Seamless Loop
  // ==========================================
  const partnersTrack = document.getElementById("partnersTrack");

  if (partnersTrack) {
    const items = partnersTrack.innerHTML;
    partnersTrack.innerHTML = items + items; // Duplicate for seamless loop
  }

  // ==========================================
  // 6b. DEV CONTEXT — Image Strip Scroll Arrow
  // ==========================================
  const contextStrip = document.getElementById('contextStrip');
  const stripScrollBtn = document.getElementById('stripScrollBtn');

  if (contextStrip && stripScrollBtn) {
    stripScrollBtn.addEventListener('click', () => {
      contextStrip.scrollBy({ left: 380, behavior: 'smooth' });
    });

    // Hide arrow when scrolled to end
    contextStrip.addEventListener('scroll', () => {
      const maxScroll = contextStrip.scrollWidth - contextStrip.clientWidth;
      if (contextStrip.scrollLeft >= maxScroll - 10) {
        stripScrollBtn.classList.add('hidden');
      } else {
        stripScrollBtn.classList.remove('hidden');
      }
    }, { passive: true });
  }

  // ==========================================
  // 7. NEWSLETTER FORM — Basic UX
  // ==========================================
  const newsletterForm = document.getElementById("newsletterForm");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector("input");
      const button = newsletterForm.querySelector("button");
      const originalText = button.textContent;

      if (input.value && input.checkValidity()) {
        button.textContent = "Subscribed ✓";
        button.style.background = "#6F8F7D";
        input.value = "";

        setTimeout(() => {
          button.textContent = originalText;
          button.style.background = "";
        }, 3000);
      }
    });
  }

  // ==========================================
  // 8. SMOOTH SCROLL for Anchor Links
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (href === "#") return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const navHeight = nav ? nav.offsetHeight : 0;
        const targetPosition =
          target.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
});
