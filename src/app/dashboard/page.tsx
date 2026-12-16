import PhotoUploader from "@/components/ui/PhotoUploader";
import Pricing from "@/components/ui/Pricing";

export default function Dashboard() {
  return (
    <main className="min-h-screen p-8 bg-[#F9F7F2]">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-medium mb-2">Seu Dashboard</h1>
          <p className="text-[#2D4F52]">Gerencie suas transformações e planos.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <PhotoUploader />
          <Pricing />
        </div>
      </div>
    </main>
  );
}
