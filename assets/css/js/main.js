(function () {
  const header = document.querySelector(".header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  const year = document.getElementById("year");

  // Year
  if (year) year.textContent = new Date().getFullYear();

  // Sticky header style
  const onScroll = () => {
    if (window.scrollY > 10) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Package -> preselect in form
  const packageSelect = document.getElementById("packageSelect");
  document.querySelectorAll("[data-package]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pkg = btn.getAttribute("data-package");
      if (packageSelect && pkg) packageSelect.value = pkg;
    });
  });

  // Before/After slider
  const range = document.querySelector(".ba__range");
  const after = document.querySelector(".ba__after");
  const handle = document.querySelector(".ba__handle");

  const setBA = (val) => {
    const pct = Math.max(0, Math.min(100, Number(val)));
    if (after) after.style.width = pct + "%";
    if (handle) handle.style.left = pct + "%";
  };

  if (range) {
    setBA(range.value);
    range.addEventListener("input", (e) => setBA(e.target.value));
  }

  // FAQ accordion
  const faqButtons = document.querySelectorAll(".faq__q");
  faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      // close all
      faqButtons.forEach((b) => {
        b.setAttribute("aria-expanded", "false");
        const a = b.nextElementSibling;
        if (a && a.classList.contains("faq__a")) {
          a.classList.remove("open");
          a.style.maxHeight = "0px";
          const icon = b.querySelector(".faq__icon");
          if (icon) icon.textContent = "+";
        }
      });

      // open current if it was closed
      if (!expanded) {
        btn.setAttribute("aria-expanded", "true");
        const ans = btn.nextElementSibling;
        if (ans && ans.classList.contains("faq__a")) {
          ans.classList.add("open");
          ans.style.maxHeight = ans.scrollHeight + "px";
          const icon = btn.querySelector(".faq__icon");
          if (icon) icon.textContent = "–";
        }
      }
    });
  });

  // Gallery lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = lightbox ? lightbox.querySelector(".lightbox__img") : null;
  const lbClose = lightbox ? lightbox.querySelector(".lightbox__close") : null;

  const openLB = (src) => {
    if (!lightbox || !lbImg) return;
    lbImg.src = src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLB = () => {
    if (!lightbox || !lbImg) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lbImg.src = "";
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".gallery__item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-full");
      if (src) openLB(src);
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLB);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLB();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLB();
  });

  // Demo form submit (prevent reload)
  const form = document.getElementById("bookingForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("✅ Request sent (demo). Connect EmailJS/Formspree for production.");
      form.reset();
    });
  }
})();