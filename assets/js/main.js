/* Gufan Cloud — interaction: nav, reveal, form. No dependencies. */
(function () {
  "use strict";

  /* ---- mobile nav ---- */
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("primary-nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- scroll reveal (only when JS + IntersectionObserver) ---- */
  var items = document.querySelectorAll(".reveal");
  if (items.length) {
    if ("IntersectionObserver" in window && !document.documentElement.classList.contains("no-motion")) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            var i = Array.prototype.indexOf.call(items, en.target);
            en.target.style.transitionDelay = (i % 6) * 55 + "ms";
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add("in"); });
    }
  }

  /* ---- contact form: no backend, hands off to the visitor's mail client ---- */
  var form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = document.getElementById("form-ok");
      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var topic = (data.get("topic") || "General enquiry").toString();
      var message = (data.get("message") || "").toString().trim();
      if (!name || !email || !message) {
        alert("Please fill in your name, email address and a short message.");
        return;
      }
      var subject = "Website enquiry — " + topic + " — " + name;
      var body = "Name: " + name + "\nEmail: " + email + "\nCompany: " +
        ((data.get("company") || "—").toString()) + "\nTopic: " + topic +
        "\n\n" + message + "\n";
      var href = "mailto:contact@gufanyun.xyz?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      window.location.href = href;
      ok.textContent = "Your mail client is opening with the message ready. If nothing happens, write to contact@gufanyun.xyz directly.";
      ok.classList.add("on");
      form.reset();
    });
  }

  /* ---- footer year ---- */
  var y = document.querySelectorAll("[data-year]");
  for (var i = 0; i < y.length; i++) y[i].textContent = new Date().getFullYear();
})();
