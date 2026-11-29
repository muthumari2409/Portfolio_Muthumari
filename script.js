
document.addEventListener("DOMContentLoaded", () => {

  // ========================================
  // PAGE LOADER
  // ========================================

  const loader = document.querySelector(".page-loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader?.classList.add("loaded");
    }, 450);
  });

  // Safety fallback for loader
  setTimeout(() => {
    loader?.classList.add("loaded");
  }, 2500);

  // ========================================
  // FOOTER YEAR
  // ========================================

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // ========================================
  // MOBILE MENU
  // ========================================

  const menuToggle = document.getElementById("menuToggle");
  const navbar = document.getElementById("navbar");

  menuToggle?.addEventListener("click", () => {
    navbar?.classList.toggle("open");

    const icon = menuToggle.querySelector("i");

    if (icon) {
      icon.className = navbar?.classList.contains("open")
        ? "fa-solid fa-xmark"
        : "fa-solid fa-bars";
    }
  });

  // Close menu when a navigation link is clicked
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navbar?.classList.remove("open");

      const icon = menuToggle?.querySelector("i");

      if (icon) {
        icon.className = "fa-solid fa-bars";
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", event => {
    if (
      navbar &&
      menuToggle &&
      navbar.classList.contains("open") &&
      !navbar.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      navbar.classList.remove("open");

      const icon = menuToggle.querySelector("i");

      if (icon) {
        icon.className = "fa-solid fa-bars";
      }
    }
  });

  // ========================================
  // SCROLL REVEAL
  // ========================================

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("active");
    });
  }

  // ========================================
  // HEADER SCROLL EFFECT
  // ========================================

  const header = document.getElementById("header");

  function handleScroll() {
    const scrollY = window.scrollY;

    header?.classList.toggle("scrolled", scrollY > 40);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  handleScroll();

  // ========================================
  // ACTIVE NAVIGATION
  // ========================================

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateActiveNav() {
    let currentSection = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 160;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionBottom
      ) {
        currentSection = section.getAttribute("id");
      }
    });

    if (window.scrollY < 150) {
      currentSection = "home";
    }

    navLinks.forEach(link => {
      link.classList.remove("active");

      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });

  updateActiveNav();

  // ========================================
  // BACK TO TOP
  // ========================================

  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    backToTop?.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // ========================================
  // CHURN DASHBOARD MODAL
  // ========================================

  const churnModal = document.getElementById("churnModal");
  const modalClose = document.getElementById("modalClose");
  const modalBackdrop = churnModal?.querySelector(".modal-backdrop");
  const churnButtons = document.querySelectorAll('[data-open="churn"]');

  function openChurnModal() {
    if (!churnModal) return;

    churnModal.classList.add("open");
    document.body.classList.add("modal-open");
  }

  function closeChurnModal() {
    if (!churnModal) return;

    churnModal.classList.remove("open");
    document.body.classList.remove("modal-open");
  }

  churnButtons.forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      openChurnModal();
    });
  });

  modalClose?.addEventListener("click", closeChurnModal);
  modalBackdrop?.addEventListener("click", closeChurnModal);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeChurnModal();
    }
  });

  // ========================================
  // SMOOTH SCROLL
  // ========================================

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", event => {
      const targetId = anchor.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // ========================================
  // PROJECT CARD SUBTLE POINTER EFFECT
  // ========================================

  document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  // ========================================
  // PROFILE IMAGE CHECK
  // ========================================

  const profileImage = document.querySelector(".profile-frame-inner img");

  if (profileImage) {
    profileImage.addEventListener("load", () => {
      profileImage.classList.add("loaded");
    });

    if (profileImage.complete) {
      profileImage.classList.add("loaded");
    }
  }

  // ========================================
  // CONSOLE
  // ========================================

  console.log(
    "%c Muthumari M | Portfolio Loaded Successfully ",
    "color:#4da3ff;font-size:14px;font-weight:bold;background:#0b1220;padding:10px;border-radius:5px;"
  );

});
