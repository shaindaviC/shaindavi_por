const CONTACT_EMAIL = "shineexpos@gmail.com";
const CONTACT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const portfolioWorks = [
  { title: "KitKat Cone Campaign", image: "assets/works/kitkat.png" },
  { title: "Pixel Photography Poster", image: "assets/works/photography-poster.png" },
  { title: "Graphic Designer Service Poster", image: "assets/works/graphic-designer.png" },
  { title: "Hot Biryani Campaign", image: "assets/works/biryani-poster.png" },
  { title: "Red Fashion Campaign 01", image: "assets/works/fashion-red-01.png" },
  { title: "Red Fashion Campaign 02", image: "assets/works/fashion-red-02.png" },
  { title: "Red Fashion Campaign 03", image: "assets/works/fashion-red-03.png" },
  { title: "Pizza Menu Poster", image: "assets/works/pizza-menu.png" },
  { title: "Valentino Perfume Ad", image: "assets/works/valentino-perfume.png" },
  { title: "Anjali Boutique Campaign", image: "assets/works/anjali-boutique.png" },
  { title: "Professional Photography Studio", image: "assets/works/photography-studio.png" },
  { title: "LaughLines Style Campaign", image: "assets/works/laughlines-style.png" },
  { title: "Reena Collections Fashion Ad", image: "assets/works/reena-collections.png" },
  { title: "Pinklady Salon Poster", image: "assets/works/pinklady-salon.png" },
  { title: "Yummy Puff Corner Poster", image: "assets/works/yummy-puf.png" },
  { title: "Nama Tea Kadai Poster", image: "assets/works/nama-tea.png" },
];

const displayedWorks = [
  portfolioWorks[5],
  portfolioWorks[0],
  portfolioWorks[10],
  portfolioWorks[3],
  portfolioWorks[14],
  portfolioWorks[2],
  portfolioWorks[8],
  portfolioWorks[12],
  portfolioWorks[6],
  portfolioWorks[1],
  portfolioWorks[15],
  portfolioWorks[4],
  portfolioWorks[9],
  portfolioWorks[7],
  portfolioWorks[13],
  portfolioWorks[11],
];

const cursorTargets =
  "a, button, input, textarea, select, [data-work-index], [data-branding-preview], [data-preview-image]";

function initAnimatedCursor() {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const dot = document.createElement("span");
  const ring = document.createElement("span");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  document.body.append(dot, ring);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  const moveCursor = (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    dot.classList.add("is-visible");
    ring.classList.add("is-visible");
  };

  const animateRing = () => {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(animateRing);
  };

  document.addEventListener("pointermove", moveCursor);
  document.addEventListener("pointerover", (event) => {
    if (event.target.closest(cursorTargets)) {
      dot.classList.add("is-active");
      ring.classList.add("is-active");
    }
  });
  document.addEventListener("pointerout", (event) => {
    if (event.target.closest(cursorTargets)) {
      dot.classList.remove("is-active");
      ring.classList.remove("is-active");
    }
  });
  document.addEventListener("pointerdown", () => {
    ring.style.opacity = "0.55";
  });
  document.addEventListener("pointerup", () => {
    ring.style.opacity = "";
  });

  animateRing();
}

function renderPortfolio() {
  const grid = document.querySelector(".my-works-grid");
  if (!grid) return;

  grid.innerHTML = displayedWorks
    .map(
      (work, index) => `
        <button class="project-card poster-card" type="button" data-work-index="${index}" data-reveal>
          <span class="poster-frame">
            <img src="${work.image}" alt="${work.title}" loading="lazy" decoding="async">
          </span>
        </button>
      `,
    )
    .join("");
}

function initLightbox() {
  const lightbox = document.querySelector("#posterLightbox");
  const lightboxImage = document.querySelector("#lightboxImage");
  if (!lightbox || !lightboxImage) return;

  const openLightbox = (src, alt) => {
    if (!src) return;
    lightboxImage.src = src;
    lightboxImage.alt = alt || "Selected portfolio visual";
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
  };

  const closeLightbox = () => {
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";
  };

  document.addEventListener("click", (event) => {
    const workButton = event.target.closest("[data-work-index]");
    if (workButton) {
      const work = displayedWorks[Number(workButton.dataset.workIndex)];
      openLightbox(work?.image, work?.title);
      return;
    }

    const imagePreview = event.target.closest("[data-preview-image], [data-branding-preview]");
    if (imagePreview) {
      const image = imagePreview.querySelector("img");
      openLightbox(image?.getAttribute("src"), image?.getAttribute("alt"));
      return;
    }

    if (event.target.closest("[data-lightbox-close]")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.getAttribute("aria-hidden") === "false") {
      closeLightbox();
    }
  });
}

function initReveal() {
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (!revealItems.length) return;

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 },
  );

  revealItems.forEach((item) => observer.observe(item));
}

function initTilt() {
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
      card.style.setProperty("--tilt-x", `${y}deg`);
      card.style.setProperty("--tilt-y", `${x}deg`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

function updateScrollProgress() {
  const progress = document.querySelector(".scroll-progress");
  if (!progress) return;

  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.transform = `scaleX(${Math.min(Math.max(percentage, 0), 1)})`;
}

function initContactForm() {
  const form = document.querySelector("#contactForm");
  const status = document.querySelector("#formStatus");
  const preview = document.querySelector("#emailPreview");
  if (!form) return;

  const getFormData = () => Object.fromEntries(new FormData(form).entries());

  const buildEmail = (data) => {
    const name = data.name || "Your name";
    const email = data.email || "your@email.com";
    const project = data.project || "Project type";
    const budget = data.budget || "Budget";
    const message = data.message || "Tell me about the design you need.";

    return [
      `To: ${CONTACT_EMAIL}`,
      `From: ${name} <${email}>`,
      `Project: ${project}`,
      `Budget: ${budget}`,
      "",
      message,
    ].join("\n");
  };

  const updatePreview = () => {
    if (preview) {
      preview.textContent = buildEmail(getFormData());
    }
  };

  form.addEventListener("input", updatePreview);
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    formData.set("_subject", `New design enquiry from ${data.name || "portfolio website"}`);
    formData.set("email_preview", buildEmail(data));

    if (status) {
      status.textContent = `Sending your message to ${CONTACT_EMAIL}...`;
    }

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Email service unavailable");
      }

      form.reset();
      updatePreview();
      if (status) {
        status.textContent = "Message sent successfully. I will reply soon.";
      }
    } catch (error) {
      const subject = encodeURIComponent(`Design enquiry from ${data.name || "portfolio website"}`);
      const body = encodeURIComponent(buildEmail(data));
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      if (status) {
        status.textContent = "Opening your email app so the message can be sent directly.";
      }
    }
  });

  updatePreview();
}

initAnimatedCursor();
renderPortfolio();
initLightbox();
initTilt();
initReveal();
initContactForm();
updateScrollProgress();

window.addEventListener("scroll", updateScrollProgress, { passive: true });

if (window.lucide) {
  window.lucide.createIcons();
}
