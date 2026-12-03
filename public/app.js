(function () {
  var frame = document.getElementById("booking-frame");
  var placeholder = document.getElementById("booking-placeholder");
  var url =
    (window.__APP_CONFIG__ && window.__APP_CONFIG__.calendlyUrl) || "";

  if (!frame) return;

  url = String(url).trim();

  if (!url || url === "__CALENDLY_URL__") {
    frame.setAttribute("hidden", "true");
    if (placeholder) {
      placeholder.hidden = false;
      placeholder.removeAttribute("hidden");
      placeholder.style.display = "grid";
    }
    return;
  }

  frame.src = url;
  frame.removeAttribute("hidden");
  if (placeholder) {
    placeholder.remove();
  }
})();
