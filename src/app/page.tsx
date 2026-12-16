import PhotoUploader from "@/components/ui/PhotoUploader";
import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Navbar Minimalista */}
      <nav className="p-8 flex justify-between items-center max-w-7xl w-full mx-auto">
        <Link href="/" className="text-2xl font-semibold tracking-tight">EraFlow</Link>
        <div className="flex gap-6 text-sm font-medium text-[#2D4F52]">
          <Link href="/about">Sobre</Link>
          <Link href="/dashboard" className="bg-[#2D4F52] text-white px-4 py-2 rounded-sm hover:opacity-90">Entrar</Link>
        </div>
      </nav>

      {/* Hero Section (Foco em Ação) */}
      <section className="flex-grow flex flex-col items-center justify-center p-8 max-w-4xl mx-auto w-full">
        <h1 className="text-6xl font-medium mb-6 text-center tracking-tight">
          Sua foto, uma nova era.
        </h1>
        <p className="text-xl text-[#2D4F52] mb-12 text-center max-w-2xl">
          Transforme instantaneamente seus retratos utilizando nossa IA de estilização artística.
        </p>

        {/* Ação principal */}
        <div className="w-full">
            <PhotoUploader />
        </div>
      </section>

      {/* Footer Padrão Atlas System */}
      <footer className="p-8 text-center text-[11px] font-sans text-gray-500">
        <div className="w-7 h-[1px] bg-gray-300 mx-auto mb-2"></div>
        <p>© Direitos reservados - Atlas System</p>
      </footer>
    </main>
  );
}
