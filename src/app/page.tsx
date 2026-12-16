export default function Page() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-medium mb-6">EraFlow</h1>
      <p className="text-lg text-[#2D4F52] mb-10">Transforme suas fotos em eras inesquecíveis.</p>
      <a href="/dashboard" className="px-8 py-4 bg-[#2D4F52] text-white rounded-sm hover:opacity-90 transition-opacity">
        Começar agora
      </a>
    </main>
  );
}
