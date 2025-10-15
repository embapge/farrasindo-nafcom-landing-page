import { Truck, Mountain, Package, CircleDot } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function FarrasindoGroup() {
  const subsidiaries = [
    {
      icon: Truck,
      title: "Sewa Alat Berat Concrete",
      description:
        "Penyediaan alat berat concrete modern untuk mendukung kelancaran proyek konstruksi Anda.",
      image:
        "https://images.unsplash.com/photo-1690719744562-249937b9c03a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jcmV0ZSUyMG1peGVyJTIwdHJ1Y2t8ZW58MXx8fHwxNzYwNTA4NjM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "var(--nafcon-red)",
      features: ["Concrete Mixer", "Concrete Pump", "Batching Plant"],
    },
    {
      icon: Mountain,
      title: "Produksi Split",
      description:
        "Produksi split berkualitas tinggi dengan berbagai ukuran sesuai kebutuhan konstruksi.",
      image:
        "https://images.unsplash.com/photo-1649796877686-847d6bdeea6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmF2ZWwlMjBhZ2dyZWdhdGUlMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzYwNTA4NjM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "var(--nafcon-maroon)",
      features: ["Split 1-2", "Split 2-3", "Abu Batu"],
    },
    {
      icon: Package,
      title: "Batu Pasir",
      description:
        "Penyediaan batu pasir premium untuk berbagai keperluan konstruksi dan bangunan.",
      image:
        "https://images.unsplash.com/photo-1760045788252-d8d386ea1d12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW5kJTIwY29uc3RydWN0aW9uJTIwbWF0ZXJpYWx8ZW58MXx8fHwxNzYwNTA4NjM4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "var(--nafcon-pink)",
      features: ["Pasir Beton", "Pasir Pasang", "Pasir Urug"],
    },
  ];

  return (
    <section
      className="py-32 relative overflow-hidden"
      style={{ backgroundColor: "var(--nafcon-gray-dark)" }}
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[var(--nafcon-gold)] rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-20 w-96 h-96 bg-[var(--nafcon-pink)] rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-[var(--nafcon-red)] rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-[var(--nafcon-gold)] to-transparent"></div>
            <span
              className="uppercase tracking-widest text-sm"
              style={{ color: "var(--nafcon-gold)" }}
            >
              Farrasindo Group
            </span>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-[var(--nafcon-gold)] to-transparent"></div>
          </div>
          <h2 className="font-display text-5xl md:text-7xl text-white mb-6 leading-tight">
            Ekosistem{" "}
            <span style={{ color: "var(--nafcon-gold)" }}>Terintegrasi</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Nafcon adalah bagian dari Farrasindo Group, grup perusahaan concrete
            terkemuka yang menyediakan solusi lengkap dari hulu hingga hilir
          </p>
        </div>

        {/* Main Grid - Unique Asymmetric Layout */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {subsidiaries.map((subsidiary, index) => {
            const Icon = subsidiary.icon;
            return (
              <div key={index} className="group relative">
                {/* Glassmorphism Card */}
                <div
                  className="relative h-full rounded-3xl overflow-hidden backdrop-blur-xl border border-white/10 shadow-2xl hover:scale-105 transition-all duration-500"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
                  }}
                >
                  {/* Image Section */}
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={subsidiary.image}
                      alt={subsidiary.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div
                      className="absolute inset-0 opacity-60"
                      style={{
                        background: `linear-gradient(180deg, transparent 0%, ${subsidiary.color} 100%)`,
                      }}
                    ></div>

                    {/* Floating Icon */}
                    <div className="absolute top-6 right-6">
                      <div
                        className="p-4 rounded-2xl backdrop-blur-md"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.2)",
                          border: "1px solid rgba(255,255,255,0.3)",
                        }}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    {/* Number Badge */}
                    <div className="absolute bottom-6 left-6">
                      <div
                        className="w-16 h-16 rounded-full backdrop-blur-md flex items-center justify-center"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.2)",
                          border: "2px solid rgba(255,255,255,0.3)",
                        }}
                      >
                        <span className="font-display text-3xl text-white">
                          {index + 1}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-8">
                    <h3 className="font-display text-2xl text-white mb-4">
                      {subsidiary.title}
                    </h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {subsidiary.description}
                    </p>

                    {/* Features List */}
                    <div className="space-y-3">
                      {subsidiary.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <CircleDot
                            className="w-4 h-4 flex-shrink-0"
                            style={{ color: subsidiary.color }}
                          />
                          <span className="text-gray-400 text-sm">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Decorative Line */}
                    <div
                      className="mt-6 h-1 rounded-full w-1/3"
                      style={{ backgroundColor: subsidiary.color }}
                    ></div>
                  </div>
                </div>

                {/* Glow Effect on Hover */}
                <div
                  className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"
                  style={{ backgroundColor: subsidiary.color }}
                ></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section - Full Width Glassmorphism */}
        <div
          className="relative rounded-3xl overflow-hidden backdrop-blur-xl border border-white/10"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)",
          }}
        >
          <div className="p-12 md:p-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left: Content */}
              <div>
                <h3 className="font-display text-4xl md:text-5xl text-white mb-6">
                  Keunggulan Terintegrasi
                </h3>
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  Dengan dukungan dari seluruh anak perusahaan Farrasindo Group,
                  kami dapat menawarkan solusi konstruksi yang lebih efisien,
                  cost-effective, dan berkualitas tinggi dari hulu hingga hilir.
                </p>
                <button
                  className="px-8 py-4 rounded-full text-white transition-all hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, var(--nafcon-red) 0%, var(--nafcon-maroon) 100%)`,
                    boxShadow: "0 10px 40px rgba(185, 28, 28, 0.4)",
                  }}
                >
                  Pelajari Lebih Lanjut
                </button>
              </div>

              {/* Right: Stats Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { value: "100%", label: "Material Terjamin", icon: Package },
                  { value: "24/7", label: "Dukungan Operasional", icon: Truck },
                  {
                    value: "One-Stop",
                    label: "Solution Provider",
                    icon: Mountain,
                  },
                  { value: "15+", label: "Tahun Pengalaman", icon: CircleDot },
                ].map((stat, index) => {
                  const StatIcon = stat.icon;
                  return (
                    <div
                      key={index}
                      className="p-6 rounded-2xl backdrop-blur-md border border-white/10"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
                      }}
                    >
                      <StatIcon
                        className="w-8 h-8 mb-4"
                        style={{ color: "var(--nafcon-gold)" }}
                      />
                      <div className="font-display text-4xl text-white mb-2">
                        {stat.value}
                      </div>
                      <div className="text-gray-400 text-sm">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Decorative Gradient Overlay */}
          <div
            className="absolute top-0 right-0 w-96 h-96 opacity-20 blur-3xl pointer-events-none"
            style={{
              background: `radial-gradient(circle, var(--nafcon-gold) 0%, transparent 70%)`,
            }}
          ></div>
        </div>
      </div>
    </section>
  );
}
