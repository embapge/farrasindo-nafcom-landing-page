"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const WA_NUMBER = "628578180096";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Renovasi & Konstruksi",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Halo, PT Nafcon! Saya mendapatkan informasi ini dari website dan ingin berkonsultasi.`,
      ``,
      `*Nama:* ${formData.name}`,
      `*Email:* ${formData.email}`,
      `*Telepon:* ${formData.phone}`,
      `*Layanan:* ${formData.service}`,
      `*Pesan:* ${formData.message}`,
    ].join("\n");
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
    );
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Alamat",
      content: "Jl. Konstruksi Raya No. 123, Jakarta",
    },
    {
      icon: Phone,
      title: "Telepon",
      content: "+62 857-8180-0096",
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@nafcon.co.id",
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      content: "Sen - Jum: 08.00 - 17.00",
    },
  ];

  return (
    <section
      id="contact"
      className="py-32 relative overflow-hidden"
      style={{ backgroundColor: "var(--nafcon-gray-light)" }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[var(--nafcon-red)] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--nafcon-pink)] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span
            className="uppercase tracking-widest text-sm"
            style={{ color: "var(--nafcon-red)" }}
          >
            Hubungi Kami
          </span>
          <h2
            className="font-display text-5xl md:text-7xl mt-4 mb-6 leading-tight"
            style={{ color: "var(--nafcon-gray-dark)" }}
          >
            Mari Wujudkan{" "}
            <span style={{ color: "var(--nafcon-red)" }}>Proyek Impian</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Tim ahli kami siap membantu Anda merencanakan dan merealisasikan
            proyek konstruksi dengan hasil terbaik
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left: Contact Info - 2 columns */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Cards */}
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="p-3 rounded-xl flex-shrink-0"
                      style={{ backgroundColor: "var(--nafcon-gray-light)" }}
                    >
                      <Icon
                        className="w-6 h-6"
                        style={{ color: "var(--nafcon-red)" }}
                      />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 mb-1">
                        {info.title}
                      </div>
                      <div className="text-gray-900">{info.content}</div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Additional Info Card */}
            <div
              className="p-8 rounded-2xl relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, var(--nafcon-maroon) 0%, var(--nafcon-red) 100%)`,
              }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <h4 className="font-display text-2xl text-white mb-2">
                  Konsultasi Gratis
                </h4>
                <p className="text-white/90 text-sm">
                  Dapatkan konsultasi gratis untuk proyek konstruksi Anda
                  bersama tim ahli kami
                </p>
              </div>
            </div>
          </div>

          {/* Right: Form - 3 columns */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100">
              <h3
                className="font-display text-3xl mb-8"
                style={{ color: "var(--nafcon-maroon)" }}
              >
                Formulir Konsultasi
              </h3>

              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Name & Email Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block mb-2 text-gray-700 text-sm"
                    >
                      Nama Lengkap *
                    </label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="border-gray-300 focus:border-[var(--nafcon-red)] h-12 rounded-xl"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block mb-2 text-gray-700 text-sm"
                    >
                      Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="border-gray-300 focus:border-[var(--nafcon-red)] h-12 rounded-xl"
                    />
                  </div>
                </div>

                {/* Phone & Service Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block mb-2 text-gray-700 text-sm"
                    >
                      Nomor Telepon *
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="085781800096"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="border-gray-300 focus:border-[var(--nafcon-red)] h-12 rounded-xl"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block mb-2 text-gray-700 text-sm"
                    >
                      Layanan yang Diminati *
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full h-12 px-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--nafcon-red)]/20 focus:border-[var(--nafcon-red)] bg-white"
                    >
                      <option>Renovasi & Konstruksi</option>
                      <option>Design & Build</option>
                      <option>Management Konstruksi</option>
                      <option>Konsultasi Umum</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block mb-2 text-gray-700 text-sm"
                  >
                    Pesan *
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Ceritakan tentang proyek Anda..."
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="border-gray-300 focus:border-[var(--nafcon-red)] rounded-xl resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full h-14 rounded-xl text-white group relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, var(--nafcon-red) 0%, var(--nafcon-maroon) 100%)`,
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Kirim Pesan
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </Button>

                <p className="text-gray-500 text-sm text-center">
                  Dengan mengirim formulir ini, Anda menyetujui kebijakan
                  privasi kami
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
