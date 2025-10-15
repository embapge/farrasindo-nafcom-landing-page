import { Award, Users, Shield, Zap } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  const values = [
    { icon: Award, label: "Kualitas Terjamin", color: "var(--nafcon-red)" },
    { icon: Users, label: "Tim Profesional", color: "var(--nafcon-maroon)" },
    { icon: Shield, label: "Terpercaya", color: "var(--nafcon-pink)" },
    { icon: Zap, label: "Efisien", color: "var(--nafcon-gold)" },
  ];

  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--nafcon-red)] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--nafcon-pink)] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Left: Content - Takes 3 columns */}
          <div className="lg:col-span-3 mb-12">
            <div className="max-w-2xl">
              <div className="mb-6">
                <span
                  className="uppercase tracking-widest text-sm"
                  style={{ color: "var(--nafcon-red)" }}
                >
                  Tentang Nafcon
                </span>
              </div>

              <h2
                className="font-display text-5xl md:text-6xl mb-8 leading-tight"
                style={{ color: "var(--nafcon-gray-dark)" }}
              >
                Mitra Terpercaya untuk Solusi{" "}
                <span style={{ color: "var(--nafcon-red)" }}>Konstruksi</span>
              </h2>

              <div className="space-y-6 mb-12">
                <p className="text-gray-600 text-lg">
                  Nafcon adalah perusahaan konstruksi profesional yang merupakan
                  bagian dari <strong>Farrasindo Group</strong>, sebuah grup
                  perusahaan terkemuka di bidang concrete dan konstruksi.
                </p>

                <p className="text-gray-600 text-lg">
                  Dengan pengalaman lebih dari 15 tahun, kami menyediakan
                  layanan renovasi & konstruksi, design & build, serta
                  management konstruksi yang didukung oleh tim ahli dan
                  teknologi terkini.
                </p>
              </div>

              {/* Values Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {values.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <div
                      key={index}
                      className="text-center p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
                    >
                      <Icon
                        className="w-8 h-8 mx-auto mb-3"
                        style={{ color: value.color }}
                      />
                      <div className="text-sm text-gray-700">{value.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Image - Takes 2 columns */}
          <div className="lg:col-span-2 relative">
            {/* Main Image with Overlap Design */}
            <div className="relative">
              {/* Background Card */}
              <div
                className="absolute -top-8 -right-8 w-full h-full rounded-3xl"
                style={{ backgroundColor: "var(--nafcon-red)" }}
              ></div>

              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1541008022357-e6195d1af8cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jcmV0ZSUyMHN0cnVjdHVyZSUyMG1vZGVybnxlbnwxfHx8fDE3NjA1MDgyOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Modern concrete structure"
                  className="w-full h-[600px] object-cover"
                />
              </div>

              {/* Floating Stats Card */}
              <div
                className="absolute -bottom-12 md:-left-12 p-8 rounded-2xl backdrop-blur-xl shadow-2xl border border-white/20"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(185, 28, 28, 0.95) 0%, rgba(112, 26, 117, 0.95) 100%)",
                }}
              >
                <div className="text-white">
                  <div className="font-display text-6xl mb-2">15+</div>
                  <div className="text-lg text-white/90">Tahun Pengalaman</div>
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <div className="text-3xl font-display">500+</div>
                    <div className="text-sm text-white/80">Proyek Selesai</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
