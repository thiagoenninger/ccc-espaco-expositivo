import { useCallback, useEffect, useRef, useState } from "react";
import { resolveIdleSeconds, useIdleReset } from "../hooks/useIdleReset";
import { Details } from "../screens/Details/Details";
import { Home } from "../screens/Home/Home";
import styles from "./ScreenController.module.css";

const SAIDA_MS = 400;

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
