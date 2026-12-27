import { K, U, a1 } from "/assets/acd6c615252e26f5ceb.js";
let root;
let cleanup;
let busy = false;
let loaded;
let owner;
let locked = false;
function dispose() {
  cleanup?.();
  cleanup = null;
  if (root) {
    root.remove();
  }
  root = null;
  owner = null;
}
function assets() {
  if (!loaded) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/anniversary26/r08/assets/anniversary-app-D6Ou4yOQ.css";
    const css = new Promise((ok, bad) => {
      link.onload = ok;
      link.onerror = bad;
    });
    document.head.appendChild(link);
    loaded = Promise.all([import("/anniversary26/r08/entry.js"), css]).then(
      ([mod]) => mod
    );
  }
  return loaded;
}
function sync() {
  busy = false;
  const user = K.getState();
  const anchor = document.querySelector(".zNcF > .V4Mk");
  if (
    root &&
    (!root.isConnected ||
      !anchor ||
      owner !== user.profile?.id ||
      user.status !== "authenticated")
  ) {
    dispose();
  }
  if (
    !anchor ||
    !user.profile?.id ||
    user.status !== "authenticated" ||
    root ||
    locked
  ) {
    return;
  }
  const slot = (root = document.createElement("div"));
  owner = user.profile.id;
  slot.style.display = "contents";
  anchor.before(slot);
  assets()
    .then((mod) => {
      if (
        root === slot &&
        slot.isConnected &&
        K.getState().profile?.id === owner
      ) {
        cleanup = mod.mount(slot, K, U, a1);
      }
    })
    .catch(() => {
      if (root === slot) {
        locked = true;
        dispose();
      }
    });
}
function schedule() {
  if (
    busy ||
    (root?.isConnected &&
      owner === K.getState().profile?.id &&
      K.getState().status === "authenticated")
  ) {
    return;
  }
  busy = true;
  queueMicrotask(sync);
}
const obs = new MutationObserver((changes) => {
  if (root?.isConnected || busy) {
    return;
  }
  if (
    root ||
    changes.some((c) =>
      [...c.addedNodes].some(
        (el) =>
          el.nodeType === 1 &&
          (el.classList.contains("zNcF") ||
            el.classList.contains("V4Mk") ||
            el.querySelector(".V4Mk"))
      )
    )
  ) {
    schedule();
  }
});
obs.observe(document.body, { childList: true, subtree: true });
K.subscribe(schedule);
addEventListener("pagehide", dispose);
addEventListener("pageshow", sync);
addEventListener(
  "click",
  (e) => {
    const link = e.target.closest?.("nav a[data-recap-portal-link]");
    if (
      !link ||
      !root ||
      !root.isConnected ||
      !root.querySelector("[data-year-recap-banner] button:enabled") ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey
    ) {
      return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    root.querySelector("[data-year-recap-banner] button:enabled").click();
  },
  true
);
sync();
