(function () {
  "use strict";
  const html = document.documentElement;
  const switcher = document.getElementById("switch-language");
  const menu = document.querySelector("#site-nav > button");
  const menuLinks = document.getElementById("more-navigation");
  const pageTitle = document.title;
  const heading = document.querySelector(".page__title [data-locale], .archive h2 [data-locale]")?.parentElement;
  const labels = Array.from(document.querySelectorAll("[data-alt-zh]"));

  labels.forEach(node => {
    node.dataset.altEn = node.alt || node.getAttribute("aria-label");
  });

  function setLanguage(zh) {
    html.lang = zh ? "zh-CN" : "en";
    switcher.setAttribute("aria-label", zh ? "Switch to English" : "切换到中文");
    menu.setAttribute("aria-label", zh ? "导航菜单" : "Menu");
    labels.forEach(node => {
      const label = zh ? node.dataset.altZh : node.dataset.altEn;
      node.setAttribute(node.tagName === "IMG" ? "alt" : "aria-label", label);
    });
    const title = heading && heading.querySelector('[data-locale="zh"]');
    document.title = zh && title ? title.textContent + " · 朱镇" : pageTitle;
    window.dispatchEvent(new Event("resize"));
  }

  if (switcher && menu && menuLinks) {
    switcher.hidden = false;
    setLanguage(html.lang.startsWith("zh"));
    switcher.addEventListener("click", () => {
      const zh = !html.lang.startsWith("zh");
      setLanguage(zh);
      const lang = zh ? "zh" : "en";
      try { localStorage.setItem("zz-lang", lang); } catch (err) {}
      const url = new URL(location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", lang);
        history.replaceState(null, "", url);
      }
    });
    const syncMenu = () => menu.setAttribute("aria-expanded", String(!menuLinks.classList.contains("hidden")));
    new MutationObserver(syncMenu).observe(menuLinks, { attributes: true, attributeFilter: ["class"] });
    syncMenu();
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !menuLinks.classList.contains("hidden")) {
        menu.click();
        menu.focus();
      }
    });
  }

  const previews = [...document.querySelectorAll("video[data-preview-video]")];
  if (!previews.length) return;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const visible = new Set();

  function refresh() {
    previews.forEach(video => {
      if (!visible.has(video) || motion.matches || document.hidden || navigator.connection?.saveData) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) video.src = video.dataset.previewVideo;
      video.muted = true;
      video.play().catch(() => {});
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      refresh();
    });
    previews.forEach(video => observer.observe(video));
  } else {
    previews.forEach(video => visible.add(video));
    refresh();
  }
  motion.addEventListener?.("change", refresh);
  document.addEventListener("visibilitychange", refresh);
})();
