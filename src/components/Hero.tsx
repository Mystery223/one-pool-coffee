import { ArrowRight, Calendar } from 'lucide-react';

const heroBg = '/img/hero-billiard.jpeg';
const coffeeBeans =
  'https://images.pexels.com/photos/19162213/pexels-photo-19162213.jpeg?auto=compress&cs=tinysrgb&w=1600';

function HeroBackground() {
  return (
    <div className="absolute inset-0">
      <img
        src={heroBg}
        alt="Suasana billiard One Pool and Coffee"
        className="w-full h-full object-cover object-center opacity-55"
        fetchPriority="high"
        loading="eager"
        decoding="async"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-void-950/90 via-void-950/70 to-void-950/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-void-950 via-transparent to-void-950/60" />
    </div>
  );
}

function HeroCta() {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <a
        href="#reservation"
        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold-500 text-void-950 text-xs tracking-widest uppercase font-semibold hover:bg-gold-400 transition-all duration-200 shadow-lg shadow-gold-500/10"
      >
        <Calendar className="w-3.5 h-3.5" />
        Reservasi Meja
      </a>
      <a
        href="#menu"
        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-parchment-300/30 bg-void-900/60 text-parchment-100 text-xs tracking-widest uppercase font-semibold hover:bg-void-800 transition-colors group"
      >
        Lihat Menu
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
}

function HeroMetrics() {
  return (
    <div className="mt-12 pt-6 border-t border-void-800/80 flex flex-wrap items-center gap-6 sm:gap-8 text-xs tracking-wider text-parchment-300">
      <div>
        <span className="block text-parchment-100 font-semibold text-sm">08.00 – 22.00 WIB</span>
        <span className="text-[11px] text-parchment-400">Buka Setiap Hari</span>
      </div>
      <div className="hidden sm:block w-px h-8 bg-void-800" />
      <div>
        <span className="block text-parchment-100 font-semibold text-sm">20+ Pilihan Menu</span>
        <span className="text-[11px] text-parchment-400">Coffee, Drink &amp; Food</span>
      </div>
      <div className="hidden sm:block w-px h-8 bg-void-800" />
      <div>
        <span className="block text-gold-400 font-semibold text-sm">Mulai Rp18.000</span>
        <span className="text-[11px] text-parchment-400">Harga Terjangkau</span>
      </div>
    </div>
  );
}

function HeroHeading() {
  return (
    <div>
      <p className="text-gold-400 text-xs sm:text-sm tracking-widest font-semibold uppercase mb-3 sm:mb-4">
        Leuwigoong · Garut · Jawa Barat
      </p>
      <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-parchment-100 font-bold leading-[1.1] tracking-tight">
        Billiard &amp; kopi,
        <span className="block font-normal mt-1 sm:mt-2">
          dalam satu ruang yang{' '}
          <span className="italic text-gold-300 font-medium">tenang.</span>
        </span>
      </h1>
      <p className="mt-6 text-base sm:text-lg text-parchment-200 leading-relaxed font-normal">
        Meja billiard yang terawat, kopi racikan, dan mocktail segar dalam satu tempat.
        Untuk main serius, nongkrong santai, atau melepas penat setelah hari yang panjang.
      </p>
    </div>
  );
}

function HeroContent() {
  return (
    <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-16 sm:pt-32 sm:pb-20 w-full">
      <div className="max-w-2xl">
        <HeroHeading />
        <HeroCta />
        <HeroMetrics />
      </div>
    </div>
  );
}

function IntroStoryBand() {
  return (
    <section className="relative py-12 sm:py-16 bg-void-900 border-y border-void-800/80 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={coffeeBeans}
          alt="Suasana One Pool and Coffee"
          className="w-full h-full object-cover opacity-15"
        />
      </div>
      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <p className="text-parchment-200 text-sm sm:text-base leading-relaxed font-light">
          Satu tempat untuk semua momen santai terbaikmu. Dari meja billiard berkualitas tinggi
          hingga kopi spesial yang diseduh dengan penuh dedikasi semuanya hadir di{' '}
          <span className="text-gold-300 italic font-display font-medium">One Pool and Coffee</span>.
        </p>
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    <>
      <section
        id="home"
        className="relative min-h-[85dvh] sm:min-h-[90dvh] flex items-center overflow-hidden bg-void-950"
      >
        <HeroBackground />
        <HeroContent />
      </section>
      <IntroStoryBand />
    </>
  );
}
