/* ============================================================
   Noor — landing page interactions
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Year in footer ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky nav shadow on scroll ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const toggle = document.querySelector(".nav__toggle");
  const mobileMenu = document.getElementById("mobileMenu");

  const closeMenu = () => {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute("aria-expanded", "false");
    mobileMenu.classList.remove("is-open");
    mobileMenu.hidden = true;
  };
  const openMenu = () => {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute("aria-expanded", "true");
    mobileMenu.hidden = false;
    // Force reflow so the class change animates if we add one later
    void mobileMenu.offsetWidth;
    mobileMenu.classList.add("is-open");
  };

  if (toggle && mobileMenu) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      isOpen ? closeMenu() : openMenu();
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- FAQ: only one open at a time ---------- */
  const faqItems = document.querySelectorAll(".faq__item");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---------- Reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    ".section__head, .card, .feature, .step, .testimonial, .hero__card, .about__media, .booking__form, .booking__copy"
  );
  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Booking form ---------- */
  const form = document.getElementById("bookingForm");
  const success = document.getElementById("bookingSuccess");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      // Basic validation
      const required = form.querySelectorAll("[required]");
      let valid = true;
      required.forEach((field) => {
        const value = (field.value || "").trim();
        const isEmail = field.type === "email";
        const emailOk = isEmail
          ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          : true;

        if (!value || !emailOk) {
          valid = false;
          field.style.borderColor = "var(--rose)";
          field.style.boxShadow = "0 0 0 3px rgba(201, 138, 122, 0.15)";
          field.addEventListener(
            "input",
            () => {
              field.style.borderColor = "";
              field.style.boxShadow = "";
            },
            { once: true }
          );
        }
      });

      if (!valid) {
        const firstInvalid = form.querySelector(
          "input[style*='rose'], textarea[style*='rose'], select[style*='rose']"
        );
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // In production, POST to your endpoint here:
      // fetch("/api/applications", { method: "POST", body: new FormData(form) })

      // For now: collect & log, then show success state.
      const data = Object.fromEntries(new FormData(form).entries());
      console.info("[Noor] application received:", data);

      form.querySelectorAll("input, select, textarea, button").forEach((el) => {
        el.disabled = true;
      });
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
})();
