/**
 * Service Worker — C.D. Arsénio Shotokan (Guia Técnico PWA)
 * Estratégia:
 * - Nunca devolve nem guarda respostas `redirected: true` em navegações
 *   (evita ERR_FAILED no Chrome/Android ao abrir o app instalado).
 * - App Shell: Cache-First com atualização em background + fallback limpo.
 * - Fotografias leves: Stale-While-Revalidate em cache separado.
 * - Vídeos MP4/streams de Katas: direto à rede para não encher cache.
 */

const CACHE_SHELL = "cd-arsenio-shell-v39";
const CACHE_FOTOS = "cd-arsenio-fotos-v1";

const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/sites-incriveis.css",
  "./css/styles.css",
  "./js/sites-incriveis.js",
  "./js/data-katas.js",
  "./js/data-teoria.js",
  "./js/data.js",
  "./js/quiz.js",
  "./js/app.js",
  "./assets/logo-academia.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png"
];

function limparRedirecionamento(res) {
  if (!res || !res.redirected) return res;
  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers: new Headers(res.headers)
  });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_SHELL).then((cache) => {
      return Promise.allSettled(
        SHELL_ASSETS.map((url) =>
          fetch(url, { cache: "no-store" })
            .then((res) => (res && res.ok && !res.redirected ? cache.put(url, res) : null))
            .catch(() => null)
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

// Atualização direta solicitada pelo botão "Atualizar App" dentro do aplicativo
self.addEventListener("message", (event) => {
  if (!event.data) return;

  if (event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
    return;
  }

  if (event.data.type === "FORCAR_ATUALIZACAO") {
    const responder = (ok) => {
      if (event.ports && event.ports[0]) {
        event.ports[0].postMessage({ ok: Boolean(ok), versao: CACHE_SHELL });
      }
    };

    event.waitUntil(
      caches
        .open(CACHE_SHELL)
        .then((cache) =>
          Promise.all(
            SHELL_ASSETS.map((url) =>
              fetch(url, { cache: "no-store" })
                .then((res) => {
                  const limpa = limparRedirecionamento(res);
                  return limpa && limpa.ok ? cache.put(url, limpa) : null;
                })
                .catch(() => null)
            )
          )
        )
        .then(() => self.skipWaiting())
        .then(() => self.clients.claim())
        .then(() => responder(true))
        .catch(() => responder(false))
    );
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // Vídeos de Katas ou requisições com Range: vão direto à rede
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

  // Navegações (ex.: abrir o ícone do app instalado): garante resposta 200 sem redirect e busca versão recente online
  if (req.mode === "navigate" && url.origin === self.location.origin) {
    event.respondWith(
      fetch(req, { cache: "no-cache" })
        .then((res) => {
          const limpa = limparRedirecionamento(res);
          if (limpa && limpa.ok) {
            const copy = limpa.clone();
            caches.open(CACHE_SHELL).then((c) => c.put("./", copy));
          }
          return limpa;
        })
        .catch(() =>
          caches.match("./").then((cached) => cached || caches.match("./index.html"))
        )
    );
    return;
  }

  // Fotografias e ilustrações de técnicas: Cache sob demanda + atualização em segundo plano
  if (url.pathname.includes("/assets/fotos/") || url.pathname.includes("/assets/ilustracoes/")) {
    event.respondWith(
      caches.open(CACHE_FOTOS).then((cache) =>
        cache.match(req).then((cached) => {
          const networkFetch = fetch(req)
            .then((res) => {
              if (res && res.ok && !res.redirected) {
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

  // Shell da aplicação (mesma origem):
  // - HTML/JS/CSS/JSON: Network-First com timeout curto (busca a versão mais recente online e mantém fallback offline).
  // - Imagens/ícones estáticos: Cache-First com atualização em segundo plano.
  if (url.origin === self.location.origin) {
    const ehCodigo = /\.(html|js|css|json)$/i.test(url.pathname) || url.pathname === "/";
    if (ehCodigo) {
      event.respondWith(
        new Promise((resolve) => {
          let resolvido = false;
          const tentarCache = () =>
            caches.match(req).then((c) => (c && !c.redirected ? c : caches.match("./")));

          const timer = setTimeout(() => {
            tentarCache().then((cached) => {
              if (!resolvido && cached) {
                resolvido = true;
                resolve(cached);
              }
            });
          }, 2800);

          fetch(req, { cache: "no-cache" })
            .then((res) => {
              clearTimeout(timer);
              const limpa = limparRedirecionamento(res);
              if (limpa && limpa.ok) {
                const copy = limpa.clone();
                caches.open(CACHE_SHELL).then((c) => c.put(req, copy));
              }
              if (!resolvido) {
                resolvido = true;
                resolve(limpa);
              }
            })
            .catch(() => {
              clearTimeout(timer);
              if (!resolvido) {
                resolvido = true;
                tentarCache().then((cached) => resolve(cached));
              }
            });
        })
      );
      return;
    }

    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached && !cached.redirected) {
          fetch(req)
            .then((res) => {
              if (res && res.ok && !res.redirected) {
                caches.open(CACHE_SHELL).then((c) => c.put(req, res));
              }
            })
            .catch(() => null);
          return cached;
        }
        return fetch(req)
          .then((res) => {
            const limpa = limparRedirecionamento(res);
            if (limpa && limpa.ok) {
              const copy = limpa.clone();
              caches.open(CACHE_SHELL).then((c) => c.put(req, copy));
            }
            return limpa;
          })
          .catch(() => caches.match("./"));
      })
    );
  }
});
