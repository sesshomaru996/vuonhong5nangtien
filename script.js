$(function () {
  const mobile = window.matchMedia("(max-width: 660px)");
  const menu = $("#menu");
  const toggle = $(".menu-toggle");

  function closeMenu() {
    menu.removeClass("is-open");
    toggle.attr("aria-expanded", "false");
  }

  function updateMenu() {
    toggle.prop("hidden", !mobile.matches);
    closeMenu();
  }

  $(".header-inner").addClass("js-menu");
  updateMenu();
  mobile.addEventListener("change", updateMenu);

  toggle.on("click", function () {
    menu.toggleClass("is-open");
    toggle.attr("aria-expanded", String(menu.hasClass("is-open")));
  });

  menu.on("click", "a", function () {
    if (!mobile.matches) return;
    const section = document.getElementById(this.hash.slice(1));
    closeMenu();
    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
  });

  $(".header-inner").on("keydown", function (event) {
    if (event.key === "Escape" && menu.hasClass("is-open")) {
      closeMenu();
      toggle.trigger("focus");
    }
  });

  if ("IntersectionObserver" in window) {
    const reveal = new IntersectionObserver(function (entries) {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("is-revealed");
        reveal.unobserve(target);
      }
    }, { rootMargin: "-24px 0px" });

    document.querySelectorAll(".intro, .benefits h2, .benefit-grid article, .section-heading, .ingredient, .contact-panel")
      .forEach(element => reveal.observe(element));
  }
});
