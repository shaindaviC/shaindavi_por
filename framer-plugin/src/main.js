import { framer } from "framer-plugin";
import "./styles.css";

framer.showUI({
  position: "top right",
  width: 360,
  height: 560,
});

const works = [
  { title: "KitKat Ice Cream", file: "kitkat.png" },
  { title: "Pixel Photography", file: "photography-poster.png" },
  { title: "Shaindavi Graphic Design", file: "graphic-designer.png" },
  { title: "Muthu's Hotel Hot Biriyani", file: "biryani-poster.png" },
  { title: "New Collection 01", file: "fashion-red-01.png" },
  { title: "New Collection 02", file: "fashion-red-02.png" },
  { title: "New Collection 03", file: "fashion-red-03.png" },
  { title: "Delicious Pizza", file: "pizza-menu.png" },
  { title: "Valentino Perfume", file: "valentino-perfume.png" },
  { title: "Anjali Boutique", file: "anjali-boutique.png" },
  { title: "Professional Photography Studio", file: "photography-studio.png" },
  { title: "LaughLines Styles", file: "laughlines-style.png" },
  { title: "Reena Collections", file: "reena-collections.png" },
  { title: "Pinklady Salon", file: "pinklady-salon.png" },
  { title: "Yummy Puf Corner", file: "yummy-puf.png" },
  { title: "Nama Tea Kadai", file: "nama-tea.png" },
];

const getAssetUrl = (file) => new URL(`./assets/works/${file}`, window.location.href).href;

const previewGrid = document.querySelector("#previewGrid");
const statusCard = document.querySelector("#statusCard");
const installButton = document.querySelector("#installButton");

previewGrid.innerHTML = works
  .map((work) => `<img src="${getAssetUrl(work.file)}" alt="${work.title}" loading="lazy" />`)
  .join("");

const installedCss = `
  #shaindavi-portfolio {
    --sp-ink: #171514;
    --sp-muted: #6f6962;
    --sp-paper: #fbfaf7;
    --sp-line: #dfd8cf;
    --sp-coral: #e95d45;
    color: var(--sp-ink);
    background: var(--sp-paper);
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    padding: clamp(48px, 7vw, 96px) 18px;
  }
  #shaindavi-portfolio * { box-sizing: border-box; }
  #shaindavi-portfolio .sp-wrap { width: min(1180px, 100%); margin: 0 auto; }
  #shaindavi-portfolio .sp-hero {
    display: grid;
    grid-template-columns: minmax(0, .9fr) minmax(320px, 1.1fr);
    gap: clamp(28px, 5vw, 70px);
    align-items: center;
    margin-bottom: clamp(48px, 8vw, 92px);
  }
  #shaindavi-portfolio .sp-eyebrow {
    margin: 0 0 12px;
    color: #2557c7;
    font-size: 12px;
    font-weight: 900;
    text-transform: uppercase;
  }
  #shaindavi-portfolio h1,
  #shaindavi-portfolio h2 {
    margin: 0 0 22px;
    font-family: Georgia, "Times New Roman", serif;
    font-weight: 700;
    line-height: .98;
  }
  #shaindavi-portfolio h1 { font-size: clamp(42px, 7vw, 92px); }
  #shaindavi-portfolio h2 { font-size: clamp(34px, 5vw, 70px); }
  #shaindavi-portfolio p { color: var(--sp-muted); font-size: 17px; line-height: 1.7; }
  #shaindavi-portfolio .sp-card {
    border: 1px solid var(--sp-line);
    border-radius: 8px;
    background: white;
    box-shadow: 0 22px 54px rgba(30, 24, 18, .1);
    overflow: hidden;
  }
  #shaindavi-portfolio .sp-card img { display: block; width: 100%; height: auto; }
  #shaindavi-portfolio .sp-about {
    display: grid;
    grid-template-columns: minmax(280px, .75fr) minmax(0, 1fr);
    gap: clamp(24px, 5vw, 64px);
    align-items: center;
    margin-bottom: clamp(48px, 8vw, 92px);
  }
  #shaindavi-portfolio .sp-gallery {
    columns: 3 260px;
    column-gap: 18px;
  }
  #shaindavi-portfolio .sp-gallery button {
    display: block;
    width: 100%;
    margin: 0 0 18px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: transparent;
    cursor: zoom-in;
    break-inside: avoid;
    box-shadow: 0 18px 46px rgba(30, 24, 18, .12);
  }
  #shaindavi-portfolio .sp-gallery img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 8px;
  }
  .sp-lightbox {
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    display: grid;
    place-items: center;
    padding: 18px;
    background: rgba(15, 13, 12, .84);
    backdrop-filter: blur(16px);
  }
  .sp-lightbox[hidden] { display: none; }
  .sp-lightbox img { max-width: 100%; max-height: 92vh; border-radius: 8px; }
  .sp-lightbox button {
    position: fixed;
    top: 16px;
    right: 16px;
    width: 42px;
    height: 42px;
    border: 1px solid rgba(255,255,255,.22);
    border-radius: 50%;
    color: white;
    background: rgba(17,17,17,.78);
    font-size: 24px;
    cursor: pointer;
  }
  @media (max-width: 760px) {
    #shaindavi-portfolio .sp-hero,
    #shaindavi-portfolio .sp-about { grid-template-columns: 1fr; }
  }
`;

const buildCustomCode = () => {
  const payload = works.map((work) => ({
    title: work.title,
    src: getAssetUrl(work.file),
  }));

  return `
    <div id="shaindavi-portfolio-root"></div>
    <script>
      (function () {
        var root = document.getElementById("shaindavi-portfolio-root");
        if (!root || root.dataset.ready === "true") return;
        root.dataset.ready = "true";
        var works = ${JSON.stringify(payload)};
        var style = document.createElement("style");
        style.textContent = ${JSON.stringify(installedCss)};
        document.head.appendChild(style);
        root.innerHTML =
          '<section id="shaindavi-portfolio">' +
            '<div class="sp-wrap">' +
              '<div class="sp-hero">' +
                '<div><p class="sp-eyebrow">Freelance graphic designer</p><h1>Shaindavi C creates bold visuals for brands, ads, and digital campaigns.</h1><p>I am a freelancer and a passionate graphic designer creating modern posters, product advertisements, social media creatives, and brand visuals with clean composition and strong visual impact.</p></div>' +
                '<div class="sp-card"><img src="' + works[2].src + '" alt="Shaindavi C graphic design poster"></div>' +
              '</div>' +
              '<div class="sp-about">' +
                '<div class="sp-card"><img src="' + works[0].src + '" alt="Portfolio sample"></div>' +
                '<div><p class="sp-eyebrow">About</p><h2>Shaindavi C, freelancer and passionate graphic designer.</h2><p>I design brand posters, food advertisements, fashion creatives, product promotions, and clean digital layouts for businesses that want their visuals to feel professional, memorable, and ready for online platforms.</p></div>' +
              '</div>' +
              '<div class="sp-gallery">' +
                works.map(function (work, index) {
                  return '<button type="button" data-sp-index="' + index + '"><img src="' + work.src + '" alt="' + work.title + '"></button>';
                }).join("") +
              '</div>' +
            '</div>' +
          '</section>' +
          '<div class="sp-lightbox" hidden><button type="button" aria-label="Close image preview">×</button><img alt=""></div>';
        var lightbox = root.querySelector(".sp-lightbox");
        var lightboxImage = lightbox.querySelector("img");
        root.querySelectorAll("[data-sp-index]").forEach(function (button) {
          button.addEventListener("click", function () {
            var work = works[Number(button.dataset.spIndex)];
            lightboxImage.src = work.src;
            lightboxImage.alt = work.title;
            lightbox.hidden = false;
          });
        });
        lightbox.addEventListener("click", function (event) {
          if (event.target === lightbox || event.target.tagName === "BUTTON") lightbox.hidden = true;
        });
        window.addEventListener("keydown", function (event) {
          if (event.key === "Escape") lightbox.hidden = true;
        });
      })();
    <\/script>
  `;
};

installButton.addEventListener("click", async () => {
  statusCard.textContent = "Installing portfolio custom code...";
  installButton.disabled = true;

  try {
    await framer.setCustomCode({
      html: buildCustomCode(),
      location: "bodyEnd",
    });
    statusCard.textContent = "Installed. Check your Framer site custom code/plugin section.";
    framer.notify("Shaindavi portfolio installed.");
  } catch (error) {
    statusCard.textContent = "Install failed. Make sure the plugin is running inside Framer.";
    console.error(error);
  } finally {
    installButton.disabled = false;
  }
});
