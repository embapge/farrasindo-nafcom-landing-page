import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      {/* Diagonal Background Split */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--nafcon-maroon)] via-[var(--nafcon-red)] to-[var(--nafcon-pink)]"></div>

        {/* Diagonal Image Overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)",
          }}
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1619486219569-ecd80122d117?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBidWlsZGluZyUyMHNpdGV8ZW58MXx8fHwxNzYwNDkwNDI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Construction site"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Geometric Shapes */}
        <div className="absolute top-20 right-10 w-32 h-32 rounded-full border-2 border-white/20 animate-pulse"></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-[var(--nafcon-gold)]/20 rotate-45"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <Sparkles
                className="w-5 h-5"
                style={{ color: "var(--nafcon-gold)" }}
              />
              <span
                className="uppercase tracking-widest"
                style={{ color: "var(--nafcon-gold)" }}
              >
                Bagian dari Farrasindo Group
              </span>
            </div>

            <h1 className="font-display text-6xl md:text-8xl text-white mb-6 leading-tight">
              Membangun
              <br />
              <span style={{ color: "var(--nafcon-gold)" }}>Masa Depan</span>
            </h1>

            <p className="text-xl text-white/90 mb-8 max-w-lg">
              Solusi konstruksi terpercaya untuk proyek renovasi, design &
              build, dan management konstruksi dengan standar kualitas terbaik.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                className="bg-white/10 backdrop-blur-sm text-white border-1 border-gray-300 hover:bg-white/10 px-8 py-6 shadow-2xl group hover:scale-105 transition-all"
                asChild
              >
                <a href="#services">
                  Lihat Layanan Kami
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>

              <Button
                variant="outline"
                className="bg-red-600 border-2 border-white text-white hover:bg-red-500 px-8 py-6"
                asChild
              >
                <a href="#contact">Konsultasi Gratis</a>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/20">
              <div>
                <div className="font-display text-4xl text-white mb-1">
                  500+
                </div>
                <div className="text-white/70 text-sm">Proyek Selesai</div>
              </div>
              <div>
                <div className="font-display text-4xl text-white mb-1">15+</div>
                <div className="text-white/70 text-sm">Tahun</div>
              </div>
              <div>
                <div className="font-display text-4xl text-white mb-1">
                  300+
                </div>
                <div className="text-white/70 text-sm">Klien Puas</div>
              </div>
            </div>
          </div>

          {/* Right: Floating Card */}
          <div className="relative hidden lg:block">
            <div
              className="relative p-8 rounded-3xl backdrop-blur-xl border border-white/20 shadow-2xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
              }}
            >
              <div className="mb-6">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1541008022357-e6195d1af8cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jcmV0ZSUyMHN0cnVjdHVyZSUyMG1vZGVybnxlbnwxfHx8fDE3NjA1MDgyOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Modern structure"
                  className="w-full h-64 object-cover rounded-2xl"
                />
              </div>
              <h3 className="font-display text-2xl text-white mb-2">
                Proyek Berkualitas
              </h3>
              <p className="text-white/80">
                Dengan dukungan penuh dari Farrasindo Group
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
