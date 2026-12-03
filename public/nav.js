(function () {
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
