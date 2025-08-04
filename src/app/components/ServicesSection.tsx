import { siteConfig } from "@/config/site";

export default function ServicesSection() {
  return (
    <section
      id="servicos"
      className="py-20 bg-[var(--background)] text-[var(--foreground)]"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Título da seção */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Nossos Serviços
          </h2>
          <p className="mt-4 text-lg sm:text-xl opacity-80">
            Soluções modernas em instalações elétricas e segurança eletrônica
            para proteger o que mais importa.
          </p>
        </div>

        {/* Lista de serviços */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-8 shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
            >
              {/* Ícone opcional (se existir no siteConfig) */}
              {/* {service.icon && (
                <div className="text-4xl text-blue-600 mb-4">{service.icon}</div>
              )} */}

              {/* Título */}
              <h3 className="text-xl font-semibold mb-3">
                {service.title}
              </h3>

              {/* Descrição */}
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                {service.description}
              </p>

              {/* Link para mais informações */}
              {service.link && (
                <a
                  href={service.link}
                  className="inline-block text-blue-600 hover:text-blue-800 font-medium transition"
                >
                  Saiba mais →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
