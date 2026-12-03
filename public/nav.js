(function () {
  var config = window.__APP_CONFIG__ || {};
  var siteName = String(config.siteName || "").trim();
  if (siteName && siteName !== "__SITE_NAME__") {
    document.querySelectorAll("[data-brand]").forEach(function (el) {
      el.textContent = siteName;
    });
    var title = document.querySelector("[data-brand-title]");
    if (title) {
      document.title = document.title.replace("Plateforme RDV", siteName);
    }
  }

  var page = document.body.getAttribute("data-page");
  var links = document.querySelectorAll("[data-nav]");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  links.forEach(function (link) {
    if (link.getAttribute("data-nav") === page) {
      link.setAttribute("aria-current", "page");
      link.classList.add("is-active");
    }
  });

  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();
