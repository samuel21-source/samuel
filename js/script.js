
(function () {
  "use strict";

  const STORAGE_KEY = "explore_london_favourites";

  const PLACES = [
    {
      id: "tower-bridge",
      name: "Tower Bridge",
      category: "Landmark",
      area: "Tower Hamlets",
      featured: true,
      image: "media/tower-bridge.jpg",
      alt: "Tower Bridge illuminated at twilight over the River Thames",
      summary:
        "An unmistakable London icon, with grand towers and a front-row view of the Thames.",
      details:
        "Completed in 1894, Tower Bridge combines Victorian engineering with neo-Gothic twin towers. Walk across the lower deck for classic river views, or step up into the high-level glass walkways to watch boats pass beneath your feet.",
      tube: "Tower Hill / London Bridge",
      hours: "Daily, 09:30 - 18:00 (Exhibition)",
      admission: "Bridge crossing free; Exhibition ticketed",
      website: "https://www.towerbridge.org.uk"
    },
    {
      id: "british-museum",
      name: "British Museum",
      category: "Museum",
      area: "Bloomsbury",
      featured: true,
      image: "media/british-museum.jpg",
      alt: "Neoclassical colonnade facade of the British Museum in Bloomsbury",
      summary:
        "Step into a world of art, ancient civilisations and remarkable human stories.",
      details:
        "Housed under a soaring glass-roofed Great Court in leafy Bloomsbury, the British Museum spans two million years of human history. Highlights include the Rosetta Stone, Egyptian sculptures, and the Sutton Hoo treasures.",
      tube: "Tottenham Court Road / Russell Square",
      hours: "Daily, 10:00 - 17:00 (Fri until 20:30)",
      admission: "Free entry (timed booking recommended)",
      website: "https://www.britishmuseum.org"
    },
    {
      id: "hyde-park",
      name: "Hyde Park",
      category: "Park",
      area: "Westminster",
      featured: true,
      image: "media/hyde-park.jpg",
      alt: "Aerial view of green lawns and the Serpentine in Hyde Park",
      summary:
        "Slow down among leafy paths, open green spaces and the waters of the Serpentine.",
      details:
        "Stretching across 350 acres in central London, Hyde Park is one of the capital's grandest Royal Parks. Rent a rowboat on the Serpentine, stroll beneath plane trees, or visit Speakers' Corner on a Sunday morning.",
      tube: "Hyde Park Corner / Lancaster Gate",
      hours: "Daily, 05:00 - 00:00",
      admission: "Free",
      website: "https://www.royalparks.org.uk/visit/parks/hyde-park"
    },
    {
      id: "buckingham-palace",
      name: "Buckingham Palace",
      category: "Landmark",
      area: "Westminster",
      featured: false,
      image: "media/buckingham-palace.jpg",
      alt: "Front facade and gates of Buckingham Palace in Westminster",
      summary:
        "Discover royal London at one of the capital's most recognisable historic addresses.",
      details:
        "Serving as the official London residence of the monarch since 1837, Buckingham Palace sits at the western end of The Mall. Visitors can watch the Changing the Guard ceremony from the forecourt or tour the State Rooms in summer.",
      tube: "Green Park / Victoria / St James's Park",
      hours: "Forecourt open daily; State Rooms seasonal",
      admission: "Exterior & ceremony free; State Rooms ticketed",
      website: "https://www.rct.uk/visit/buckingham-palace"
    },
    {
      id: "borough-market",
      name: "Borough Market",
      category: "Food",
      area: "Southwark",
      featured: false,
      image: "media/borough-market.jpg",
      alt: "Victorian green ironwork roof and lively stalls at Borough Market",
      summary:
        "Follow your curiosity through a lively market of fresh produce and tempting street food.",
      details:
        "Tucked beside Southwark Cathedral under historic railway arches, Borough Market has fed Londoners for centuries. Expect artisan cheeses, freshly baked sourdough, roasted coffee, and sizzling global street food.",
      tube: "London Bridge",
      hours: "Tue-Fri 10:00 - 17:00, Sat 09:00 - 17:00, Sun 10:00 - 16:00",
      admission: "Free entry",
      website: "https://boroughmarket.org.uk"
    },
    {
      id: "camden-market",
      name: "Camden Market",
      category: "Shopping",
      area: "Camden",
      featured: false,
      image: "media/camden-market.jpg",
      alt: "Camden Lock turquoise railway bridge and street market stalls",
      summary:
        "Independent shops, creative finds and canal-side character in north London.",
      details:
        "Set along Regent's Canal in cobbled Victorian horse stables and lock-side yards, Camden Market brings together vintage fashion, independent makers, vinyl records, and an eclectic open-air food court.",
      tube: "Camden Town / Chalk Farm",
      hours: "Daily, 10:00 - late",
      admission: "Free entry",
      website: "https://www.camdenmarket.com"
    }
  ];

  const ABOUT_TABS = {
    neighbourhoods: {
      title: "Neighbourhoods with distinct character",
      text: "London behaves less like a single city and more like a collection of connected villages. Cross a bridge or ride two stops on the Underground and the architecture, pace and local flavour shift completely.",
      tipsTitle: "Areas to pair together",
      tips: [
        "Bloomsbury & Soho: Grand museum squares beside lively dining streets.",
        "Southwark & Tower Hamlets: Riverside walks linking Borough Market to Tower Bridge.",
        "Westminster & St James's: Royal parks, palaces and ceremonial avenues.",
        "Camden & Regent's Canal: Towpath strolls from Little Venice to Camden Lock."
      ]
    },
    transport: {
      title: "Getting around like a local",
      text: "Walking is often the quickest way to connect central sights, while the London Underground, red double-decker buses and Thames Clippers river boats cover longer hops effortlessly.",
      tipsTitle: "Simple travel essentials",
      tips: [
        "Tap in and out with a contactless card or Oyster card for automatic daily fare caps.",
        "Take a double-decker bus upstairs for sightseeing between neighbourhoods.",
        "Stand on the right on Underground escalators and let passengers exit before boarding.",
        "Walk the South Bank between Westminster and Tower Bridge for car-free river views."
      ]
    },
    tips: {
      title: "Practical tips for curious visitors",
      text: "A little timing goes a long way in London. Most major national museums offer free permanent collections, and early mornings are ideal for photographing busy landmarks and markets.",
      tipsTitle: "Good to remember",
      tips: [
        "Book free timed-entry tickets ahead for popular museums on weekends.",
        "Visit Borough Market before 11:30 on weekdays to beat the lunch rush.",
        "Pack a light waterproof layer — London weather changes quickly in every season.",
        "Save places with the heart icon on this site to keep your shortlist in one place."
      ]
    }
  };

  const NAV_ITEMS = [
    { key: "home", label: "Home", href: "index.html" },
    { key: "explore", label: "Explore", href: "attractions.html" },
    { key: "favourites", label: "My Places", href: "favourites.html", hasBadge: true },
    { key: "about", label: "About London", href: "about.html" },
    { key: "contact", label: "Contact", href: "contact.html" }
  ];


  function getFavourites() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveFavourites(ids) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (err) {

    }
  }

  function isFavourite(id) {
    return getFavourites().includes(id);
  }

  function toggleFavourite(id) {
    const current = getFavourites();
    const index = current.indexOf(id);
    let added = false;

    if (index === -1) {
      current.push(id);
      added = true;
    } else {
      current.splice(index, 1);
    }

    saveFavourites(current);
    updateFavouriteBadge();
    syncHeartButtons(id);

    const place = PLACES.find((item) => item.id === id);
    if (place) {
      showToast(
        added
          ? `${place.name} saved to My Places`
          : `${place.name} removed from My Places`
      );
    }

    if (document.body.dataset.page === "favourites") {
      renderFavouritesPage();
    }

    return added;
  }


  function createSvgElement(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs).forEach((key) => {
      el.setAttribute(key, attrs[key]);
    });
    return el;
  }

  function createRoundelSvg() {
    const svg = createSvgElement("svg", {
      viewBox: "0 0 36 36",
      class: "brand-mark",
      "aria-hidden": "true"
    });

    const ring = createSvgElement("circle", {
      cx: "18",
      cy: "18",
      r: "12.5",
      fill: "none",
      stroke: "#b8332a",
      "stroke-width": "5.5"
    });

    const bar = createSvgElement("rect", {
      x: "2",
      y: "15",
      width: "32",
      height: "6",
      fill: "#17252e"
    });

    svg.appendChild(ring);
    svg.appendChild(bar);
    return svg;
  }

  function createHeartSvg(filled) {
    const svg = createSvgElement("svg", {
      viewBox: "0 0 24 24",
      fill: filled ? "currentColor" : "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    });

    const path = createSvgElement("path", {
      d: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
    });

    svg.appendChild(path);
    return svg;
  }

  function createBrandLink() {
    const link = document.createElement("a");
    link.href = "index.html";
    link.className = "brand";
    link.appendChild(createRoundelSvg());

    const text = document.createElement("span");
    text.className = "brand-name";
    text.textContent = "EXPLORE LONDON";
    link.appendChild(text);

    return link;
  }


  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const activePage = document.body.dataset.page || "";
    const navInner = document.createElement("div");
    navInner.className = "nav-inner";

    navInner.appendChild(createBrandLink());

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "nav-toggle";
    toggleBtn.setAttribute("aria-label", "Toggle navigation menu");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.textContent = "Menu";

    const navList = document.createElement("ul");
    navList.className = "nav-links";
    navList.id = "primary-nav";

    NAV_ITEMS.forEach((item) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = item.href;
      a.className = "nav-link";
      if (item.key === activePage) {
        a.classList.add("active");
        a.setAttribute("aria-current", "page");
      }

      const labelSpan = document.createElement("span");
      labelSpan.textContent = item.label;
      a.appendChild(labelSpan);

      if (item.hasBadge) {
        const badge = document.createElement("span");
        badge.className = "nav-badge";
        badge.id = "nav-fav-count";
        badge.textContent = String(getFavourites().length);
        a.appendChild(badge);
      }

      li.appendChild(a);
      navList.appendChild(li);
    });

    toggleBtn.addEventListener("click", () => {
      const isOpen = navList.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.textContent = isOpen ? "Close" : "Menu";
    });

    navInner.appendChild(toggleBtn);
    navInner.appendChild(navList);
    header.replaceChildren(navInner);
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const container = document.createElement("div");
    container.className = "container";


    const top = document.createElement("div");
    top.className = "footer-top";

    const leftCol = document.createElement("div");
    leftCol.appendChild(createBrandLink());

    const tagline = document.createElement("p");
    tagline.className = "footer-tagline";
    tagline.textContent = "A little curiosity. A whole city to discover.";
    leftCol.appendChild(tagline);

    const footerLinks = document.createElement("ul");
    footerLinks.className = "footer-links";

    [
      { label: "Explore", href: "attractions.html" },
      { label: "My Places", href: "favourites.html" },
      { label: "About London", href: "about.html" },
      { label: "Contact", href: "contact.html" }
    ].forEach((linkData) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = linkData.href;
      a.textContent = linkData.label;
      li.appendChild(a);
      footerLinks.appendChild(li);
    });

    top.appendChild(leftCol);
    top.appendChild(footerLinks);


    const bottom = document.createElement("div");
    bottom.className = "footer-bottom";

    const copyright = document.createElement("p");
    copyright.appendChild(
      document.createTextNode("© 2026 Explore London · Student project · ")
    );
    const creditsLink = document.createElement("a");
    creditsLink.href = "credits.html";
    creditsLink.textContent = "Photo credits";
    copyright.appendChild(creditsLink);

    const disclaimer = document.createElement("p");
    disclaimer.textContent =
      "Made for curious travellers. Information may change; check official websites.";

    bottom.appendChild(copyright);
    bottom.appendChild(disclaimer);

    container.appendChild(top);
    container.appendChild(bottom);
    footer.replaceChildren(container);
  }

  function updateFavouriteBadge() {
    const badge = document.getElementById("nav-fav-count");
    if (badge) {
      badge.textContent = String(getFavourites().length);
    }
  }

  function syncHeartButtons(placeId) {
    const saved = isFavourite(placeId);
    const buttons = document.querySelectorAll(
      `.fav-btn[data-place-id="${placeId}"]`
    );
    buttons.forEach((btn) => {
      btn.classList.toggle("is-saved", saved);
      btn.setAttribute("aria-pressed", String(saved));
      btn.setAttribute(
        "aria-label",
        saved ? "Remove from My Places" : "Save to My Places"
      );
      btn.replaceChildren(createHeartSvg(saved));
    });

    const modalSaveBtn = document.getElementById("modal-save-btn");
    if (modalSaveBtn && modalSaveBtn.dataset.placeId === placeId) {
      modalSaveBtn.textContent = saved ? "Saved in My Places" : "Save to My Places";
    }
  }


  let toastTimer = null;

  function showToast(message) {
    let toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("is-visible");

    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function resolveMediaPath(path) {
    if (typeof document !== "undefined") {
      const scriptEl = document.querySelector('script[src*="script.js"]');
      const src = scriptEl ? scriptEl.getAttribute("src") || "" : "";
      if (src.startsWith("../") && !path.startsWith("../")) {
        return "../" + path;
      }
    }
    return path;
  }

  function createPlaceCard(place) {
    const saved = isFavourite(place.id);

    const article = document.createElement("article");
    article.className = "place-card";

    const media = document.createElement("div");
    media.className = "card-media";

    const img = document.createElement("img");
    img.src = resolveMediaPath(place.image);
    img.alt = place.alt;
    img.loading = "lazy";

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.className = "fav-btn" + (saved ? " is-saved" : "");
    favBtn.dataset.placeId = place.id;
    favBtn.setAttribute("aria-pressed", String(saved));
    favBtn.setAttribute(
      "aria-label",
      saved ? `Remove ${place.name} from My Places` : `Save ${place.name} to My Places`
    );
    favBtn.appendChild(createHeartSvg(saved));
    favBtn.addEventListener("click", () => toggleFavourite(place.id));

    media.appendChild(img);
    media.appendChild(favBtn);


    const body = document.createElement("div");
    body.className = "card-body";

    const meta = document.createElement("div");
    meta.className = "card-meta";

    const catSpan = document.createElement("span");
    catSpan.className = "card-category";
    catSpan.textContent = place.category;

    const dotSpan = document.createElement("span");
    dotSpan.className = "card-separator";
    dotSpan.textContent = "·";

    const areaSpan = document.createElement("span");
    areaSpan.className = "card-area";
    areaSpan.textContent = place.area;

    meta.appendChild(catSpan);
    meta.appendChild(dotSpan);
    meta.appendChild(areaSpan);

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = place.name;

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = place.summary;

    const actionBtn = document.createElement("button");
    actionBtn.type = "button";
    actionBtn.className = "card-action";
    actionBtn.textContent = "View details ↗";
    actionBtn.addEventListener("click", () => openPlaceModal(place.id));

    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(actionBtn);

    article.appendChild(media);
    article.appendChild(body);
    return article;
  }


  function ensureModal() {
    let backdrop = document.getElementById("place-modal-backdrop");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "place-modal-backdrop";
    backdrop.className = "modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "modal-place-title");

    const dialog = document.createElement("div");
    dialog.className = "modal-dialog";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "modal-close";
    closeBtn.setAttribute("aria-label", "Close details");
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", closePlaceModal);

    const img = document.createElement("img");
    img.id = "modal-place-img";
    img.className = "modal-image";

    const body = document.createElement("div");
    body.className = "modal-body";

    const eyebrow = document.createElement("p");
    eyebrow.id = "modal-place-eyebrow";
    eyebrow.className = "eyebrow";

    const title = document.createElement("h2");
    title.id = "modal-place-title";
    title.className = "modal-title";

    const text = document.createElement("p");
    text.id = "modal-place-text";
    text.className = "modal-text";

    const facts = document.createElement("div");
    facts.id = "modal-place-facts";
    facts.className = "modal-facts";

    const actions = document.createElement("div");
    actions.className = "modal-actions";

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.id = "modal-save-btn";
    saveBtn.className = "btn-primary";
    saveBtn.addEventListener("click", () => {
      const id = saveBtn.dataset.placeId;
      if (id) toggleFavourite(id);
    });

    const websiteLink = document.createElement("a");
    websiteLink.id = "modal-website-link";
    websiteLink.className = "text-link";
    websiteLink.target = "_blank";
    websiteLink.rel = "noopener noreferrer";
    websiteLink.textContent = "Official website ↗";

    actions.appendChild(saveBtn);
    actions.appendChild(websiteLink);

    body.appendChild(eyebrow);
    body.appendChild(title);
    body.appendChild(text);
    body.appendChild(facts);
    body.appendChild(actions);

    dialog.appendChild(closeBtn);
    dialog.appendChild(img);
    dialog.appendChild(body);
    backdrop.appendChild(dialog);

    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) {
        closePlaceModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && backdrop.classList.contains("is-open")) {
        closePlaceModal();
      }
    });

    document.body.appendChild(backdrop);
    return backdrop;
  }

  function createFactItem(label, value) {
    const item = document.createElement("div");
    const labelEl = document.createElement("span");
    labelEl.className = "fact-label";
    labelEl.textContent = label;

    const valueEl = document.createElement("span");
    valueEl.className = "fact-value";
    valueEl.textContent = value;

    item.appendChild(labelEl);
    item.appendChild(valueEl);
    return item;
  }

  function openPlaceModal(placeId) {
    const place = PLACES.find((item) => item.id === placeId);
    if (!place) return;

    const backdrop = ensureModal();
    const img = document.getElementById("modal-place-img");
    const eyebrow = document.getElementById("modal-place-eyebrow");
    const title = document.getElementById("modal-place-title");
    const text = document.getElementById("modal-place-text");
    const facts = document.getElementById("modal-place-facts");
    const saveBtn = document.getElementById("modal-save-btn");
    const websiteLink = document.getElementById("modal-website-link");

    img.src = resolveMediaPath(place.image);
    img.alt = place.alt;
    eyebrow.textContent = `${place.category} · ${place.area}`;
    title.textContent = place.name;
    text.textContent = place.details;

    facts.replaceChildren(
      createFactItem("Nearest Tube", place.tube),
      createFactItem("Opening Hours", place.hours),
      createFactItem("Admission", place.admission),
      createFactItem("Borough / Area", place.area)
    );

    const saved = isFavourite(place.id);
    saveBtn.dataset.placeId = place.id;
    saveBtn.textContent = saved ? "Saved in My Places" : "Save to My Places";
    websiteLink.href = place.website;

    backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closePlaceModal() {
    const backdrop = document.getElementById("place-modal-backdrop");
    if (backdrop) {
      backdrop.classList.remove("is-open");
      document.body.style.overflow = "";
    }
  }


  function initHomePage() {
    const grid = document.getElementById("featured-grid");
    if (!grid) return;

    const featured = PLACES.filter((place) => place.featured);
    const fragment = document.createDocumentFragment();
    featured.forEach((place) => fragment.appendChild(createPlaceCard(place)));
    grid.replaceChildren(fragment);
  }

  function initExplorePage() {
    const grid = document.getElementById("explore-grid");
    const searchInput = document.getElementById("search-input");
    const categorySelect = document.getElementById("category-select");
    const countEl = document.getElementById("explore-count");
    const emptyEl = document.getElementById("explore-empty");
    const resetBtn = document.getElementById("reset-filters-btn");
    const emptyResetBtn = document.getElementById("empty-reset-btn");

    if (!grid || !searchInput || !categorySelect) return;

    function applyFilters() {
      const query = searchInput.value.trim().toLowerCase();
      const selectedCategory = categorySelect.value;

      const filtered = PLACES.filter((place) => {
        const matchesCategory =
          selectedCategory === "all" || place.category === selectedCategory;
        const searchable =
          `${place.name} ${place.category} ${place.area} ${place.summary}`.toLowerCase();
        const matchesQuery = !query || searchable.includes(query);
        return matchesCategory && matchesQuery;
      });

      const fragment = document.createDocumentFragment();
      filtered.forEach((place) => fragment.appendChild(createPlaceCard(place)));
      grid.replaceChildren(fragment);

      const isFiltered = query.length > 0 || selectedCategory !== "all";
      if (resetBtn) {
        resetBtn.hidden = !isFiltered;
      }

      if (countEl) {
        if (!isFiltered) {
          countEl.textContent = `${filtered.length} places to explore`;
        } else {
          countEl.textContent =
            filtered.length === 1
              ? "1 matching place"
              : `${filtered.length} matching places`;
        }
      }

      if (emptyEl) {
        emptyEl.hidden = filtered.length > 0;
      }
      grid.hidden = filtered.length === 0;
    }

    function resetFilters() {
      searchInput.value = "";
      categorySelect.value = "all";
      applyFilters();
      searchInput.focus();
    }


    const params = new URLSearchParams(window.location.search);
    const initialCat = params.get("category");
    if (
      initialCat &&
      Array.from(categorySelect.options).some((opt) => opt.value === initialCat)
    ) {
      categorySelect.value = initialCat;
    }

    searchInput.addEventListener("input", applyFilters);
    categorySelect.addEventListener("change", applyFilters);
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetFilters);

    applyFilters();
  }

  function renderFavouritesPage() {
    const grid = document.getElementById("favourites-grid");
    const countEl = document.getElementById("favourites-count");
    const emptyEl = document.getElementById("favourites-empty");
    const clearBtn = document.getElementById("clear-favourites-btn");

    if (!grid) return;

    const savedIds = getFavourites();
    const savedPlaces = PLACES.filter((place) => savedIds.includes(place.id));

    if (countEl) {
      countEl.textContent =
        savedPlaces.length === 1
          ? "1 place saved"
          : `${savedPlaces.length} places saved`;
    }

    if (clearBtn) {
      clearBtn.hidden = savedPlaces.length === 0;
    }

    if (savedPlaces.length === 0) {
      grid.replaceChildren();
      grid.hidden = true;
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    const fragment = document.createDocumentFragment();
    savedPlaces.forEach((place) => fragment.appendChild(createPlaceCard(place)));
    grid.replaceChildren(fragment);
    grid.hidden = false;
    if (emptyEl) emptyEl.hidden = true;
  }

  function initFavouritesPage() {
    const clearBtn = document.getElementById("clear-favourites-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        saveFavourites([]);
        updateFavouriteBadge();
        renderFavouritesPage();
        showToast("Cleared all saved places");
      });
    }
    renderFavouritesPage();
  }

  function initAboutPage() {
    const tabShell = document.getElementById("about-tabs");
    const panel = document.getElementById("about-tab-panel");
    if (!tabShell || !panel) return;

    const buttons = tabShell.querySelectorAll(".tab-btn");

    function renderTab(tabKey) {
      const data = ABOUT_TABS[tabKey] || ABOUT_TABS.neighbourhoods;

      buttons.forEach((btn) => {
        const isActive = btn.dataset.tab === tabKey;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      const wrapper = document.createElement("div");
      wrapper.className = "tab-panel-grid";

      const left = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "tab-panel-title";
      title.textContent = data.title;

      const text = document.createElement("p");
      text.className = "tab-panel-text";
      text.textContent = data.text;

      left.appendChild(title);
      left.appendChild(text);

      const tipsBox = document.createElement("div");
      tipsBox.className = "tips-list";

      const tipsHeading = document.createElement("h4");
      tipsHeading.textContent = data.tipsTitle;

      const ul = document.createElement("ul");
      data.tips.forEach((tip) => {
        const li = document.createElement("li");
        li.textContent = tip;
        ul.appendChild(li);
      });

      tipsBox.appendChild(tipsHeading);
      tipsBox.appendChild(ul);

      wrapper.appendChild(left);
      wrapper.appendChild(tipsBox);
      panel.replaceChildren(wrapper);
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        renderTab(btn.dataset.tab);
      });
    });

    renderTab("neighbourhoods");
  }

  function initContactPage() {
    const form = document.getElementById("contact-form");
    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const messageInput = document.getElementById("contact-message");
    const errorName = document.getElementById("error-name");
    const errorEmail = document.getElementById("error-email");
    const errorMessage = document.getElementById("error-message");
    const feedback = document.getElementById("form-feedback");

    if (!form) return;

    function setFieldError(input, errorEl, message) {
      input.classList.toggle("is-invalid", Boolean(message));
      errorEl.textContent = message;
    }

    function clearErrors() {
      setFieldError(nameInput, errorName, "");
      setFieldError(emailInput, errorEmail, "");
      setFieldError(messageInput, errorMessage, "");
    }

    [
      [nameInput, errorName],
      [emailInput, errorEmail],
      [messageInput, errorMessage]
    ].forEach(([input, errorEl]) => {
      input.addEventListener("input", () => {
        if (input.classList.contains("is-invalid")) {
          setFieldError(input, errorEl, "");
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = messageInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      let valid = true;

      if (nameVal.length < 2) {
        setFieldError(
          nameInput,
          errorName,
          "Please enter your name (at least 2 characters)."
        );
        valid = false;
      }

      if (!emailPattern.test(emailVal)) {
        setFieldError(
          emailInput,
          errorEmail,
          "Please enter a valid email address."
        );
        valid = false;
      }

      if (msgVal.length < 10) {
        setFieldError(
          messageInput,
          errorMessage,
          "Please enter a message of at least 10 characters."
        );
        valid = false;
      }

      if (!valid) {
        feedback.className = "form-feedback is-error";
        feedback.textContent =
          "Please fix the highlighted fields above before checking your enquiry.";
        feedback.hidden = false;
        return;
      }

      feedback.className = "form-feedback is-success";
      const heading = document.createElement("strong");
      heading.textContent = "Enquiry checked — ready to send!";

      const summary = document.createElement("p");
      summary.style.marginTop = "6px";
      summary.textContent = `Thank you, ${nameVal} (${emailVal}). Because this is a static demonstration form, no message was transmitted.`;

      feedback.replaceChildren(heading, summary);
      feedback.hidden = false;
      form.reset();
    });
  }


  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", () => {
      renderHeader();
      renderFooter();

      const page = document.body.dataset.page;
      if (page === "home") initHomePage();
      if (page === "explore") initExplorePage();
      if (page === "favourites") initFavouritesPage();
      if (page === "about") initAboutPage();
      if (page === "contact") initContactPage();
    });
  }
})();
