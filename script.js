// ===== Museum of NightCafe: gallery script =====

const HALLS = {
  wonders: "Hall of Wonders",
  gardens: "Hall of Gardens",
  cities: "Hall of Cities and Portraits"
};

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
// Show artworks in alphabetical order (ignoring a leading "The" or "A")
function sortKey(title) {
  return title.replace(/^(the|a)\s+/i, "");
}
artworks.sort((a, b) => sortKey(a.title).localeCompare(sortKey(b.title)));

// ===== Page elements =====
const gallery = document.getElementById("gallery");
const hallNote = document.getElementById("hallNote");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lbBody = document.querySelector(".lb-body");
const lbImage = document.getElementById("lbImage");
const lbCounter = document.getElementById("lbCounter");
const lbHall = document.getElementById("lbHall");
const lbTitle = document.getElementById("lbTitle");
const lbCaption = document.getElementById("lbCaption");
const lbPrompt = document.getElementById("lbPrompt");
const lbTags = document.getElementById("lbTags");
const lbMeta = document.getElementById("lbMeta");
const lbCredit = document.getElementById("lbCredit");
const lbClose = document.getElementById("lbClose");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");

let visibleList = artworks.slice(); // artworks in the current hall filter
let currentIndex = 0;               // position inside visibleList
let lastFocused = null;
let closeTimer = null;

// Small helper to create an element
function makeEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// ===== Build the gallery tiles =====
function buildTiles() {
  artworks.forEach((art, i) => {
    const tile = makeEl("article", "tile");
    tile.dataset.hall = art.hall;
    tile.style.setProperty("--i", i);
    tile.tabIndex = 0;
    tile.setAttribute("role", "button");
    tile.setAttribute("aria-label", "Open " + art.title);

    const frame = makeEl("div", "tile-frame");
    const box = makeEl("div", "tile-img");

    const img = document.createElement("img");
    img.alt = art.title + ", AI-generated artwork";
    img.loading = "lazy";
    // If the image file is missing, show the title on a plum block instead
    img.addEventListener("error", () => tile.classList.add("is-broken"));
    img.src = art.file;

    const hallLabel = art.hall.charAt(0).toUpperCase() + art.hall.slice(1);
    const tag = makeEl("span", "tile-tag", hallLabel);
    const fallback = makeEl("div", "tile-fallback", art.title);

    box.append(img, tag, fallback);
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
}

// ===== Hall filters =====
function applyFilter(filter) {
  visibleList = artworks.filter((a) => filter === "all" || a.hall === filter);
  let order = 0;

  gallery.querySelectorAll(".tile").forEach((tile) => {
    const show = filter === "all" || tile.dataset.hall === filter;
    tile.classList.toggle("is-hidden", !show);
    if (show) {
      tile.style.setProperty("--i", order++);
      // restart the fade-in animation
      tile.style.animation = "none";
      void tile.offsetWidth;
      tile.style.animation = "";
    }
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    hallNote.textContent = btn.dataset.note;
    applyFilter(btn.dataset.filter);
  });
});

// ===== Lightbox =====
function showArtwork(index) {
  const total = visibleList.length;
  currentIndex = (index + total) % total;
  const art = visibleList[currentIndex];

  // fade the image while the new one loads
  if (lbImage.getAttribute("src") === art.file) {
    lbImage.classList.remove("is-changing");
  } else {
    lbImage.classList.add("is-changing");
    lbImage.onload = lbImage.onerror = () => lbImage.classList.remove("is-changing");
    lbImage.src = art.file;
  }
  lbImage.alt = art.title + ", AI-generated artwork";

  lbCounter.textContent = (currentIndex + 1) + " / " + total;
  lbHall.textContent = HALLS[art.hall];
  lbTitle.textContent = art.title;
  lbCaption.textContent = art.caption;
  lbPrompt.textContent = art.prompt;
  lbMeta.textContent = art.model + " · " + art.year;

  lbTags.innerHTML = "";
  art.tags.forEach((t) => lbTags.append(makeEl("li", "", "#" + t)));

  if (art.credit) {
    lbCredit.textContent = art.credit;
    lbCredit.hidden = false;
  } else {
    lbCredit.hidden = true;
  }

  lbBody.scrollTop = 0;

  // preload the neighbours so next/prev feels instant
  [currentIndex + 1, currentIndex - 1].forEach((n) => {
    const neighbour = visibleList[(n + total) % total];
    const pre = new Image();
    pre.src = neighbour.file;
  });
}

function openLightbox(art) {
  lastFocused = document.activeElement;
  clearTimeout(closeTimer);
  lightbox.hidden = false;
  document.body.classList.add("no-scroll");
  showArtwork(visibleList.indexOf(art));
  requestAnimationFrame(() => lightbox.classList.add("open"));
  lbClose.focus();
}

function closeLightbox() {
  if (lightbox.hidden) return;
  lightbox.classList.remove("open");
  document.body.classList.remove("no-scroll");
  closeTimer = setTimeout(() => {
    lightbox.hidden = true;
    lbImage.removeAttribute("src");
  }, 250);
  if (lastFocused) lastFocused.focus();
}

lbClose.addEventListener("click", closeLightbox);
lbPrev.addEventListener("click", () => showArtwork(currentIndex - 1));
lbNext.addEventListener("click", () => showArtwork(currentIndex + 1));

// Tap on the empty dark area to close
lightbox.addEventListener("click", (e) => {
  const t = e.target;
  if (t === lightbox || t.classList.contains("lb-body") || t.classList.contains("stage")) {
    closeLightbox();
  }
});

// Keyboard: Esc closes, arrows move, Tab stays inside the viewer
document.addEventListener("keydown", (e) => {
  if (lightbox.hidden) return;

  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showArtwork(currentIndex - 1);
  if (e.key === "ArrowRight") showArtwork(currentIndex + 1);

  if (e.key === "Tab") {
    const focusables = lightbox.querySelectorAll("button, a[href]");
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

// Swipe left/right on a phone
let touchX = 0;
let touchY = 0;

lightbox.addEventListener("touchstart", (e) => {
  touchX = e.changedTouches[0].clientX;
  touchY = e.changedTouches[0].clientY;
}, { passive: true });

lightbox.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    showArtwork(dx < 0 ? currentIndex + 1 : currentIndex - 1);
  }
}, { passive: true });

// ===== Start =====
buildTiles();
