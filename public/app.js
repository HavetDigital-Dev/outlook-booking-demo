(function () {
  var frame = document.getElementById("booking-frame");
  var placeholder = document.getElementById("booking-placeholder");
  var url =
    (window.__APP_CONFIG__ && window.__APP_CONFIG__.calendlyUrl) || "";

  url = String(url).trim();

  if (!url || url === "__CALENDLY_URL__") {
    frame.setAttribute("hidden", "true");
    placeholder.hidden = false;
    return;
  }

  frame.src = url;
  placeholder.hidden = true;
  frame.removeAttribute("hidden");
})();
