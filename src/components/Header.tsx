import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import Image from "next/image";
import NafconLogo from "../../public/images/nafcon-logo.png";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Beranda", href: "#home" },
    { label: "Tentang", href: "#about" },
    { label: "Layanan", href: "#services" },
    { label: "Proyek", href: "#projects" },
    { label: "Kontak", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-xl shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center group">
            <div className="relative">
              <Image
                src={NafconLogo}
                width={140}
                className="h-full"
                alt="Nafcon Logo"
              />
              <div
                className="absolute -bottom-1 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-300"
                style={{ backgroundColor: "var(--nafcon-red)" }}
              ></div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`relative py-2 transition-colors group ${
                  isScrolled
                    ? "text-gray-700 hover:text-[var(--nafcon-red)]"
                    : "text-white hover:text-[var(--nafcon-gold)]"
                }`}
              >
                {item.label}
                <div
                  className="absolute -bottom-1 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-300"
                  style={{
                    backgroundColor: isScrolled
                      ? "var(--nafcon-red)"
                      : "var(--nafcon-gold)",
                  }}
                ></div>
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              className={`rounded-full px-6 transition-all hover:scale-105 ${
                isScrolled
                  ? "bg-[var(--nafcon-red)] hover:bg-[var(--nafcon-maroon)] text-white"
                  : "bg-white text-[var(--nafcon-red)] hover:bg-gray-100"
              }`}
              asChild
            >
              <a href="#contact">Hubungi Kami</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-xl hover:bg-white/10 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X
                className="w-6 h-6"
                style={{ color: isScrolled ? "var(--nafcon-red)" : "white" }}
              />
            ) : (
              <Menu
                className="w-6 h-6"
                style={{ color: isScrolled ? "var(--nafcon-red)" : "white" }}
              />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200/20 pt-4 animate-in slide-in-from-top-4">
            <div className="flex flex-col space-y-4">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`py-2 px-4 rounded-xl transition-all hover:bg-white/10 ${
                    isScrolled
                      ? "text-gray-700 hover:text-[var(--nafcon-red)]"
                      : "text-white hover:text-[var(--nafcon-gold)]"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <Button
                className="bg-[var(--nafcon-red)] hover:bg-[var(--nafcon-maroon)] text-white w-full rounded-xl"
                asChild
              >
                <a href="#contact" onClick={() => setIsMenuOpen(false)}>
                  Hubungi Kami
                </a>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
