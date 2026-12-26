/* ============================================================
   مدیریت تم روشن/تاریک + سال جاری + اسکرول نرم
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const currentYear = document.getElementById("currentYear");

  /* ---------- تم ---------- */
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {
      // localStorage در دسترس نیست
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (e) {}

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "فعال کردن تم روشن" : "فعال کردن تم تاریک"
      );
      themeToggle.setAttribute(
        "title",
        theme === "dark" ? "تم روشن" : "تم تاریک"
      );
    }
  }

  setTheme(getInitialTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      setTheme(next);
    });
  }

  /* ---------- منوی موبایل ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    const setMenu = (open) => {
      navLinks.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
    };
    menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
    navLinks.addEventListener("click", () => setMenu(false));
  }

  /* ---------- سال جاری ---------- */
  if (currentYear) {
    currentYear.textContent = new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
    }).format(new Date());
  }

  /* ---------- اسکرول نرم برای لینک‌های داخلی ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ---------- انیمیشن ورود کارت‌ها ---------- */
  const cards = document.querySelectorAll(".info-card, .blog-card");
  if (cards.length && "IntersectionObserver" in window) {
    cards.forEach((card) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(16px)";
      card.style.transition = "opacity .5s ease, transform .5s ease";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    cards.forEach((card) => observer.observe(card));
  }
});