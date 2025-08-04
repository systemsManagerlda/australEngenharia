import Image from "next/image";
import heroImage from "../../../public/hero-electrician.png";

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-b md:bg-gradient-to-r from-[var(--header-background)] to-blue-700 text-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        
        {/* Texto */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold leading-tight mb-4 sm:mb-6">
            Segurança, Inovação e Eficiência em Cada Projeto
          </h1>
          <p className="text-base sm:text-lg lg:text-2xl opacity-90 mb-6 sm:mb-8">
            Na <span className="font-semibold">Austral Engenharia e Sistemas</span>, 
            garantimos soluções modernas em instalações elétricas e segurança eletrônica, 
            projetadas para proteger o que mais importa e otimizar sua operação.
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3 sm:gap-4">
            <a
              href="#servicos"
              className="px-5 py-3 sm:px-6 sm:py-3 rounded-lg font-semibold bg-white text-[var(--header-background)] hover:bg-gray-200 transition"
            >
              Conheça Nossos Serviços
            </a>
            <a
              href="#contato"
              className="px-5 py-3 sm:px-6 sm:py-3 rounded-lg font-semibold border-2 border-white hover:bg-white hover:text-[var(--header-background)] transition"
            >
              Solicite um Orçamento
            </a>
          </div>
        </div>

        {/* Imagem */}
        <div className="flex justify-center md:justify-end">
          <Image
            src={heroImage}
            alt="Profissional em engenharia e sistemas"
            className="w-2/3 sm:w-3/4 md:w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg"
            priority
          />
        </div>
      </div>
    </section>
  );
}
