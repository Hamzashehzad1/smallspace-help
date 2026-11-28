/* smallspace.help — main.js */
(function () {
  "use strict";

  /* Mobile nav */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  /* Active nav link */
  var page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    var target = href.split("/").pop();
    if (target === page || (page !== "index.html" && page !== "" && href.indexOf("blog") > -1 && window.location.pathname.indexOf("/blog/") > -1)) {
      a.classList.add("active");
    }
    if (page === "" && target === "index.html") a.classList.add("active");
  });

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* Blog filter + search (blog.html only) */
  var toolbar = document.querySelector(".toolbar");
  if (toolbar) {
    var buttons = toolbar.querySelectorAll(".filter-btn");
    var searchInput = document.getElementById("blog-search");
    var cards = document.querySelectorAll("[data-category]");
    var noResults = document.querySelector(".no-results");
    var activeCat = "all";

    function applyFilter() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visible = 0;
      cards.forEach(function (card) {
        var cat = card.getAttribute("data-category");
        var text = card.textContent.toLowerCase();
        var show = (activeCat === "all" || cat === activeCat) && (!q || text.indexOf(q) > -1);
        card.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (noResults) noResults.style.display = visible ? "none" : "block";
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        activeCat = btn.getAttribute("data-filter");
        applyFilter();
      });
    });
    if (searchInput) searchInput.addEventListener("input", applyFilter);

    /* Category tiles / links elsewhere can deep-link: blog.html?cat=kitchen */
    var params = new URLSearchParams(window.location.search);
    var cat = params.get("cat");
    if (cat) {
      buttons.forEach(function (b) {
        if (b.getAttribute("data-filter") === cat) b.click();
      });
    }
  }

  /* Newsletter placeholder: friendly inline confirmation, no backend */
  document.querySelectorAll(".news-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input[type='email']");
      var note = form.parentElement.querySelector(".news-note");
      if (input && input.value) {
        if (note) note.textContent = "Lovely — you're on the list. First small-space letter lands this Sunday.";
        input.value = "";
        input.placeholder = "You're in ✓";
      }
    });
  });
})();
