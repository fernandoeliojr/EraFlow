import RedeemCode from "./RedeemCode";

export default function Pricing() {
  return (
    <div className="border border-[#E6E4DD] p-8 rounded-sm bg-white">
      <h2 className="text-xl font-medium mb-6">Seu Plano</h2>

      <div className="mb-6 p-4 bg-[#F9F7F2] rounded-sm">
        <p className="text-sm text-gray-600">Plano Atual</p>
        <p className="text-lg font-medium text-[#2D4F52]">Gratuito (3/5 fotos)</p>
      </div>

      <h3 className="font-medium mb-4">Evolua para o EraFlow Pro</h3>
      <ul className="space-y-2 mb-6 text-sm text-[#1A1A1A]">
        <li>• Fotos ilimitadas</li>
        <li>• Eras exclusivas (Anos 20, Cyberpunk)</li>
        <li>• Processamento prioritário</li>
      </ul>

      <button className="w-full px-6 py-3 border border-[#2D4F52] text-[#2D4F52] rounded-sm hover:bg-[#2D4F52] hover:text-white transition-all">
        Assinar Pro
      </button>

      <RedeemCode />
    </div>
  );
}
