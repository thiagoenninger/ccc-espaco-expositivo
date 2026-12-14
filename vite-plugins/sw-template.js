/* Service worker offline-first. O build gera dist/sw.js a partir deste modelo. */
const CACHE = "espaco-expositivo-__VERSAO__";
const ARQUIVOS = __ARQUIVOS__;

self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches
      .open(CACHE)
      .then((c) =>
        c.addAll(ARQUIVOS.map((u) => new Request(u, { cache: "reload" }))),
      ),
  );
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nomes) =>
        Promise.all(
          nomes
            .filter((n) => n.startsWith("espaco-expositivo-") && n !== CACHE)
            .map((n) => caches.delete(n)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// A nova versão só assume quando o app avisa (na Home, sem visitante em uso).
self.addEventListener("message", (evento) => {
  if (evento.data === "APLICAR_ATUALIZACAO") self.skipWaiting();
});

/** Conteúdo editável (JSON e mídia): responde do cache e atualiza em segundo plano. */
async function cacheDepoisRede(cache, request) {
  const salvo = await cache.match(request, {
    ignoreSearch: true,
    ignoreVary: true,
  });
  const rede = fetch(request)
    .then((resposta) => {
      if (resposta.ok) cache.put(request, resposta.clone());
      return resposta;
    })
    .catch(() => null);
  if (salvo) {
    rede.catch(() => {});
    return salvo;
  }
  return (await rede) ?? Response.error();
}

/** Arquivos do app (com hash no nome): cache primeiro. */
async function cachePrimeiro(cache, request) {
  const salvo = await cache.match(request, {
    ignoreSearch: true,
    ignoreVary: true,
  });
  if (salvo) return salvo;
  try {
    return await fetch(request);
  } catch (erro) {
    if (request.mode === "navigate")
      return (await cache.match("./index.html")) ?? Response.error();
    throw erro;
  }
}

self.addEventListener("fetch", (evento) => {
  const { request } = evento;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  const ehConteudo = url.pathname.includes("/content/");
  evento.respondWith(
    caches
      .open(CACHE)
      .then((cache) =>
        ehConteudo
          ? cacheDepoisRede(cache, request)
          : cachePrimeiro(cache, request),
      ),
  );
});
