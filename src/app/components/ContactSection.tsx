"use client";

import { siteConfig } from "@/config/site";

export default function ContactSection() {
  return (
    <section
      id="contato"
      className="py-20"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="w-full px-6 mx-auto">
        <h2
          className="text-4xl font-extrabold text-center mb-16 tracking-wide"
          style={{ color: "var(--foreground)" }}
        >
          Entre em Contato
        </h2>

        <div
          className="p-12 rounded-2xl shadow-lg bg-[var(--background)] grid grid-cols-1 md:grid-cols-2 gap-12 max-w-[1400px] mx-auto"
          style={{ boxShadow: "0 10px 30px rgb(0 0 0 / 0.1)" }}
        >
          {/* Formulário */}
          <div>
            <div
              className="mb-10 border-b-2 pb-4"
              style={{ borderColor: "var(--header-background)" }}
            >
              <h3
                className="text-2xl font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                Informações de Contato
              </h3>
              <div className="space-y-3 text-lg mt-4">
                <p>
                  Telefone 1:{" "}
                  <a
                    href={`tel:${siteConfig.contacts.phone1}`}
                    className="font-semibold hover:underline focus:outline-none focus:ring-2 rounded"
                    style={{ color: "var(--header-background)" }}
                  >
                    {siteConfig.contacts.phone1}
                  </a>
                </p>
                <p>
                  Telefone 2:{" "}
                  <a
                    href={`tel:${siteConfig.contacts.phone2}`}
                    className="font-semibold hover:underline focus:outline-none focus:ring-2 rounded"
                    style={{ color: "var(--header-background)" }}
                  >
                    {siteConfig.contacts.phone2}
                  </a>
                </p>
              </div>
            </div>

            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    placeholder=" "
                    required
                    className="peer block w-full appearance-none border border-gray-300 rounded-xl bg-[var(--background)] px-5 py-4 text-base text-[var(--foreground)] focus:border-[var(--header-background)] focus:outline-none focus:ring-2 focus:ring-[var(--header-background)] transition"
                    style={{ borderColor: "rgba(23,23,23,0.2)" }}
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-5 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-[var(--header-background)] cursor-text"
                  >
                    Nome
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    placeholder=" "
                    required
                    className="peer block w-full appearance-none border border-gray-300 rounded-xl bg-[var(--background)] px-5 py-4 text-base text-[var(--foreground)] focus:border-[var(--header-background)] focus:outline-none focus:ring-2 focus:ring-[var(--header-background)] transition"
                    style={{ borderColor: "rgba(23,23,23,0.2)" }}
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-5 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-[var(--header-background)] cursor-text"
                  >
                    Email
                  </label>
                </div>
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  rows={6}
                  placeholder=" "
                  required
                  className="peer block w-full appearance-none border border-gray-300 rounded-xl bg-[var(--background)] px-5 py-4 text-base text-[var(--foreground)] resize-none focus:border-[var(--header-background)] focus:outline-none focus:ring-2 focus:ring-[var(--header-background)] transition"
                  style={{ borderColor: "rgba(23,23,23,0.2)" }}
                />
                <label
                  htmlFor="message"
                  className="absolute left-5 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-[var(--header-background)] cursor-text"
                >
                  Mensagem
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-4"
                style={{
                  backgroundColor: "var(--header-background)",
                  color: "var(--background)",
                }}
              >
                Enviar Mensagem
              </button>
            </form>
          </div>

          {/* Mapa */}
          <div className="rounded-2xl overflow-hidden shadow-md h-[480px]">
            <iframe
              title="Localização Austral Engenharia e Sistemas"
              src="https://www.google.com/maps?q=Avenida+24+de+Julho,+Maputo,+Moçambique&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
