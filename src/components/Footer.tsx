import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

export function Footer() {
  const quickLinks = [
    { label: "Tentang Kami", href: "#about" },
    { label: "Layanan", href: "#services" },
    { label: "Proyek", href: "#projects" },
    { label: "Kontak", href: "#contact" },
  ];

  const services = [
    "Renovasi & Konstruksi",
    "Design & Build",
    "Management Konstruksi",
    "Konsultasi Konstruksi",
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", name: "Facebook" },
    { icon: Instagram, href: "#", name: "Instagram" },
    { icon: Linkedin, href: "#", name: "LinkedIn" },
  ];

  return (
    <footer className="bg-[var(--nafcon-gray-dark)] text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--nafcon-red)] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--nafcon-pink)] rounded-full blur-3xl"></div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Top Section - CTA */}
        <div
          className="rounded-3xl p-12 mb-16 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, var(--nafcon-red) 0%, var(--nafcon-maroon) 100%)`,
          }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h3 className="font-display text-3xl md:text-4xl text-white mb-2">
                Siap Memulai Proyek Anda?
              </h3>
              <p className="text-white/90">
                Hubungi kami sekarang untuk konsultasi gratis
              </p>
            </div>
            <button
              className="px-8 py-4 bg-white rounded-full hover:scale-105 transition-transform flex items-center gap-2 whitespace-nowrap"
              style={{ color: "var(--nafcon-red)" }}
            >
              Hubungi Kami
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div>
            <h3
              className="font-display text-3xl mb-4"
              style={{ color: "var(--nafcon-pink)" }}
            >
              NAFCON
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Mitra terpercaya untuk solusi konstruksi profesional. Bagian dari
              Farrasindo Group.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all hover:scale-110 group"
                    style={{ backgroundColor: "rgba(236, 72, 153, 0.1)" }}
                    title={social.name}
                  >
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-[var(--nafcon-pink)] transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="mb-6" style={{ color: "var(--nafcon-gold)" }}>
              Navigasi
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[var(--nafcon-pink)] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-[var(--nafcon-pink)] transition-colors"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="mb-6" style={{ color: "var(--nafcon-gold)" }}>
              Layanan
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li
                  key={index}
                  className="text-gray-400 flex items-start gap-2"
                >
                  <span className="w-1 h-1 rounded-full bg-gray-600 mt-2 flex-shrink-0"></span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h4 className="mb-6" style={{ color: "var(--nafcon-gold)" }}>
              Kontak
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div
                  className="p-2 rounded-lg flex-shrink-0"
                  style={{ backgroundColor: "rgba(236, 72, 153, 0.1)" }}
                >
                  <MapPin
                    className="w-4 h-4"
                    style={{ color: "var(--nafcon-pink)" }}
                  />
                </div>
                <span className="text-gray-400 text-sm">
                  Jl. Konstruksi Raya No. 123, Jakarta
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div
                  className="p-2 rounded-lg flex-shrink-0"
                  style={{ backgroundColor: "rgba(236, 72, 153, 0.1)" }}
                >
                  <Phone
                    className="w-4 h-4"
                    style={{ color: "var(--nafcon-pink)" }}
                  />
                </div>
                <span className="text-gray-400 text-sm">+62 857-8180-0096</span>
              </li>
              <li className="flex items-center gap-3">
                <div
                  className="p-2 rounded-lg flex-shrink-0"
                  style={{ backgroundColor: "rgba(236, 72, 153, 0.1)" }}
                >
                  <Mail
                    className="w-4 h-4"
                    style={{ color: "var(--nafcon-pink)" }}
                  />
                </div>
                <span className="text-gray-400 text-sm">info@nafcon.co.id</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2025 Nafcon. All rights reserved. Part of{" "}
              <span style={{ color: "var(--nafcon-gold)" }}>
                Farrasindo Group
              </span>
              .
            </p>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-gray-500 hover:text-[var(--nafcon-pink)] transition-colors"
              >
                Kebijakan Privasi
              </a>
              <span className="text-gray-700">•</span>
              <a
                href="#"
                className="text-gray-500 hover:text-[var(--nafcon-pink)] transition-colors"
              >
                Syarat & Ketentuan
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
