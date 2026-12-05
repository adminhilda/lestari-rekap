// Service worker minimal: wajib agar Chrome menganggap aplikasi bisa dipasang
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
