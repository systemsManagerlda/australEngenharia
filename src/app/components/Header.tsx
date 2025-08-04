"use client";
import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Menu, X, Facebook, Instagram, Linkedin } from "lucide-react"; // Ícones das redes sociais
import Image from "next/image";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 shadow-md"
      style={{ backgroundColor: "var(--header-background)" }}
    >
      <div className="container mx-auto flex items-center justify-between p-4">
        <Image
          src="/logo.png"
          alt="Austral Engenharia e Sistemas Logo"
          width={100} // largura em pixels
          height={50} // altura em pixels
          className="object-contain"
        />

        {/* Menu Desktop */}
        <nav className="hidden md:flex space-x-8">
          <NavLink href="#servicos">Serviços</NavLink>
          <NavLink href="#missao">Missão</NavLink>
          <NavLink href="#contato">Contato</NavLink>
        </nav>

        {/* Redes Sociais (desktop) */}
        <div className="hidden md:flex items-center space-x-4">
          <SocialLink
            href={siteConfig.socials.facebook}
            icon={<Facebook size={22} />}
          />
          <SocialLink
            href={siteConfig.socials.instagram}
            icon={<Instagram size={22} />}
          />
          <SocialLink
            href={siteConfig.socials.linkedin}
            icon={<Linkedin size={22} />}
          />
        </div>

        {/* Botão Hambúrguer (Mobile/Tablet) */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menu Mobile/Tablet */}
      {menuOpen && (
        <div className="md:hidden bg-austral-blue border-t border-blue-800">
          <nav className="flex flex-col items-center space-y-4 p-4">
            <NavLink href="#servicos" onClick={() => setMenuOpen(false)}>
              Serviços
            </NavLink>
            <NavLink href="#missao" onClick={() => setMenuOpen(false)}>
              Missão
            </NavLink>
            <NavLink href="#contato" onClick={() => setMenuOpen(false)}>
              Contato
            </NavLink>

            {/* Redes Sociais (mobile) */}
            <div className="flex space-x-4 pt-2">
              <SocialLink
                href={siteConfig.socials.facebook}
                icon={<Facebook size={22} />}
              />
              <SocialLink
                href={siteConfig.socials.instagram}
                icon={<Instagram size={22} />}
              />
              <SocialLink
                href={siteConfig.socials.linkedin}
                icon={<Linkedin size={22} />}
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="text-white hover:text-blue-200 transition"
    >
      {children}
    </Link>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-white hover:text-blue-200 transition"
    >
      {icon}
    </a>
  );
}
