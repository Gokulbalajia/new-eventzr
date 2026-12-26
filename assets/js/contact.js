(function () {
  "use strict";

  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("contact-form-status");
  if (!form || !statusEl) return;

  function showStatus(message, type) {
    statusEl.className = "mt-3 alert alert-" + type;
    statusEl.textContent = message;
  }

  function resolveEndpoint() {
    var cfg = window.EVENTZR_CONFIG || {};
    var explicit = (cfg.CONTACT_ENDPOINT || "").trim();
    if (explicit) return explicit;

    var apiBase = (cfg.API_BASE_URL || "").trim().replace(/\/+$/, "");
    if (apiBase) return apiBase + "/api/contact";

    return "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var endpoint = resolveEndpoint();
    if (!endpoint) {
      showStatus(
        "Contact form submission is not connected to a backend yet. Configure CONTACT_ENDPOINT or API_BASE_URL in assets/js/config.js to enable submissions.",
        "warning"
      );
      return;
    }

    var submitBtn = form.querySelector('button[type="submit"]');
    var originalLabel = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "sending...";
    }

    var payload = {
      name: (form.elements.name && form.elements.name.value.trim()) || "",
      email: (form.elements.email && form.elements.email.value.trim()) || "",
      country: (form.elements.country && form.elements.country.value.trim()) || "",
      phone: (form.elements.phone && form.elements.phone.value.trim()) || "",
      message: (form.elements.message && form.elements.message.value.trim()) || ""
    };

    fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(payload)
    })
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Request failed with status " + response.status);
        }
        form.reset();
        showStatus("Thank you! Your message has been sent.", "success");
      })
      .catch(function () {
        showStatus(
          "Sorry, we could not send your message right now. Please try again later.",
          "danger"
        );
      })
      .finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      });
  });
})();
