// Scroll-triggered fade/blur reveals
const initScrollAnimations = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("cs-animated");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -48px 0px" }
  );
  document
    .querySelectorAll(".cs-fade-up, .cs-fade-in, .cs-slide-left")
    .forEach((el) => observer.observe(el));
};

// Staggered transition-delays on children
const initStagger = () => {
  document.querySelectorAll("[data-stagger]").forEach((container) => {
    const delay = parseInt(container.dataset.stagger) || 100;
    Array.from(container.children).forEach((child, i) => {
      child.style.transitionDelay = `${i * delay}ms`;
    });
  });
};

// Nav becomes opaque once user scrolls past 60px
const initNavScroll = () => {
  const nav = document.getElementById("cs-navigation");
  if (!nav) return;
  const update = () => nav.classList.toggle("cs-scrolled", window.scrollY > 60);
  window.addEventListener("scroll", update, { passive: true });
  update();
};

// Magnetic pull on CTA buttons — buttons drift toward the cursor.
// We additively combine the magnetic translate with the CSS hover lift (-2px Y),
// and skip the nav button which has its own hand-tuned interaction.
const initMagneticButtons = () => {
  if (window.matchMedia("(hover: none)").matches) return;
  const buttons = document.querySelectorAll(
    ".cs-button-solid:not(#cs-navigation .cs-button-solid), .cs-button-ghost:not(#cs-navigation .cs-button-ghost)"
  );
  buttons.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.18 - 2;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
};

// Ambient cursor glow that lags behind the pointer
const initCursorGlow = () => {
  // Skip on touch devices
  if (window.matchMedia("(hover: none)").matches) return;

  const glow = document.createElement("div");
  glow.id = "cs-cursor-glow";
  document.body.appendChild(glow);

  let cx = window.innerWidth / 2;
  let cy = window.innerHeight / 2;
  let tx = cx;
  let ty = cy;

  document.addEventListener("mousemove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
  });

  const tick = () => {
    cx += (tx - cx) * 0.07;
    cy += (ty - cy) * 0.07;
    glow.style.transform = `translate(${cx - 250}px, ${cy - 250}px)`;
    requestAnimationFrame(tick);
  };
  tick();
};

document.addEventListener("DOMContentLoaded", () => {
  initScrollAnimations();
  initStagger();
  initNavScroll();
  initMagneticButtons();
  initCursorGlow();
});
