"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";

export default function RedeemCode() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("");

  const handleRedeem = async () => {
    setStatus("Verificando...");

    // Simulação da lógica de verificação de código no Supabase
    // const { data, error } = await supabase.from('activation_codes').select('*').eq('code', code).single();

    if (code === "PRO2026") { // Código de demonstração
      setStatus("Código ativado com sucesso!");
    } else {
      setStatus("Código inválido ou expirado.");
    }
  };

  return (
    <div className="mt-6 pt-6 border-t border-[#E6E4DD]">
      <h4 className="text-sm font-medium mb-3">Já tem um código de ativação?</h4>
      <div className="flex gap-2">
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Insira seu código"
          className="flex-1 px-3 py-2 border border-[#E6E4DD] rounded-sm text-sm"
        />
        <button
          onClick={handleRedeem}
          className="px-4 py-2 bg-[#E6E4DD] text-[#1A1A1A] text-sm rounded-sm hover:bg-[#dcdada]"
        >
          Ativar
        </button>
      </div>
      {status && <p className="mt-2 text-xs text-[#2D4F52]">{status}</p>}
    </div>
  );
}
