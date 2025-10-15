import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Building2, Home, Factory, ArrowUpRight } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "Gedung Perkantoran Modern",
      category: "Komersial",
      image:
        "https://images.unsplash.com/photo-1541008022357-e6195d1af8cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jcmV0ZSUyMHN0cnVjdHVyZSUyMG1vZGVybnxlbnwxfHx8fDE3NjA1MDgyOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      icon: Building2,
      year: "2024",
    },
    {
      title: "Renovasi Residensial Premium",
      category: "Residensial",
      image:
        "https://images.unsplash.com/photo-1698889670677-caac664cfce0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZW5vdmF0aW9uJTIwaW50ZXJpb3IlMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzYwNTA4Mjk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      icon: Home,
      year: "2024",
    },
    {
      title: "Fasilitas Industri",
      category: "Industri",
      image:
        "https://images.unsplash.com/photo-1619486219569-ecd80122d117?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBidWlsZGluZyUyMHNpdGV8ZW58MXx8fHwxNzYwNDkwNDI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      icon: Factory,
      year: "2023",
    },
  ];

  return (
    <section id="projects" className="py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span
              className="uppercase tracking-widest text-sm"
              style={{ color: "var(--nafcon-red)" }}
            >
              Portfolio Kami
            </span>
            <h2
              className="font-display text-5xl md:text-7xl mt-4 leading-tight"
              style={{ color: "var(--nafcon-gray-dark)" }}
            >
              Proyek yang Telah{" "}
              <span style={{ color: "var(--nafcon-red)" }}>Diselesaikan</span>
            </h2>
          </div>
          <p className="text-gray-600 text-lg max-w-md">
            Kepercayaan klien adalah prioritas kami. Lihat berbagai proyek
            berkualitas yang telah kami selesaikan
          </p>
        </div>

        {/* Projects Grid - Staggered Layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* First Project - Large */}
          {(() => {
            const firstProject = projects[0];
            const FirstIcon = firstProject.icon;
            return (
              <div className="md:row-span-2 group relative rounded-3xl overflow-hidden cursor-pointer bg-black">
                <div className="relative h-[380px] md:h-full md:min-h-[600px]">
                  <ImageWithFallback
                    src={firstProject.image}
                    alt={firstProject.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-60"
                  />

                  {/* Gradient Overlay */}
                  <div
                    className="absolute inset-0 opacity-80"
                    style={{
                      background: `linear-gradient(180deg, transparent 40%, var(--nafcon-red) 100%)`,
                    }}
                  ></div>

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    {/* Top Badge */}
                    <div className="flex justify-between items-start">
                      <div
                        className="px-4 py-2 rounded-full backdrop-blur-md text-white text-sm"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.2)",
                          border: "1px solid rgba(255,255,255,0.3)",
                        }}
                      >
                        <FirstIcon className="w-4 h-4 inline mr-2" />
                        {firstProject.category}
                      </div>
                      <div className="text-white text-sm opacity-70">
                        {firstProject.year}
                      </div>
                    </div>

                    {/* Bottom Content */}
                    <div>
                      <h3 className="font-display text-4xl md:text-5xl text-white mb-4 leading-tight">
                        {firstProject.title}
                      </h3>
                      <div className="flex items-center gap-3 text-white">
                        <span>Lihat Detail</span>
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Other Projects - Smaller Cards */}
          {projects.slice(1).map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="group relative rounded-3xl overflow-hidden cursor-pointer bg-black"
              >
                <div className="relative h-80">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-60"
                  />

                  {/* Gradient Overlay */}
                  <div
                    className="absolute inset-0 opacity-80"
                    style={{
                      background:
                        index === 0
                          ? `linear-gradient(180deg, transparent 40%, var(--nafcon-maroon) 100%)`
                          : `linear-gradient(180deg, transparent 40%, var(--nafcon-pink) 100%)`,
                    }}
                  ></div>

                  {/* Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    {/* Top */}
                    <div className="flex justify-between items-start">
                      <div
                        className="px-3 py-2 rounded-full backdrop-blur-md text-white text-sm"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.2)",
                          border: "1px solid rgba(255,255,255,0.3)",
                        }}
                      >
                        <Icon className="w-4 h-4 inline mr-2" />
                        {project.category}
                      </div>
                      <div className="text-white text-sm opacity-70">
                        {project.year}
                      </div>
                    </div>

                    {/* Bottom */}
                    <div>
                      <h3 className="font-display text-2xl md:text-3xl text-white mb-3">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 text-white text-sm">
                        <span>Lihat Detail</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div
          className="mt-16 rounded-3xl p-12 text-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, var(--nafcon-red) 0%, var(--nafcon-maroon) 100%)`,
          }}
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <h3 className="font-display text-3xl md:text-4xl text-white mb-4">
              Tertarik Melihat Lebih Banyak?
            </h3>
            <p className="text-white/90 mb-8 max-w-2xl mx-auto">
              Kami memiliki ratusan proyek lain yang telah diselesaikan dengan
              sukses. Hubungi kami untuk portfolio lengkap.
            </p>
            <button
              className="px-8 py-4 bg-white rounded-full hover:scale-105 transition-transform"
              style={{ color: "var(--nafcon-red)" }}
            >
              Hubungi Kami Sekarang
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
