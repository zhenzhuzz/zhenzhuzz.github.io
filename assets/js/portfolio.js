(function () {
  "use strict";
  const html = document.documentElement;
  const switcher = document.getElementById("switch-language");
  const menu = document.querySelector("#site-nav > button");
  const menuLinks = document.getElementById("more-navigation");
  const pageTitle = document.title;
  const heading = document.querySelector(".page__title");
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
    document.querySelectorAll(".sports-project").forEach(item => {
      const label = item.querySelector('.title [data-locale="' + (zh ? "zh" : "en") + '"]').textContent;
      const cc = item.querySelector("[data-captions]");
      cc.title = zh ? "英文字幕" : "English subtitles";
      cc.setAttribute("aria-label", cc.title);
      item.querySelectorAll(".watch-area, .watch-area video").forEach(el => el.setAttribute("aria-label", label));
      item.querySelectorAll("[data-watch]").forEach(el => el.setAttribute("aria-label", (zh ? "观看视频 · " : "Watch video · ") + label));
    });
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

  const toggle = document.getElementById("toggle-motion");
  if (!toggle) return;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const previews = Array.from(document.querySelectorAll("[data-preview], [data-preview-video]"));
  const visible = new Set();
  const defaultMotion = () => !motion.matches && !(navigator.connection && navigator.connection.saveData);
  let animate = defaultMotion();
  let current = null;

  function updatePreview(node) {
    const show = animate && visible.has(node) && !document.hidden && !current;
    if (node.tagName === "VIDEO") {
      if (show) {
        if (!node.hasAttribute("src")) node.src = node.dataset.previewVideo;
        node.muted = true;
        node.play().catch(() => {});
      } else node.pause();
    } else {
      if (!node.dataset.poster) node.dataset.poster = node.getAttribute("src");
      const src = show && !node.dataset.unavailable ? node.dataset.preview : node.dataset.poster;
      if (node.getAttribute("src") !== src) node.src = src;
    }
  }

  function refresh() {
    toggle.querySelector('[data-action="stop"]').hidden = !animate;
    toggle.querySelector('[data-action="start"]').hidden = animate;
    previews.forEach(updatePreview);
  }

  previews.filter(el => el.tagName === "IMG").forEach(img => {
    img.addEventListener("error", () => {
      if (img.getAttribute("src") !== img.dataset.preview) return;
      img.dataset.unavailable = "true";
      updatePreview(img);
    });
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
        updatePreview(entry.target);
      });
    }, { rootMargin: "70px" });
    previews.forEach(node => observer.observe(node));
  } else {
    previews.forEach(node => visible.add(node));
  }
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    animate = !animate;
    refresh();
  });
  if (motion.addEventListener) motion.addEventListener("change", () => {
    animate = defaultMotion();
    refresh();
  });
  document.addEventListener("visibilitychange", refresh);

  function closeFilm(restore) {
    if (!current) return;
    const { item, area, player, trigger } = current;
    current = null;
    player.pause();
    player.removeAttribute("src");
    player.load();
    item.classList.remove("is-playing");
    area.hidden = true;
    refresh();
    if (restore) {
      trigger.focus({ preventScroll: true });
      item.scrollIntoView({ block: "nearest" });
    }
  }

  document.querySelectorAll(".sports-project").forEach(item => {
    const area = item.querySelector(".watch-area");
    const player = area.querySelector("video");
    const close = area.querySelector("[data-close]");
    const retry = area.querySelector(".watch-retry");
    const captions = area.querySelector("[data-captions]");
    const subtitle = player.textTracks[0];
    const ccState = () => captions.setAttribute("aria-pressed", String(subtitle.mode === "showing"));
    if (subtitle) {
      captions.addEventListener("click", () => {
        subtitle.mode = subtitle.mode === "showing" ? "disabled" : "showing";
        ccState();
      });
      player.textTracks.addEventListener("change", ccState);
    } else captions.hidden = true;
    const cues = Array.from(area.querySelectorAll("[data-start]"));
    if (!player.canPlayType("video/mp4")) return;
    function highlight() {
      const index = cues.reduce((last, cue, i) => Number(cue.dataset.start) <= player.currentTime ? i : last, 0);
      cues.forEach((cue, i) => {
        if (i === index) cue.setAttribute("aria-current", "true");
        else cue.removeAttribute("aria-current");
      });
    }
    item.querySelectorAll("[data-watch]").forEach(trigger => {
      trigger.setAttribute("aria-controls", area.id);
      trigger.addEventListener("click", event => {
        if (event.metaKey || event.shiftKey || event.ctrlKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        closeFilm(false);
        current = { item, area, player, trigger };
        area.hidden = false;
        retry.hidden = true;
        player.hidden = false;
        item.classList.add("is-playing");
        player.src = trigger.href;
        if (subtitle) ccState();
        player.play().catch(() => {});
        highlight();
        refresh();
        close.focus({ preventScroll: true });
        item.scrollIntoView({ block: "start" });
      });
    });
    cues.forEach(cue => cue.addEventListener("click", () => {
      player.currentTime = Number(cue.dataset.start);
      highlight();
      player.play().catch(() => {});
    }));
    player.addEventListener("timeupdate", highlight);
    player.addEventListener("error", () => {
      if (current && current.player === player && player.hasAttribute("src")) {
        retry.hidden = false;
        player.hidden = true;
      }
    });
    close.addEventListener("click", () => closeFilm(true));
  });
  window.addEventListener("hashchange", () => {
    if (current && location.hash !== "#" + current.item.id) closeFilm(false);
  });
  window.addEventListener("pagehide", () => closeFilm(false));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !document.fullscreenElement) closeFilm(true);
  });
  refresh();
})();
