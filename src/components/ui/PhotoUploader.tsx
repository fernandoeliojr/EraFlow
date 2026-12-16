"use client";

import { useState } from "react";
import { Upload, Loader2, CheckCircle2, X } from "lucide-react";

export default function PhotoUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");
  const [transformedImage, setTransformedImage] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setTransformedImage(null);
      setStatus("idle");
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setStatus("processing");

    // 1. Iniciar transformação
    console.log("Enviando requisição...");
    const response = await fetch("/api/transform", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: "demo-user-123", imageUrl: "https://example.com/demo.jpg", prompt: "Era vitoriana" }),
    });

    const textResponse = await response.text();
    console.log("Resposta bruta:", textResponse);

    if (!response.ok) {
        setStatus(`Erro de servidor: ${response.status}`);
        setLoading(false);
        return;
    }

    const { id, error } = JSON.parse(textResponse);
    if (error) {
      setStatus(`Erro: ${error}`);
      setLoading(false);
      return;
    }

    // 2. Polling
    let pollAttempts = 0;
    const interval = setInterval(async () => {
      const pollResponse = await fetch(`/api/transform/${id}`);
      const prediction = await pollResponse.json();

      if (prediction.status === "succeeded") {
        clearInterval(interval);
        setTransformedImage(prediction.output[0]);
        setLoading(false);
        setStatus("success");
      } else if (prediction.status === "failed") {
        clearInterval(interval);
        setStatus("Falha na transformação.");
        setLoading(false);
      }

      pollAttempts++;
      if (pollAttempts > 20) {
        clearInterval(interval);
        setStatus("Tempo esgotado.");
        setLoading(false);
      }
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <div className="border border-[#E6E4DD] p-8 rounded-sm bg-white">
        <h2 className="text-xl font-medium mb-6">Transformar Foto</h2>

        <div className="mb-6">
          <label className="block text-sm font-medium text-[#2D4F52] mb-2">
            Selecione a imagem
          </label>
          <input
            type="file"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border-0 file:text-sm file:font-medium file:bg-[#E6E4DD] file:text-[#2D4F52] hover:file:bg-[#dcdada]"
          />
        </div>

        <button
          onClick={handleUpload}
          disabled={!file || loading || status === "success"}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#2D4F52] text-white rounded-sm disabled:opacity-50 transition-opacity hover:opacity-90"
        >
          {loading ? (
            <><Loader2 className="animate-spin size-4" /> Processando...</>
          ) : status === "success" ? (
            <><CheckCircle2 className="size-4" /> Transformada!</>
          ) : "Transformar Foto"}
        </button>
      </div>

      {transformedImage && (
        <div className="border border-[#E6E4DD] p-8 rounded-sm bg-white">
          <h2 className="text-xl font-medium mb-4">Resultado</h2>
          <div
            className="relative aspect-square bg-[#F9F7F2] rounded-sm overflow-hidden border border-[#E6E4DD] cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          >
            <img src={transformedImage} alt="Foto transformada" className="object-cover w-full h-full" />
          </div>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && transformedImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setIsModalOpen(false)}>
          <div className="relative max-w-4xl w-full bg-white p-4 rounded-sm" onClick={e => e.stopPropagation()}>
            <button onClick={() => setIsModalOpen(false)} className="absolute top-2 right-2 p-2 bg-white/50 rounded-full hover:bg-white"><X className="size-6"/></button>
            <img src={transformedImage} alt="Foto transformada" className="max-h-[80vh] w-full object-contain" />
            <a href={transformedImage} download className="mt-4 block w-full px-6 py-3 bg-[#2D4F52] text-white text-center rounded-sm hover:opacity-90">
              Baixar Foto
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
