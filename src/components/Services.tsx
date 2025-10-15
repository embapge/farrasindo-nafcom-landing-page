import { Wrench, Compass, ClipboardCheck, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Services() {
  const services = [
    {
      icon: Wrench,
      title: "Renovasi & Konstruksi",
      description:
        "Layanan renovasi dan pembangunan dengan standar kualitas tinggi, menggunakan material terbaik dan tenaga ahli berpengalaman.",
      image:
        "https://images.unsplash.com/photo-1698889670677-caac664cfce0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5vdmF0aW9uJTIwaW50ZXJpb3IlMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzYwNTA4Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        "Renovasi Rumah & Gedung",
        "Pembangunan Baru",
        "Perbaikan Struktur",
      ],
      color: "var(--nafcon-red)",
    },
    {
      icon: Compass,
      title: "Design & Build",
      description:
        "Solusi terintegrasi dari desain hingga eksekusi, memastikan visi Anda terwujud dengan sempurna sesuai anggaran dan timeline.",
      image:
        "https://images.unsplash.com/photo-1721244654394-36a7bc2da288?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwZGVzaWduJTIwYmx1ZXByaW50fGVufDF8fHx8MTc2MDQyMzIyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        "Konsep & Desain Arsitektur",
        "Perencanaan Detail",
        "Eksekusi Pembangunan",
      ],
      color: "var(--nafcon-maroon)",
    },
    {
      icon: ClipboardCheck,
      title: "Management Konstruksi",
      description:
        "Pengelolaan proyek konstruksi profesional dengan sistem monitoring ketat untuk memastikan efisiensi waktu dan biaya.",
      image:
        "https://images.unsplash.com/photo-1759922378275-32d7ca8bbcca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBtYW5hZ2VtZW50JTIwdGVhbXxlbnwxfHx8fDE3NjA1MDgyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: ["Koordinasi Proyek", "Quality Control", "Budget Management"],
      color: "var(--nafcon-pink)",
    },
  ];

  return (
    <section id="services" className="py-32 bg-white relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span
              className="uppercase tracking-widest text-sm"
              style={{ color: "var(--nafcon-red)" }}
            >
              Layanan Kami
            </span>
            <h2
              className="font-display text-5xl md:text-7xl mt-4 leading-tight"
              style={{ color: "var(--nafcon-gray-dark)" }}
            >
              Solusi Konstruksi{" "}
              <span style={{ color: "var(--nafcon-red)" }}>Terlengkap</span>
            </h2>
          </div>
          <p className="text-gray-600 text-lg max-w-md">
            Kami menyediakan berbagai layanan konstruksi profesional yang
            disesuaikan dengan kebutuhan proyek Anda
          </p>
        </div>

        {/* Bento Grid Layout - Asymmetric Modern Layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* First Service - Large */}
          {(() => {
            const firstService = services[0];
            const FirstIcon = firstService.icon;
            return (
              <div className="md:row-span-2 group">
                <div className="relative h-full rounded-3xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all">
                  <div className="relative h-150 md:h-full overflow-hidden">
                    <ImageWithFallback
                      src={firstService.image}
                      alt={firstService.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div
                      className="absolute inset-0 opacity-90"
                      style={{
                        background: `linear-gradient(180deg, transparent 0%, ${firstService.color} 100%)`,
                      }}
                    ></div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <div
                      className="inline-flex p-4 rounded-2xl mb-4"
                      style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
                    >
                      <FirstIcon className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-4xl mb-4">
                      {firstService.title}
                    </h3>
                    <p className="text-white/90 mb-6 text-lg">
                      {firstService.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {firstService.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                          <span className="text-white/90">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button className="flex items-center gap-2 text-white hover:gap-4 transition-all">
                      Pelajari Lebih Lanjut
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Second & Third Services - Stacked */}
          {services.slice(1).map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="group">
                <div className="relative h-full rounded-3xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all">
                  <div className="grid md:grid-cols-5 h-full">
                    {/* Image Side */}
                    <div className="md:col-span-2 relative h-64 md:h-full overflow-hidden">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full max-h-[320px] object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div
                        className="absolute inset-0 opacity-60"
                        style={{ backgroundColor: service.color }}
                      ></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className="p-4 rounded-2xl"
                          style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
                        >
                          <Icon className="w-10 h-10 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Content Side */}
                    <div className="md:col-span-3 p-8 flex flex-col justify-between">
                      <div>
                        <h3
                          className="font-display text-2xl mb-3"
                          style={{ color: service.color }}
                        >
                          {service.title}
                        </h3>
                        <p className="text-gray-600 mb-4">
                          {service.description}
                        </p>
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-sm text-gray-700"
                            >
                              <div
                                className="w-1.5 h-1.5 rounded-full mt-1.5"
                                style={{ backgroundColor: service.color }}
                              ></div>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button
                        className="flex items-center gap-2 mt-4 hover:gap-4 transition-all"
                        style={{ color: service.color }}
                      >
                        Pelajari Lebih Lanjut
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
