(() => {
  const viewer = document.getElementById("viewer"), frame = document.getElementById("viewerFrame"), title = document.getElementById("viewerTitle");
  function open(src, name) {
    if (typeof music !== "undefined" && !music.paused) musicBtn.click();
    title.textContent = name; frame.src = src;
    viewer.classList.add("open"); viewer.setAttribute("aria-hidden", "false");
    history.pushState({ viewer: 1 }, "");
  }
  function close(fromPop) {
    if (!viewer.classList.contains("open")) return;
    viewer.classList.remove("open"); viewer.setAttribute("aria-hidden", "true"); frame.src = "about:blank";
    if (!fromPop && history.state && history.state.viewer) history.back();
  }
  window.openCase = open;
  document.querySelectorAll("[data-case]").forEach(b => b.addEventListener("click", () => open(b.dataset.case, b.dataset.title)));
  document.getElementById("viewerBack").addEventListener("click", () => close(false));
  window.addEventListener("popstate", () => close(true));
})();
