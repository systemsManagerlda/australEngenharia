import { siteConfig } from "@/config/site";
import { Target, Eye, CheckCircle } from "lucide-react"; // Ícones (npm i lucide-react)

export default function MissionSection() {
  return (
    <section
      id="missao"
      className="py-20 bg-[var(--header-background)] text-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          
          {/* Missão */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <Target size={40} className="mb-4 text-blue-300" />
            <h2 className="text-3xl font-bold mb-4">Missão</h2>
            <p className="text-lg opacity-90">{siteConfig.mission}</p>
          </div>

          {/* Visão */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <Eye size={40} className="mb-4 text-blue-300" />
            <h2 className="text-3xl font-bold mb-4">Visão</h2>
            <p className="text-lg opacity-90">{siteConfig.vision}</p>
          </div>

          {/* Valores */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <CheckCircle size={40} className="mb-4 text-blue-300" />
            <h2 className="text-3xl font-bold mb-4">Valores</h2>
            <ul className="space-y-3">
              {siteConfig.values.map((value, index) => (
                <li key={index} className="flex items-center">
                  <span className="mr-2 text-blue-300">✓</span>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
