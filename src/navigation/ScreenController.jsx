import { useState } from "react";
import { Details } from "../screens/Details/Details";
import { Home } from "../screens/Home/Home";

export function ScreenController({ exhibition }) {
  const [tela, setTela] = useState("home");
  return tela === "home" ? (
    <Home exhibition={exhibition} onEnter={() => setTela("details")} />
  ) : (
    <Details exhibition={exhibition} onBack={() => setTela("home")} />
  );
}
