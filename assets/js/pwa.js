"use strict";

(() => {
  if (!("serviceWorker" in navigator)) return;

  const root = (() => {
    const { pathname } = window.location;
    if (pathname.includes("/trips/")) {
      return `${pathname.split("/trips/")[0].replace(/\/?$/, "/")}`;
    }
    // Homepage: keep directory of current path (supports / and /road-journals/)
    if (pathname.endsWith(".html")) {
      return pathname.replace(/[^/]+$/, "");
    }
    return pathname.endsWith("/") ? pathname : `${pathname}/`;
  })();

  const workerUrl = new URL("sw.js", `${window.location.origin}${root}`).href;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register(workerUrl, { scope: root }).catch(() => {
      // Optional enhancement — site remains usable without SW.
    });
  });
})();
