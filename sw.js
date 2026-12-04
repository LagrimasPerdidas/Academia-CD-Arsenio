/**
 * Service Worker — C.D. Arsénio Shotokan (Guia Técnico PWA)
 * Estratégia:
 * - App Shell (HTML, CSS, JS, logo, ícones): Cache-First com atualização em background.
 * - Fotografias leves de técnicas: Stale-While-Revalidate (guardadas em cache separado).
 * - Vídeos MP4/streams de Katas: Network-First / Pass-through sem estourar o armazenamento móvel
 *   nem bloquear a instalação offline do PWA.
 */

const CACHE_SHELL = "cd-arsenio-shell-v10";
const CACHE_FOTOS = "cd-arsenio-fotos-v1";

const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/sites-incriveis.css",
  "./css/styles.css",
  "./js/sites-incriveis.js",
  "./js/data.js",
  "./js/quiz.js",
  "./js/app.js",
  "./assets/logo-academia.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_SHELL).then((cache) => {
      return Promise.allSettled(
        SHELL_ASSETS.map((url) =>
          cache.add(url).catch(() => null)
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  const permitidos = [CACHE_SHELL, CACHE_FOTOS];
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => !permitidos.includes(key))
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Vídeos de Katas ou requisições com Range: vão direto à rede para não encher cache
  if (
    req.headers.get("range") ||
    url.pathname.includes("/assets/videos/") ||
    /\.(mp4|webm|mov)$/i.test(url.pathname)
  ) {
    event.respondWith(
      fetch(req).catch(() =>
        new Response(JSON.stringify({ offline: true }), {
          status: 503,
          headers: { "Content-Type": "application/json" }
        })
      )
    );
    return;
  }

  // Fotografias de técnicas: Cache sob demanda + atualização em segundo plano
  if (url.pathname.includes("/assets/fotos/")) {
    event.respondWith(
      caches.open(CACHE_FOTOS).then((cache) =>
        cache.match(req).then((cached) => {
          const networkFetch = fetch(req)
            .then((res) => {
              if (res && res.ok) {
                cache.put(req, res.clone());
              }
              return res;
            })
            .catch(() => cached);
          return cached || networkFetch;
        })
      )
    );
    return;
  }

  // Shell da aplicação (mesma origem): Cache-First com fallback seguro para index.html
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) {
          // Atualiza em segundo plano sem atrasar a resposta
          fetch(req)
            .then((res) => {
              if (res && res.ok) {
                caches.open(CACHE_SHELL).then((c) => c.put(req, res));
              }
            })
            .catch(() => null);
          return cached;
        }
        return fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_SHELL).then((c) => c.put(req, copy));
            }
            return res;
          })
          .catch(() => {
            if (req.mode === "navigate") {
              return caches.match("./index.html");
            }
            return new Response("Offline", { status: 503 });
          });
      })
    );
  }
});
