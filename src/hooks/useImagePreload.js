import { useEffect } from "react";

export function useImagePreload(urls) {
  const chave = urls.filter(Boolean).join("\n");

  useEffect(() => {
    const lista = chave ? chave.split("\n") : [];
    const imagens = lista.map((url) => {
      const img = new Image();
      img.decoding = "async";
      img.src = url;
      if (typeof img.decode === "function") img.decode().catch(() => {});
      return img;
    });

    return () => {
      imagens.length = 0;
    };
  }, [chave]);
}
