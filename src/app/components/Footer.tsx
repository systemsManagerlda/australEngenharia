import { siteConfig } from "@/config/site";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      className="text-white py-14 shadow-inner"
      style={{ backgroundColor: "var(--header-background)" }}
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo e descrição */}
          <div>
            <div className="flex items-center mb-5 gap-4">
              <Image
                src="/logo.png"
                alt="Austral Engenharia e Sistemas Logo"
                width={200}
                height={48}
                className="object-contain"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {siteConfig.description}
            </p>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-xl font-semibold mb-5 tracking-wide">
              Contato
            </h3>
            <div className="space-y-4 text-base">
              <p className="flex items-center gap-3">
                {/* Telefone */}
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.78 19.78 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72 12.44 12.44 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L9 11a16 16 0 0 0 6 6l1.36-1.36a2 2 0 0 1 2.11-.45 12.44 12.44 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a
                  href={`tel:${siteConfig.contacts.phone1}`}
                  className="hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded"
                >
                  {siteConfig.contacts.phone1}
                </a>
              </p>

              <p className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.78 19.78 0 0 1 3 5.18 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.72 12.44 12.44 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L9 11a16 16 0 0 0 6 6l1.36-1.36a2 2 0 0 1 2.11-.45 12.44 12.44 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a
                  href={`tel:${siteConfig.contacts.phone2}`}
                  className="hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded"
                >
                  {siteConfig.contacts.phone2}
                </a>
              </p>

              <p className="flex items-center gap-3">
                {/* Email */}
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16v16H4z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a
                  href={`mailto:${siteConfig.contacts.email}`}
                  className="hover:underline focus:outline-none focus:ring-2 focus:ring-white rounded"
                >
                  {siteConfig.contacts.email}
                </a>
              </p>

              <p className="flex items-center gap-3">
                {/* Endereço */}
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 21c-4-3.33-8-7-8-11a8 8 0 1 1 16 0c0 4-4 7.67-8 11z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{siteConfig.contacts.address}</span>
              </p>
            </div>

            {/* Redes sociais */}
            <div className="mt-8 flex space-x-6">
              {siteConfig.contacts.social.facebook && (
                <a
                  href={siteConfig.contacts.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-gray-300 transition-colors"
                >
                  <svg
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-6 h-6"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M22.675 0h-21.35C.592 0 0 .592 0 1.325v21.351C0 23.406.592 24 1.325 24h11.494v-9.294H9.691v-3.622h3.128V8.413c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.464.099 2.796.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.312h3.59l-.467 3.622h-3.123V24h6.116C23.406 24 24 23.406 24 22.676V1.325C24 .592 23.406 0 22.675 0z" />
                  </svg>
                </a>
              )}
              {siteConfig.contacts.social.instagram && (
                <a
                  href={siteConfig.contacts.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-gray-300 transition-colors"
                >
                  <svg
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-6 h-6"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M7.75 2h8.5C19.55 2 22 4.46 22 7.75v8.5c0 3.29-2.45 5.75-5.75 5.75h-8.5C4.46 22 2 19.54 2 16.25v-8.5C2 4.46 4.46 2 7.75 2zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.25-3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
                  </svg>
                </a>
              )}
              {siteConfig.contacts.social.linkedin && (
                <a
                  href={siteConfig.contacts.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-gray-300 transition-colors"
                >
                  <svg
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    className="w-6 h-6"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.854 0-2.137 1.445-2.137 2.939v5.667H9.353V9h3.415v1.561h.049c.476-.9 1.637-1.852 3.372-1.852 3.602 0 4.269 2.37 4.269 5.451v6.292zM5.337 7.433a2.064 2.064 0 1 1 0-4.129 2.064 2.064 0 0 1 0 4.129zm1.777 13.019H3.56V9h3.554v11.452z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-xl font-semibold mb-5 tracking-wide">
              Links Rápidos
            </h3>
            <ul className="space-y-3 text-base">
              <li>
                <a
                  href="#servicos"
                  className="hover:underline hover:text-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded"
                >
                  Serviços
                </a>
              </li>
              <li>
                <a
                  href="#missao"
                  className="hover:underline hover:text-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded"
                >
                  Missão e Valores
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="hover:underline hover:text-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-300 text-sm select-none">
          <p>
            &copy; {new Date().getFullYear()} Austral Engenharia e Sistemas.
            Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
