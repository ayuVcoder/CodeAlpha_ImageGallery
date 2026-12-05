// @ts-nocheck
// ===== Museum of NightCafe v2: gallery script =====

const HALLS = {
  wonders: "Hall of Wonders",
  gardens: "Hall of Gardens",
  cities: "Hall of Cities and Portraits"
};

const TOUR_MS = 5000; // time each artwork stays on screen during the tour

// One entry per artwork. To add or change a piece, edit this list only.
const artworks = [
  // ----- Hall of Wonders -----
  {
    file: "images/wonders-1.jpg",
    hall: "wonders",
    title: "The Lunar Overgrowth",
    caption: "Centuries after the scholars abandoned the Grand Archive, nature reclaimed it.",
    prompt: "A massive, circular, multi-story old library hall with towering book-filled shelves under a vaulted ceiling. In the exact center of the hall, a magnificent, intricate, dark wood and wrought-iron spiral staircase corkscrews dramatically upwards…",
    tags: ["dark-fantasy", "overgrown", "moonlight", "bioluminescence", "enchanted-forest"],
    model: "Crystal Clear XL Lightning",
    year: "2026"
  },
  {
    file: "images/wonders-2.jpg",
    hall: "wonders",
    title: "A Magical Sanctuary Of Knowledge",
    caption: "They said the Grand Archive contained every spell ever written, but no one mentioned that the architecture itself was alive.",
    prompt: "A massive, circular, multi-story old library hall with towering book-filled shelves under a vaulted ceiling. In the exact center of the hall, a magnificent, intricate, dark wood and wrought-iron spiral staircase corkscrews dramatically upwards…",
    tags: ["dark-academia", "fantasy-art", "mystical-library", "volumetric-lighting", "epic-fantasy"],
    model: "Crystal Clear XL Lightning",
    year: "2026"
  },
  {
    file: "images/wonders-3.jpg",
    hall: "wonders",
    title: "Roots of Iron and Cyan",
    caption: "An intricate, subterranean metallic spiral staircase completely overrun by cascading moss, twisted ancient roots, and vibrant, glowing cyan vines.",
    prompt: "A massive, continuous spiral staircase descending into a vast subterranean cavern. The upper steps are constructed from sleek, geometric metallic shapes illuminated by ethereal, cool-toned light…",
    tags: ["bioluminescent", "fantasy-art", "surreal-architecture", "overgrown"],
    model: "Flux 2 Klein 9B Fast",
    year: "2026",
    credit: "Template: Minimalist textured paint fragmentation by @gullyDJ"
  },
  {
    file: "images/wonders-4.jpg",
    hall: "wonders",
    title: "The Twilight Spiral",
    caption: "A majestic, industrial spiral staircase winds its way upward, wrapping seamlessly around the trunk of a colossal, ancient tree.",
    prompt: "A massive, continuous spiral staircase descending into a vast heavenly space. The upper steps are constructed from sleek, geometric metallic shapes illuminated by ethereal, cool-toned light…",
    tags: ["spiral-staircase", "enchanted-forest", "cinematic-lighting", "moodygrams", "nature-fantasy"],
    model: "Boltning XL v1 Lightning",
    year: "2026",
    credit: "Template: Japanese style art by @Chromatic"
  },

  // ----- Hall of Gardens -----
  {
    file: "images/gardens-1.jpg",
    hall: "gardens",
    title: "Sunlight, Seeds, and Companions",
    caption: "Dust motes dance in the heavy, humid air as golden morning light pierces the geometric glass canopy.",
    prompt: "A detailed digital painting of a rustic, simple geometric steel-frame and glassed greenhouse interior, sun-dappled and overflowing with thriving tomato plants, vegetable seedlings, flowers. An old man in a straw hat and a plain canvas gardener's apron over a plaid shirt is kneeling, carefully planting a small tomato seedling into dark soil with a hand trowel…",
    tags: ["greenhouse", "photorealism", "naturelovers", "botanical-sanctuary", "volumetric-lighting"],
    model: "GPT Image 2 Medium",
    year: "2026"
  },
  {
    file: "images/gardens-2.jpg",
    hall: "gardens",
    title: "The Chrono-Nectar Perch",
    caption: "Within the overgrown walls of the forgotten Victorian conservatory, the heavy air was thick with the scent of wild orchids and polished brass.",
    prompt: "A cinematic digital painting of a detailed steampunk mechanical hummingbird perched on an open human hand, forming a diagonal line from bottom-left to top-right. The hand, wearing a rugged, weathered brown leather glove with intricate brass buckles and rivets, enters from the bottom-left…",
    tags: ["steampunk", "hummingbirds", "naturelovers", "clockwork"],
    model: "Flux 2 Klein 9B Fast",
    year: "2026"
  },
  {
    file: "images/gardens-3.jpg",
    hall: "gardens",
    title: "The Rust and Flora Engine",
    caption: "Intricate brass and iron cogs interlock tightly on a heavy metal bulkhead, entirely intertwined with beautifully detailed fantasy flora.",
    prompt: "A graffiti made up of different colours of flowers on a steel wall in the era of pure steampunk environment…",
    tags: ["fantasy-botany", "steampunk-art", "masterpiece", "hyperdetailed", "concept-art"],
    model: "SDXL 1.0",
    year: "2026"
  },
  {
    file: "images/gardens-4.jpg",
    hall: "gardens",
    title: "Gears and Petals",
    caption: "A massive urban wall transformed into an industrial sanctuary.",
    prompt: "A graffiti made up of different colours of flowers on a steel wall in the era of pure steampunk environment…",
    tags: ["steampunk", "cyberpunk", "mechanical-flowers", "street-art", "urban-fantasy"],
    model: "SDXL 1.0",
    year: "2026"
  },

  // ----- Hall of Cities and Portraits -----
  {
    file: "images/cities-1.jpg",
    hall: "cities",
    title: "Sector 7: The Sky-Fracture Anomaly",
    caption: "I thought taking a transport gig in the lower levels would get me away from the Corporate Light-Casts, but down here, the neon bleeding from the upper sectors is even more blinding.",
    prompt: "An old man in futuristic denim clothing, drawing a complex glowing holographic graffiti tag on a rusted metal bulkhead. Cyberpunk undercity environment, glowing cyan and magenta spray paint mist floating in the air…",
    tags: ["cyberpunk", "neon-city", "sci-fi-art", "concept-art", "dystopian"],
    model: "Stable Diffusion 1.4, edited with Flux 2 Klein 9B Fast",
    year: "2026"
  },
  {
    file: "images/cities-2.jpg",
    hall: "cities",
    title: "Echoes of the Victorian Sky: When the Steampunk City Ignited",
    caption: "The sprawling Victorian metropolis finally rested as the night sky erupted into a vibrant spectacle of fireworks.",
    prompt: "A breathtaking panoramic view of a sprawling Victorian city at night, with its intricate steampunk architecture lit by the vibrant spectacle of fireworks. Clockwork airships drift slowly across the sky, their brass surfaces catching the colorful explosions above…",
    tags: ["victorian-city", "clockwork", "silhouetted", "panoramic-night-view", "fireworks-spectacle"],
    model: "Flux 2 Klein 9B Fast",
    year: "2026"
  },
  {
    file: "images/cities-3.jpg",
    hall: "cities",
    title: "Crimson Vows Under Stained Glass",
    caption: "The cathedral bells had stopped tolling hours ago, yet I remained frozen under the radiant expanse of the grand sanctuary.",
    prompt: "A woman in a beautiful red dress showing her back and head leaning to shoulder and dark background, hyperdetailed, dynamic lighting, gothic art, photoillustration, vignette…",
    tags: ["cinematic-lighting", "masterpiece", "gothic-princess", "stainedglass", "fantasy-art"],
    model: "Crystal Clear XL Lightning",
    year: "2026"
  },
  {
    file: "images/cities-4.jpg",
    hall: "cities",
    title: "Lost in the Soft Mist",
    caption: "She moves like a ghost through the thickening fog, a solitary dark figure swallowed slowly by the white mist.",
    prompt: "A woman in a beautiful black dress showing her back and walking towards a lamp post and snowy background, hyperdetailed, dynamic lighting, gothic art, photoillustration, vignette…",
    tags: ["blurry", "winter-wonderland", "gothic"],
    model: "Juggernaut XL v5",
    year: "2026"
  }
];

// ===== Small helpers =====
function slugify(text) {
  return text.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// Alphabetical order, ignoring a leading "The" or "A"
function sortKey(title) {
  return title.replace(/^(the|a)\s+/i, "");
}

artworks.sort((a, b) => sortKey(a.title).localeCompare(sortKey(b.title)));

const bySlug = {};
artworks.forEach((art) => {
  art.slug = slugify(art.title);
  bySlug[art.slug] = art;
});

function $(id) {
  return document.getElementById(id);
}

function makeEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// ===== Page elements =====
const topbar = $("top");
const menuBtn = $("menuBtn");
const navLinks = $("navLinks");
const tourBtn = $("tourBtn");
const fab = $("fab");
const toTop = $("toTop");

const gallerySection = $("gallerySection");
const gallery = $("gallery");
const hallNote = $("hallNote");
const emptyMsg = $("emptyMsg");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = $("searchInput");
const searchClear = $("searchClear");
const tagChip = $("tagChip");
const tagChipText = $("tagChipText");
const tagChipClear = $("tagChipClear");

const lightbox = $("lightbox");
const lbImage = $("lbImage");
const lbCounter = $("lbCounter");
const lbTour = $("lbTour");
const lbZoom = $("lbZoom");
const lbShare = $("lbShare");
const lbClose = $("lbClose");
const lbProgress = $("lbProgress");
const lbPrev = $("lbPrev");
const lbNext = $("lbNext");
const stage = $("stage");
const plaque = $("plaque");
const plaqueToggle = $("plaqueToggle");
const lbHall = $("lbHall");
const lbTitle = $("lbTitle");
const lbCaption = $("lbCaption");
const lbPrompt = $("lbPrompt");
const lbTags = $("lbTags");
const lbMeta = $("lbMeta");
const lbCredit = $("lbCredit");
const toast = $("toast");

// ===== State =====
const state = { hall: "all", query: "", tag: "" };
let visibleList = artworks.slice(); // artworks matching the current filters
let current = 0;                    // position inside visibleList
let lastFocused = null;
let closeTimer = null;
let tourTimer = null;
let toastTimer = null;
let heroInView = true;

// ===== Toast =====
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// ===== Build the gallery tiles =====
function buildTiles() {
  artworks.forEach((art, i) => {
    const tile = makeEl("article", "tile");
    tile.dataset.slug = art.slug;
    tile.style.setProperty("--i", i);
    tile.tabIndex = 0;
    tile.setAttribute("role", "button");
    tile.setAttribute("aria-label", "Open " + art.title);

    const frame = makeEl("div", "tile-frame");
    const box = makeEl("div", "tile-img");

    const img = document.createElement("img");
    img.alt = art.title + ", AI-generated artwork";
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("load", () => box.classList.add("is-loaded"));
    // If the image file is missing, show the title on a plum block instead
    img.addEventListener("error", () => tile.classList.add("is-broken"));
    img.src = art.file;

    const hallName = art.hall.charAt(0).toUpperCase() + art.hall.slice(1);
    const label = makeEl("div", "tile-label");
    label.append(makeEl("span", "tile-hall", hallName), makeEl("span", "tile-title", art.title));

    const fallback = makeEl("div", "tile-fallback", art.title);

    box.append(img, label, fallback);
    frame.append(box);
    tile.append(frame);

    tile.addEventListener("click", () => openLightbox(art));
    tile.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(art);
      }
    });

    gallery.append(tile);
  });

  // Fill in the counts on the hall buttons
  filterButtons.forEach((btn) => {
    const count = btn.querySelector(".count");
    const hall = btn.dataset.filter;
    if (count) {
      count.textContent = hall === "all" ? artworks.length : artworks.filter((a) => a.hall === hall).length;
    }
  });
}

// ===== Filters, search and tags =====
function matches(art) {
  if (state.hall !== "all" && art.hall !== state.hall) return false;
  if (state.tag && !art.tags.includes(state.tag)) return false;
  if (state.query) {
    const haystack = (art.title + " " + art.tags.join(" ") + " " + HALLS[art.hall]).toLowerCase();
    return state.query.split(/\s+/).every((word) => haystack.includes(word));
  }
  return true;
}

function updateNote() {
  const n = visibleList.length;
  if (state.query || state.tag) {
    hallNote.textContent = n === 0
      ? ""
      : n + (n === 1 ? " work matches" : " works match") + (state.hall !== "all" ? " in this hall." : ".");
  } else {
    const active = document.querySelector(".filter-btn.active");
    hallNote.textContent = active ? active.dataset.note : "";
  }
}

function applyFilters(animate) {
  visibleList = artworks.filter(matches);
  let order = 0;

  gallery.querySelectorAll(".tile").forEach((tile) => {
    const show = visibleList.includes(bySlug[tile.dataset.slug]);
    tile.classList.toggle("is-hidden", !show);
    if (show) {
      tile.style.setProperty("--i", order);
      tile.classList.toggle("lower", order % 2 === 1);
      order++;
      if (animate) {
        // restart the fade-in animation
        tile.style.animation = "none";
        void tile.offsetWidth;
        tile.style.animation = "";
      }
    }
  });

  emptyMsg.hidden = visibleList.length > 0;
  updateNote();
}

function setHall(hall) {
  state.hall = hall;
  filterButtons.forEach((btn) => {
    const on = btn.dataset.filter === hall;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", String(on));
  });
  applyFilters(true);
}

function setTag(tag) {
  state.tag = tag;
  state.query = "";
  searchInput.value = "";
  searchClear.hidden = true;
  tagChip.hidden = !tag;
  tagChipText.textContent = tag ? "#" + tag : "";
  setHall("all");
}

function resetFilters() {
  state.query = "";
  state.tag = "";
  searchInput.value = "";
  searchClear.hidden = true;
  tagChip.hidden = true;
  setHall("all");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => setHall(btn.dataset.filter));
});

searchInput.addEventListener("input", () => {
  state.query = searchInput.value.trim().toLowerCase().replace(/#/g, "");
  searchClear.hidden = !searchInput.value;
  applyFilters(false);
});

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  state.query = "";
  searchClear.hidden = true;
  applyFilters(false);
  searchInput.focus();
});

tagChipClear.addEventListener("click", () => setTag(""));

// ===== Lightbox: tour, zoom and plaque =====
function isPlaying() {
  return lightbox.classList.contains("playing");
}

function restartProgress() {
  const bar = lbProgress.firstElementChild;
  lbProgress.classList.remove("run");
  void bar.offsetWidth;
  lbProgress.style.setProperty("--tour-ms", TOUR_MS + "ms");
  lbProgress.classList.add("run");
}

function scheduleTour() {
  clearTimeout(tourTimer);
  if (!isPlaying()) return;
  restartProgress();
  tourTimer = setTimeout(() => showArtwork(current + 1), TOUR_MS);
}

function setPlaque(expanded) {
  plaque.classList.toggle("expanded", expanded);
  plaqueToggle.setAttribute("aria-expanded", String(expanded));
  plaqueToggle.setAttribute("aria-label", expanded ? "Hide the full plaque" : "Show the full plaque");
  if (expanded) stopTour();
}

function exitZoom() {
  lightbox.classList.remove("zoomed");
  lbZoom.setAttribute("aria-pressed", "false");
  lbZoom.setAttribute("aria-label", "Zoom in");
}

function startTour() {
  if (visibleList.length < 2) return;
  exitZoom();
  setPlaque(false);
  lightbox.classList.add("playing");
  lbTour.setAttribute("aria-pressed", "true");
  lbTour.setAttribute("aria-label", "Pause tour");
  lbProgress.hidden = false;
  scheduleTour();
}

function stopTour() {
  clearTimeout(tourTimer);
  lightbox.classList.remove("playing");
  lbTour.setAttribute("aria-pressed", "false");
  lbTour.setAttribute("aria-label", "Play tour");
  lbProgress.hidden = true;
  lbProgress.classList.remove("run");
}

function toggleZoom() {
  const on = !lightbox.classList.contains("zoomed");
  if (on) stopTour();
  lightbox.classList.toggle("zoomed", on);
  lbZoom.setAttribute("aria-pressed", String(on));
  lbZoom.setAttribute("aria-label", on ? "Zoom out" : "Zoom in");
  if (on) {
    requestAnimationFrame(() => {
      stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
      stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
    });
  }
}

function showArtwork(index) {
  const total = visibleList.length;
  if (total === 0) return;
  current = (index + total) % total;
  const art = visibleList[current];

  exitZoom();

  // fade the image while the new one loads
  if (lbImage.getAttribute("src") === art.file) {
    lbImage.classList.remove("is-changing");
  } else {
    lbImage.classList.add("is-changing");
    lbImage.onload = lbImage.onerror = () => lbImage.classList.remove("is-changing");
    lbImage.src = art.file;
  }
  lbImage.alt = art.title + ", AI-generated artwork";

  lbCounter.textContent = (current + 1) + " / " + total;
  lbHall.textContent = HALLS[art.hall];
  lbTitle.textContent = art.title;
  lbCaption.textContent = art.caption;
  lbPrompt.textContent = art.prompt;
  lbMeta.textContent = art.model + " · " + art.year;

  // Tags are buttons: tap one to show every work with that tag
  lbTags.innerHTML = "";
  art.tags.forEach((tag) => {
    const li = document.createElement("li");
    const btn = makeEl("button", "tag-btn", "#" + tag);
    btn.type = "button";
    btn.addEventListener("click", () => {
      closeLightbox();
      setTag(tag);
      gallerySection.scrollIntoView({ behavior: "smooth" });
    });
    li.append(btn);
    lbTags.append(li);
  });

  if (art.credit) {
    lbCredit.textContent = art.credit;
    lbCredit.hidden = false;
  } else {
    lbCredit.hidden = true;
  }

  plaque.scrollTop = 0;

  const single = total < 2;
  lbPrev.hidden = single;
  lbNext.hidden = single;
  lbTour.hidden = single;

  // keep the address ready for sharing this artwork
  try {
    history.replaceState(null, "", "#artwork-" + art.slug);
  } catch (e) { /* ignore */ }

  // preload the neighbours so next/prev feels instant
  [current + 1, current - 1].forEach((n) => {
    const neighbour = visibleList[(n + total) % total];
    const pre = new Image();
    pre.src = neighbour.file;
  });

  if (isPlaying()) scheduleTour();
}

function openLightbox(art, withTour) {
  let index = visibleList.indexOf(art);
  if (index < 0) {
    resetFilters();
    index = visibleList.indexOf(art);
  }
  lastFocused = document.activeElement;
  clearTimeout(closeTimer);
  setMenu(false);
  lightbox.hidden = false;
  document.body.classList.add("no-scroll");
  showArtwork(index);
  requestAnimationFrame(() => lightbox.classList.add("open"));
  lbClose.focus();
  updateFloating();
  if (withTour) startTour();
}

function closeLightbox() {
  if (lightbox.hidden) return;
  stopTour();
  exitZoom();
  lightbox.classList.remove("open");
  document.body.classList.remove("no-scroll");
  closeTimer = setTimeout(() => {
    lightbox.hidden = true;
    lbImage.removeAttribute("src");
    updateFloating();
  }, 250);
  try {
    history.replaceState(null, "", location.pathname + location.search);
  } catch (e) { /* ignore */ }
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

async function shareCurrent() {
  const art = visibleList[current];
  if (!art) return;
  const url = location.origin + location.pathname + "#artwork-" + art.slug;
  const data = {
    title: art.title + " | Museum of NightCafe",
    text: art.title + ", an AI-generated artwork by Ayushman Verma.",
    url: url
  };
  if (navigator.share) {
    try { await navigator.share(data); } catch (e) { /* cancelled */ }
    return;
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast("Link copied");
  } catch (e) {
    showToast("Copy the link from the address bar");
  }
}

lbClose.addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => showArtwork(current - 1));
lbNext.addEventListener("click", () => showArtwork(current + 1));
lbTour.addEventListener("click", () => (isPlaying() ? stopTour() : startTour()));
lbZoom.addEventListener("click", toggleZoom);
lbShare.addEventListener("click", shareCurrent);
lbImage.addEventListener("click", toggleZoom);
plaqueToggle.addEventListener("click", () => setPlaque(!plaque.classList.contains("expanded")));

// Tap on the empty dark area to close
lightbox.addEventListener("click", (e) => {
  if (lightbox.classList.contains("zoomed")) return;
  const t = e.target;
  if (t === lightbox || t === stage || t.classList.contains("lb-body")) closeLightbox();
});

// Hero buttons: start the tour from the first artwork
function startTourFromPage() {
  if (visibleList.length === 0) resetFilters();
  openLightbox(visibleList[0], true);
}
tourBtn.addEventListener("click", startTourFromPage);
fab.addEventListener("click", startTourFromPage);

// ===== Keyboard =====
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && topbar.classList.contains("nav-open")) {
    setMenu(false);
    menuBtn.focus();
    return;
  }

  if (lightbox.hidden) return;

  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showArtwork(current - 1);
  if (e.key === "ArrowRight") showArtwork(current + 1);

  if (e.key === "Tab") {
    const focusables = Array.from(lightbox.querySelectorAll("button, a[href]")).filter(
      (el) => !el.hidden && el.getClientRects().length > 0
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

// ===== Touch: swipe the picture, swipe the plaque sheet =====
let touchX = 0;
let touchY = 0;

stage.addEventListener("touchstart", (e) => {
  touchX = e.changedTouches[0].clientX;
  touchY = e.changedTouches[0].clientY;
}, { passive: true });

stage.addEventListener("touchend", (e) => {
  if (lightbox.classList.contains("zoomed")) return;
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    showArtwork(dx < 0 ? current + 1 : current - 1);
  }
}, { passive: true });

let sheetY = 0;

plaque.addEventListener("touchstart", (e) => {
  sheetY = e.changedTouches[0].clientY;
}, { passive: true });

plaque.addEventListener("touchend", (e) => {
  const dy = e.changedTouches[0].clientY - sheetY;
  const expanded = plaque.classList.contains("expanded");
  if (!expanded && dy < -30) setPlaque(true);
  if (expanded && dy > 40 && plaque.scrollTop === 0) setPlaque(false);
}, { passive: true });

// ===== Menu (phone) =====
function setMenu(open) {
  topbar.classList.toggle("nav-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuBtn.addEventListener("click", () => setMenu(!topbar.classList.contains("nav-open")));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("click", (e) => {
  if (!topbar.contains(e.target)) setMenu(false);
});

// ===== Floating buttons =====
function updateFloating() {
  const open = !lightbox.hidden;
  fab.hidden = heroInView || open;
  toTop.hidden = window.scrollY < 700 || open;
}

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", updateFloating, { passive: true });

// ===== Scroll effects =====
const revealEls = document.querySelectorAll(".reveal");
const sectionLinks = document.querySelectorAll(".nav-links a[data-section]");

if ("IntersectionObserver" in window) {
  // fade sections in as they appear
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => revealObserver.observe(el));

  // highlight the nav link of the section on screen
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        sectionLinks.forEach((link) => link.classList.toggle("active", link.dataset.section === entry.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  ["home", "gallerySection", "curator", "process"].forEach((id) => {
    const el = $(id);
    if (el) sectionObserver.observe(el);
  });

  // show the floating Tour button once the hero button scrolls away
  const heroObserver = new IntersectionObserver((entries) => {
    heroInView = entries[0].isIntersecting;
    updateFloating();
  });
  heroObserver.observe(tourBtn);
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
  heroInView = false;
}

// ===== Open an artwork straight from a shared link =====
function openFromHash() {
  const match = location.hash.match(/^#artwork-(.+)$/);
  if (!match) return;
  const art = bySlug[decodeURIComponent(match[1])];
  if (art) {
    resetFilters();
    openLightbox(art);
  }
}

// ===== Start =====
buildTiles();
applyFilters(false);
updateFloating();
openFromHash();