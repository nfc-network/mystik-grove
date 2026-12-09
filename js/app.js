/* =========================================================
   MYSTIK GROVE — APP CONTROLLER

   Edit the settings in this file:
   1. INTRO_LOGO   — the logo on the welcome screen
   2. platforms    — the six cards (name, link, colour, icon, photo)

   No backend and no external JavaScript library is needed.
   ========================================================= */


/* ---------------------------------------------------------
   1. WELCOME-SCREEN LOGO
   Logo file is in images/logo/. Leave "" to show the "M" emblem.
   --------------------------------------------------------- */
const INTRO_LOGO = "images/logo/mystik-grove-logo.png";


/* ---------------------------------------------------------
   2. THE SIX SOCIAL CARDS
   ---------------------------------------------------------
   - name         Heading shown on the card.
   - cta          Button text. Keep it short.
   - description  One supporting line.
   - url          The link the button opens. REPLACE the samples.
   - tint         Card colour (from the brand palette).
   - tone         "dark" = white text, "light" = dark text.
   - logo         The brand logo shown in the centre of the card.
                  Files are in images/icons/. Leave "" to use the
                  built-in icon in the "icon" line instead.
   - icon         Built-in fallback icon (SVG code).
   - image        Optional card photo, e.g. "images/social/facebook.jpg".
   - backgroundImage  Optional wide photo in backgrounds/.
   --------------------------------------------------------- */
const platforms = [
  {
    name: "Facebook",
    cta: "Go to Facebook",
    description: "Updates, stories and a little everyday magic.",
    url: "https://www.facebook.com/mystikgrove",
    tint: "#14585D",
    tone: "dark",
    logo: "images/icons/facebook.png",
    image: "",
    backgroundImage: "",
    icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M36.8 58V34.7h7.8l1.2-9.1h-9v-5.8c0-2.6.7-4.4 4.5-4.4h4.8V7.3c-.8-.1-3.7-.4-7.1-.4-7 0-11.8 4.3-11.8 12.2v6.5h-7.9v9.1h7.9V58h9.6z"/></svg>`
  },
  {
    name: "Instagram",
    cta: "Go to Instagram",
    description: "A closer look at moments worth sharing.",
    url: "https://www.instagram.com/mystik_grove?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw==",
    tint: "#064D53",
    tone: "dark",
    logo: "images/icons/instagram.png",
    image: "",
    backgroundImage: "",
    icon: `<svg class="stroke-icon" viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="10" width="44" height="44" rx="13"/><circle cx="32" cy="32" r="10.5"/><circle cx="46" cy="18.5" r="2.5" fill="currentColor" stroke="none"/></svg>`
  },
  {
    name: "TikTok",
    cta: "Go to TikTok",
    description: "Quick clips, fresh finds and fun moments.",
    url: "https://www.tiktok.com/@mystik.grove?is_from_webapp=1&sender_device=pc",
    tint: "#92B4B7",
    tone: "light",
    logo: "images/icons/tiktok.png",
    image: "",
    backgroundImage: "",
    icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M42.1 8c.8 6.5 4.4 10.4 10.9 10.8v9.2c-4.1.1-7.7-1.2-10.8-3.5v18.1c0 9.2-10 15-18.3 11.1-8.3-3.9-9.4-15.6-2-21.1 3.4-2.5 7.2-3.1 11.1-2.1v9.7c-4.7-1.5-8.5.3-8.5 4.2 0 3.6 4 5.7 7.1 3.8 1.7-1 2.4-2.7 2.4-5V8h8.1z"/></svg>`
  },
  {
    name: "Google Reviews",
    cta: "Leave a review",
    description: "Your kind words help others find us.",
    // REPLACE with your business's direct "write a review" link.
    url: "https://search.google.com/local/writereview?placeid=ChIJHXiohDXRlzMR09r2jZfHsCw",
    tint: "#C9E0E4",
    tone: "light",
    logo: "images/icons/google-reviews.png",
    image: "",
    backgroundImage: "",
    icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6l7.8 16.2 17.7 2.5-12.8 12.4 3 17.6L32 46.9 16.3 54.7l3-17.6L6.5 24.7l17.7-2.5z"/></svg>`
  },
  {
    name: "Google Maps",
    cta: "Get directions",
    description: "Need directions? We’ll help you get here.",
    // REPLACE with your exact business location link from Google Maps.
    url: "https://www.google.com/maps/search/?api=1&query=Mystik+Grove%2C+Block+5%2C+Pilar+Village%2C+Lot+9+Rose+Ave%2C+Las+Pi%C3%B1as%2C+1740+Metro+Manila",
    tint: "#14585D",
    tone: "dark",
    logo: "images/icons/google-maps.png",
    image: "",
    backgroundImage: "",
    icon: `<svg class="stroke-icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 58s-18-17.5-18-32a18 18 0 0 1 36 0c0 14.5-18 32-18 32z"/><circle cx="32" cy="26" r="6.5"/></svg>`
  },
  {
    name: "Contact / Messenger",
    cta: "Say hello",
    description: "Questions, ideas or just a quick hello.",
    url: "https://www.facebook.com/mystikgrove",
    tint: "#92B4B7",
    tone: "light",
    logo: "images/icons/messenger.png",
    image: "",
    backgroundImage: "",
    icon: `<svg class="stroke-icon" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 9c-12.7 0-22 9.3-22 21 0 6.2 2.7 11.7 7.2 15.5V58l7.4-4.1c2.5.7 5.1 1.1 7.4 1.1 12.7 0 22-9.3 22-21S44.7 9 32 9z"/><path d="M20 35l8-8.5 6 5.5 9-9.5-8 8.5-6-5.5z"/></svg>`
  }
];


/* ---------------------------------------------------------
   3. ELEMENT REFERENCES AND STATE
   --------------------------------------------------------- */
const track = document.getElementById("carouselTrack");
const viewport = document.getElementById("carouselViewport");
const pagination = document.getElementById("pagination");
const currentCount = document.getElementById("currentCount");
const layers = [
  document.getElementById("ambientA"),
  document.getElementById("ambientB")
];
const intro = document.getElementById("intro");
const site = document.getElementById("site");
const introLogo = document.getElementById("introLogo");
const introMark = document.getElementById("introBrandMark");
const introBurst = document.getElementById("introBurst");
const continueButton = document.getElementById("continueButton");

const count = platforms.length;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let activeIndex = 0;      // the selected card (0 to 5)
let progress = 0;         // fractional offset while dragging, in cards
let atmosphereIndex = -1; // platform the background currently shows
let layerIndex = 0;       // which blur layer is visible
let touchState = null;    // finger currently on the carousel
let mouseState = null;    // mouse button currently held on the carousel
let suppressClick = false;
let wheelLocked = false;
let wheelTimer;
let resizeTimer;


/* ---------------------------------------------------------
   4. HELPERS
   --------------------------------------------------------- */
function wrap(index) {
  return ((index % count) + count) % count;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

// Stops a file path from breaking out of the CSS url("...") value.
function cleanPath(path) {
  return String(path).replace(/["\\]/g, "");
}

// Space between cards in pixels. Larger screens get wider spacing.
function getSpread() {
  const width = window.innerWidth;
  if (width <= 600) return 150;
  if (width <= 1024) return 190;
  if (width >= 1600) return 280;
  return 230;
}


/* ---------------------------------------------------------
   5. BUILD THE CARDS AND PAGINATION DOTS
   --------------------------------------------------------- */
function buildCards() {
  platforms.forEach((platform, index) => {
    const card = document.createElement("article");
    card.className = "social-card";
    card.dataset.tone = platform.tone;
    card.style.setProperty("--card-tint", platform.tint);

    const emblemContent = platform.logo
      ? `<img class="emblem-logo" src="${escapeHTML(platform.logo)}" alt="" draggable="false">`
      : platform.icon;
    const emblemClass = platform.logo ? "card-emblem has-logo" : "card-emblem";

    card.innerHTML = `
      <img class="card-image" alt="" draggable="false" decoding="async" hidden>
      <div class="card-wash" hidden></div>
      <div class="card-content">
        <div class="card-topline">
          <span>Mystik Grove</span>
          <span>0${index + 1} / 0${count}</span>
        </div>
        <div class="${emblemClass}">${emblemContent}</div>
        <div class="card-bottom">
          <h2 class="card-title">${escapeHTML(platform.name)}</h2>
          <p class="card-description">${escapeHTML(platform.description)}</p>
          <a class="card-link swipe" href="${escapeHTML(platform.url)}"
             target="_blank" rel="noopener noreferrer"
             aria-label="${escapeHTML(platform.cta)}, ${escapeHTML(platform.name)} (opens in a new tab)">
            <span>${escapeHTML(platform.cta)}</span>
            <span class="arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>`;

    // Photo handling: show it only when a path is given, and keep
    // the colour card if the file is missing.
    if (platform.image) {
      const img = card.querySelector(".card-image");
      const wash = card.querySelector(".card-wash");
      img.addEventListener("load", () => {
        img.hidden = false;
        wash.hidden = false;
      }, { once: true });
      img.addEventListener("error", () => {
        console.warn(`Image not found: ${platform.image}`);
      }, { once: true });
      img.src = platform.image;
    }

    // Tapping a side card brings it to the centre first.
    // Only the centre card's button opens the platform.
    card.addEventListener("click", event => {
      if (suppressClick) {
        event.preventDefault();
        return;
      }
      if (!card.classList.contains("is-active")) {
        event.preventDefault();
        setActive(index);
      }
    });

    track.appendChild(card);

    const dot = document.createElement("button");
    dot.className = "pagination-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show ${platform.name}`);
    dot.addEventListener("click", () => setActive(index));
    pagination.appendChild(dot);
  });
}


/* ---------------------------------------------------------
   6. CAROUSEL POSITIONING
   --------------------------------------------------------- */
function renderCarousel(dragOffset = 0) {
  progress = dragOffset;
  const spread = getSpread();
  const position = activeIndex + dragOffset;
  const nearest = wrap(Math.round(position));

  [...track.children].forEach((card, index) => {
    // Distance from the centre, taking the shortest route around the loop.
    let offset = index - position;
    offset = ((offset % count) + count) % count;
    if (offset > count / 2) offset -= count;

    const distance = Math.abs(offset);
    const x = offset * spread;
    const rotate = -offset * 16;
    const z = 80 - distance * 120;
    const scale = Math.max(0.74, 1 - distance * 0.1);
    const opacity = distance > 2.4 ? 0 : Math.max(0, 1 - distance * 0.28);
    const blur = Math.min(3, Math.max(0, distance - 0.6) * 2.2);

    card.style.transform =
      `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) ` +
      `rotateY(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    card.style.opacity = opacity.toFixed(3);
    card.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
    card.style.zIndex = String(100 - Math.round(distance * 10));

    const isCentre = index === nearest;
    card.classList.toggle("is-active", isCentre);
    card.classList.toggle("is-hidden", distance > 2.4);
    card.setAttribute("aria-current", isCentre ? "true" : "false");
    card.querySelector(".card-link").tabIndex = isCentre ? 0 : -1;
  });

  [...pagination.children].forEach((dot, index) => {
    dot.setAttribute("aria-current", index === nearest ? "true" : "false");
  });
  currentCount.textContent = String(nearest + 1).padStart(2, "0");

  updateAtmosphere(nearest);
}

function setActive(index) {
  activeIndex = wrap(index);
  renderCarousel(0);
}

function next() {
  setActive(activeIndex + 1);
}

function previous() {
  setActive(activeIndex - 1);
}

// After a drag ends, move to the nearest card (or one card if the
// drag was a short flick).
function snapToNearest() {
  let steps = Math.round(progress);
  if (steps === 0 && Math.abs(progress) > 0.15) {
    steps = Math.sign(progress);
  }
  setActive(activeIndex + steps);
}


/* ---------------------------------------------------------
   7. DYNAMIC BLURRED BACKGROUND
   Two colour layers cross-fade quickly (about 0.35 s), so the
   background changes smoothly instead of popping.
   --------------------------------------------------------- */
function buildAtmosphere(platform) {
  const source = platform.backgroundImage || platform.image;
  if (source) {
    return `linear-gradient(${platform.tint}cc, ${platform.tint}cc), ` +
           `url("${cleanPath(source)}") center / cover no-repeat`;
  }
  return `radial-gradient(circle at 50% 42%, ${platform.tint} 0%, transparent 62%)`;
}

function updateAtmosphere(index) {
  if (index === atmosphereIndex) return;
  atmosphereIndex = index;

  const incoming = layers[1 - layerIndex];
  const outgoing = layers[layerIndex];
  incoming.style.background = buildAtmosphere(platforms[index]);
  incoming.classList.add("is-on");
  outgoing.classList.remove("is-on");
  layerIndex = 1 - layerIndex;
}


/* ---------------------------------------------------------
   8. BUTTONS, KEYBOARD AND WHEEL
   --------------------------------------------------------- */
document.getElementById("nextButton").addEventListener("click", next);
document.getElementById("prevButton").addEventListener("click", previous);
document.getElementById("footerBackButton").addEventListener("click", previous);

viewport.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") {
    event.preventDefault();
    next();
  }
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    previous();
  }
});

// Trackpad or mouse-wheel sideways scrolling changes the card.
// A short lock stops one gesture from skipping several cards.
viewport.addEventListener("wheel", event => {
  if (Math.abs(event.deltaX) < Math.abs(event.deltaY) * 0.8) return;
  event.preventDefault();
  if (wheelLocked) return;
  wheelLocked = true;
  event.deltaX > 0 ? next() : previous();
  clearTimeout(wheelTimer);
  wheelTimer = setTimeout(() => { wheelLocked = false; }, 650);
}, { passive: false });


/* ---------------------------------------------------------
   9a. TOUCH SWIPE (phones and tablets)
   Uses touch events, which every phone browser supports
   reliably. Each swipe is checked as either sideways (the
   cards move) or up-and-down (the page scrolls as normal).
   --------------------------------------------------------- */
viewport.addEventListener("touchstart", event => {
  if (event.touches.length !== 1) return;
  const touch = event.touches[0];
  touchState = { x: touch.clientX, y: touch.clientY, axis: null };
  suppressClick = false;
}, { passive: true });

viewport.addEventListener("touchmove", event => {
  if (!touchState || event.touches.length !== 1) return;
  const touch = event.touches[0];
  const dx = touch.clientX - touchState.x;
  const dy = touch.clientY - touchState.y;

  // Decide the direction once the finger has moved a little.
  if (!touchState.axis) {
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
    touchState.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    if (touchState.axis === "x") {
      suppressClick = true;
      viewport.classList.add("is-dragging");
    }
  }

  // Vertical movement is left alone so the page scrolls normally.
  if (touchState.axis !== "x") return;

  // Sideways movement: stop the page from moving and move the cards.
  event.preventDefault();
  renderCarousel(-dx / getSpread());
}, { passive: false });

function endTouch() {
  if (!touchState) return;
  const wasSideways = touchState.axis === "x";
  touchState = null;
  viewport.classList.remove("is-dragging");
  if (wasSideways) snapToNearest();
}

viewport.addEventListener("touchend", endTouch);
viewport.addEventListener("touchcancel", endTouch);


/* ---------------------------------------------------------
   9b. MOUSE DRAG (computers)
   Holding the mouse button and moving sideways moves the cards.
   --------------------------------------------------------- */
viewport.addEventListener("pointerdown", event => {
  if (event.pointerType !== "mouse" || event.button !== 0) return;
  mouseState = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
  suppressClick = false;
});

viewport.addEventListener("pointermove", event => {
  if (!mouseState || event.pointerId !== mouseState.id) return;
  const dx = event.clientX - mouseState.x;
  const dy = event.clientY - mouseState.y;

  if (!mouseState.dragging) {
    if (Math.abs(dx) < 8 || Math.abs(dy) > Math.abs(dx)) return;
    mouseState.dragging = true;
    suppressClick = true;
    viewport.classList.add("is-dragging");
    viewport.setPointerCapture?.(event.pointerId);
  }
  renderCarousel(-dx / getSpread());
});

function endMouse(event) {
  if (!mouseState || (event && event.pointerId !== mouseState.id)) return;
  const wasDragging = mouseState.dragging;
  mouseState = null;
  viewport.classList.remove("is-dragging");
  if (wasDragging) snapToNearest();
}

viewport.addEventListener("pointerup", endMouse);
viewport.addEventListener("pointercancel", endMouse);
viewport.addEventListener("lostpointercapture", endMouse);


/* ---------------------------------------------------------
   10. WELCOME SEQUENCE
   Dark gradient -> circles expand -> "poof" -> logo, name and
   Continue button -> fade into the landing page.
   --------------------------------------------------------- */
if (INTRO_LOGO) {
  // Attach the error handler first, so a missing file is caught.
  introLogo.addEventListener("error", () => {
    introLogo.hidden = true;
    introMark.hidden = false;
    console.warn(`Logo not found: ${INTRO_LOGO}`);
  }, { once: true });
  introLogo.src = INTRO_LOGO;
  introLogo.hidden = false;
  introMark.hidden = true;
}

function createBurst() {
  const particles = 22;
  const maxDistance = Math.min(window.innerWidth, window.innerHeight) * 0.42;

  for (let i = 0; i < particles; i++) {
    const dot = document.createElement("span");
    const size = 4 + Math.random() * 6;
    const angle = (Math.PI * 2 * i) / particles + Math.random() * 0.3;
    const distance = maxDistance * (0.55 + Math.random() * 0.5);

    dot.className = "particle";
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.margin = `-${size / 2}px 0 0 -${size / 2}px`;
    dot.style.setProperty("--x", `${(Math.cos(angle) * distance).toFixed(1)}px`);
    dot.style.setProperty("--y", `${(Math.sin(angle) * distance).toFixed(1)}px`);
    introBurst.appendChild(dot);
  }
}

const POOF_DELAY = reduceMotion ? 0 : 1800;
window.setTimeout(() => {
  intro.classList.add("is-poof");
  if (!reduceMotion) createBurst();
}, POOF_DELAY);

continueButton.addEventListener("click", () => {
  intro.classList.add("is-leaving");
  site.classList.add("is-visible");
  site.setAttribute("aria-hidden", "false");
  window.setTimeout(() => {
    intro.hidden = true;
  }, 950);
});


/* ---------------------------------------------------------
   11. OTHER PAGE BEHAVIOUR
   --------------------------------------------------------- */
document.getElementById("headerExplore").addEventListener("click", event => {
  event.preventDefault();
  document.getElementById("carousel").scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "center"
  });
});

window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => renderCarousel(0), 100);
});

document.getElementById("year").textContent = new Date().getFullYear();


/* ---------------------------------------------------------
   12. START
   --------------------------------------------------------- */
buildCards();
renderCarousel(0);
