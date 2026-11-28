import { Coffee, Wifi, Clock, CircleDot } from 'lucide-react';

const aboutImg = '/img/billiard-table.jpeg';

const values = [
  {
    icon: CircleDot,
    title: 'Meja Billiard Premium',
    text: 'Tersedia meja billiard berkualitas tinggi untuk Anda nikmati bersama teman dan keluarga.',
  },
  {
    icon: Coffee,
    title: 'Kopi Spesial',
    text: 'Berbagai pilihan kopi dan minuman segar yang siap menemani sesi bermain Anda.',
  },
  {
    icon: Clock,
    title: 'Buka Setiap Hari',
    text: 'Kami buka setiap hari dari pagi hingga malam untuk menyambut Anda kapan saja.',
  },
  {
    icon: Wifi,
    title: 'Ruang Nyaman & WiFi Cepat',
    text: 'Suasana santai dengan koneksi WiFi cepat sangat cocok untuk bersantai atau nongkrong bareng.',
  },
];

function ValueGrid() {
  return (
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
      {values.map((v) => (
        <div key={v.title} className="flex flex-col gap-1.5 p-3.5 rounded bg-void-900/60 border border-void-800/80">
          <div className="flex items-center gap-2">
            <v.icon className="w-4 h-4 text-gold-400" />
            <h3 className="text-parchment-100 font-semibold text-sm">{v.title}</h3>
          </div>
          <p className="text-parchment-300 text-xs leading-relaxed">{v.text}</p>
        </div>
      ))}
    </div>
  );
}

function StoryContent() {
  return (
    <div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-parchment-100 font-bold leading-tight">
        Tempat Santai, Main Billiard &amp; Ngopi
      </h2>
      <p className="mt-5 text-parchment-200 text-sm sm:text-base leading-relaxed">
        One Pool and Coffee hadir sebagai tempat nongkrong yang menyenangkan dengan memadukan
        meja billiard premium serta pilihan kopi dan minuman terbaik. Kami menyediakan
        suasana santai yang sempurna untuk bersantai bersama teman dan keluarga.
      </p>
      <ValueGrid />
    </div>
  );
}

function StoryImage() {
  return (
    <div className="relative mt-6 lg:mt-0">
      <div className="relative overflow-hidden rounded-lg border border-gold-600/20 shadow-2xl shadow-black/60">
        <img
          src={aboutImg}
          alt="Suasana meja billiard One Pool and Coffee"
          className="w-full h-[320px] sm:h-[420px] lg:h-[500px] object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void-950/80 via-transparent to-transparent" />
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-void-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
          <StoryContent />
          <StoryImage />
        </div>
      </div>
    </section>
  );
}
