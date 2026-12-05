(function () {
  "use strict";

  /* honour old Chirpy-style w="300" image attributes */
  var imgs = document.querySelectorAll(".post-content img[w]");
  for (var i = 0; i < imgs.length; i++) {
    var w = parseInt(imgs[i].getAttribute("w"), 10);
    if (w) imgs[i].style.maxWidth = w + "px";
  }

  /* build the "contents" list from the headings in this post */
  var toc = document.getElementById("post-toc");
  var nav = document.getElementById("toc-nav");
  var layout = document.querySelector(".post-layout");
  if (!toc || !nav || !layout) return;

  var headings = Array.prototype.slice.call(
    document.querySelectorAll(".post-content h1, .post-content h2, .post-content h3")
  );

  var title = document.querySelector(".post-title");
  var postTitle = title ? title.textContent.trim().toLowerCase() : "";

  /* skip a lone h1 that only repeats the post title */
  var items = headings.filter(function (h) {
    return !(h.tagName === "H1" && h.textContent.trim().toLowerCase() === postTitle);
  });

  if (items.length < 2) {
    var wide = document.querySelector(".page--post");
    if (wide) wide.classList.remove("page--post");
    return;
  }

  function slugify(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
  }

  var minLevel = 3;
  items.forEach(function (h) {
    var level = parseInt(h.tagName.charAt(1), 10);
    if (level < minLevel) minLevel = level;
  });

  var seen = {};
  items.forEach(function (h) {
    if (!h.id) {
      var base = slugify(h.textContent) || "section";
      var id = base;
      var n = 2;
      while (seen[id] || document.getElementById(id)) {
        id = base + "-" + n;
        n += 1;
      }
      h.id = id;
    }
    seen[h.id] = true;

    var link = document.createElement("a");
    link.href = "#" + h.id;
    link.textContent = h.textContent.trim();

    var depth = parseInt(h.tagName.charAt(1), 10) - minLevel;
    if (depth > 0) link.className = "toc-lvl-" + Math.min(depth, 2);

    nav.appendChild(link);
  });

  toc.hidden = false;
  layout.classList.add("has-toc");

  /* open on desktop, collapsed on narrow screens */
  var narrow = window.matchMedia("(max-width: 900px)");
  function syncOpen() {
    toc.open = !narrow.matches;
  }
  syncOpen();
  if (narrow.addEventListener) narrow.addEventListener("change", syncOpen);

  /* highlight the section currently in view */
  if ("IntersectionObserver" in window) {
    var links = {};
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (a) {
      links[a.getAttribute("href").slice(1)] = a;
    });

    var active = null;
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var link = links[entry.target.id];
          if (!link || link === active) return;
          if (active) active.classList.remove("is-active");
          link.classList.add("is-active");
          active = link;
        });
      },
      { rootMargin: "0px 0px -70% 0px", threshold: 0 }
    );

    items.forEach(function (h) {
      observer.observe(h);
    });
  }
})();
