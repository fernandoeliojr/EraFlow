"use client";

import { useState } from "react";
import { ArrowLeft, Info, CheckCircle, Loader2 } from "lucide-react";

export default function About() {
  const [isLoading, setIsLoading] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  return (
    <main className="min-h-screen p-8 bg-[#F9F7F2]">
      <div className="max-w-5xl mx-auto">

        {/* Breadcrumbs */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-[#6B7280]">
          <a href="/" className="hover:text-[#2D4F52] transition-colors">
            Dashboard
          </a>
          <span className="mx-2">/</span>
          <span>Sobre</span>
        </nav>

        <header className="mb-12">
          <h1 className="text-4xl font-medium mb-4">Sobre o EraFlow</h1>
          <p className="text-[#6B7280] text-lg">
            Transformando suas fotos em eras inesquecíveis com o poder da Inteligência Artificial.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-8">
          {/* O que é o EraFlow */}
          <div>
            <h2 className="text-2xl font-medium mb-4">O que é o EraFlow?</h2>
            <p className="text-[#4A5568] leading-relax">
              O EraFlow é um aplicativo web moderno que utiliza modelos avançados de
              IA (Stable Diffusion XL via Replicate) para transformar fotos comuns em
              retratos de diferentes épocas e estilos artísticos. Desde retratos
              vitorianos até estilos cyberpunk, você pode reviver qualquer época
              diretamente das suas fotos.
            </p>
          </div>

          {/* Como funciona */}
          <div>
            <h2 className="text-2xl font-medium mb-4">Como funciona?</h2>
            <ol className="list-decimal list-inside space-y-2 text-[#4A5568]">
              <li>
                Selecione ou faça upload da sua foto no painel do dashboard.
              </li>
              <li>
                Escolha o estilo ou era desejado e descreva o prompt.
              </li>
              <li>
                A IA processa sua imagem de forma assíncrona via backend Next.js.
              </li>
              <li>
                Visualize o resultado em tempo real e faça o download da sua imagem
                transformada.
              </li>
            </ol>
          </div>
        </section>

        {/* Features destacadas */}
        <section className="mt-12">
          <h2 className="text-2xl font-medium mb-6">Principais Features</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white rounded-sm shadow-sm hover:shadow-md transition-shadow">
              <div className="size-6 bg-[#E6E4DD] rounded-sm flex items-center justify-center mb-3">
                <CheckCircle className="size-4 text-[#2D4F52]" />
              </div>
              <h3 className="font-medium mb-2">Tiers de Plano</h3>
              <p className="text-sm text-[#6B7280]">
                Controle de limites por plano (Gratuito/Pago).
              </p>
            </div>

            <div className="p-6 bg-white rounded-sm shadow-sm hover:shadow-md transition-shadow">
              <div className="size-6 bg-[#E6E4DD] rounded-sm flex items-center justify-center mb-3">
                <Loader2 className="size-4 animate-spin text-[#2D4F52]" />
              </div>
              <h3 className="font-medium mb-2">Processamento IA</h3>
              <p className="text-sm text-[#6B7280]">
                Integração com o modelo SDXL da Replicate.
              </p>
            </div>

            <div className="p-6 bg-white rounded-sm shadow-sm hover:shadow-md transition-shadow">
              <div className="size-6 bg-[#E6E4DD] rounded-sm flex items-center justify-center mb-3">
                <ArrowLeft className="size-4 text-[#2D4F52]" />
              </div>
              <h3 className="font-medium mb-2">Download & Compartilhar</h3>
              <p className="text-sm text-[#6B7280]">
                Salve e compartilhe suas transformações.
              </p>
            </div>
          </div>
        </section>

        {/* Informações técnicas -->
        <section className="mt-12 pt-8 border-t border-[#E6E4DD]">
          <h2 className="text-2xl font-medium mb-6">Informações Técnicas</h2>
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-medium text-[#4A5568]">Framework</p>
              <p className="text-[#717171]">Next.js 16 (App Router)</p>
            </div>
            <div>
              <p className="font-medium text-[#4A5568]">Linguagem</p>
              <p className="text-[#717171]">TypeScript</p>
            </div>
            <div>
              <p className="font-medium text-[#4A5568]">Estilização</p>
              <p className="text-[#717171]">Tailwind CSS v4</p>
            </div>
            <div>
              <p className="font-medium text-[#4A5568]">Banco de Dados</p>
              <p className="text-[#717171]">Supabase</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}