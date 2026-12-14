let registro;
const VERIFICAR_ATUALIZACAO_MS = 60 * 60 * 1000;

export function registrarOffline() {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((r) => {
        registro = r;
        window.setInterval(
          () => r.update().catch(() => {}),
          VERIFICAR_ATUALIZACAO_MS,
        );
      })
      .catch((erro) => console.warn("Modo offline indisponível:", erro));
  });
}
export function aplicarAtualizacaoPendente() {
  const espera = registro?.waiting;
  if (!espera) return;
  navigator.serviceWorker.addEventListener(
    "controllerchange",
    () => window.location.reload(),
    { once: true },
  );
  espera.postMessage("APLICAR_ATUALIZACAO");
}
