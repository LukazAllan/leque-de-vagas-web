"use client";

import { useRouter } from "next/navigation";

export default function BotaoDeVoltar() {
  const router = useRouter();

  return (
    <button type="button" className="botao botao-secundario voltar" onClick={() => router.back()}>
      Voltar
    </button>
  );
}
