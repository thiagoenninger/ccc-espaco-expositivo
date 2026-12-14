import { useCallback, useEffect, useRef, useState } from "react";
import { resolveIdleSeconds, useIdleReset } from "../hooks/useIdleReset";
import { aplicarAtualizacaoPendente } from "../offline/registerSW";
import { Details } from "../screens/Details/Details";
import { Home } from "../screens/Home/Home";
import styles from "./ScreenController.module.css";

const SAIDA_MS = 400;
const CHECAR_ATUALIZACAO_MS = 5 * 60 * 1000;

export function ScreenController({ exhibition }) {
  const [tela, setTela] = useState("home");
  const [saindo, setSaindo] = useState(false);
  const timer = useRef(null);

  const irPara = useCallback((destino) => {
    if (timer.current !== null) return;
    setSaindo(true);
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setTela(destino);
      setSaindo(false);
    }, SAIDA_MS);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (tela !== "home") return undefined;
    aplicarAtualizacaoPendente();
    const id = window.setInterval(
      aplicarAtualizacaoPendente,
      CHECAR_ATUALIZACAO_MS,
    );
    return () => window.clearInterval(id);
  }, [tela]);

  useIdleReset({
    enabled: tela === "details" && !saindo,
    seconds: resolveIdleSeconds(exhibition.settings.idleSeconds),
    onTimeout: () => irPara("home"),
  });

  return (
    <div
      key={tela}
      className={`${styles.tela} ${saindo ? styles.saindo : styles.entrando}`}
    >
      {tela === "home" ? (
        <Home exhibition={exhibition} onEnter={() => irPara("details")} />
      ) : (
        <Details exhibition={exhibition} onBack={() => irPara("home")} />
      )}
    </div>
  );
}
