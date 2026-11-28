import { useEffect, useRef } from 'react';

interface BestSellerDrink {
  id: string;
  name: string;
  price: number;
  image: string;
  subtitle: string;
}

const bestSellerDrinks: BestSellerDrink[] = [
  { id: '1', name: 'Blue Ocean Mojito', price: 18000, image: '/img/Blue_ocean.jpeg', subtitle: 'Blue Curacao, Mint & Soda' },
  { id: '2', name: 'Summer Mojito', price: 18000, image: '/img/Summer_mojito.jpeg', subtitle: 'Watermelon Soda & Mint' },{ id: '4', name: 'Berry Pink', price: 19000, image: '/img/Berry_pink.jpeg', subtitle: 'Sweet Berries & Citrus' },
  { id: '3', name: 'Coffee Latte', price: 19000, image: '/img/Latte.jpeg', subtitle: 'Creamy Steamed Fresh Milk' },
  { id: '4', name: 'Matcha Brown Sugar', price: 20000, image: '/img/Matcha_brown_sugar.jpeg', subtitle: 'Pure Matcha & Palm Sugar' },
  { id: '5', name: 'Sunrise Mojito', price: 25000, image: '/img/Sunrise_mojito.jpeg', subtitle: 'Orange Strawberry Sparkle' },
  { id: '6', name: 'Grand Forest', price: 22000, image: '/img/Grand_forest.jpeg', subtitle: 'Melon Mint & Yakult Fresh' },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price);

function BestSellerHeader() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-8 text-center">
      <h2 className="font-display text-3xl sm:text-5xl text-parchment-100 font-bold">
        Menu Terlaris
      </h2>
      <p className="mt-3 text-parchment-200 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
        Pilihan signature mocktail dan kopi racikan favorit yang paling banyak dipesan pengunjung.
      </p>
    </div>
  );
}

function BestSellerCard({ drink }: { drink: BestSellerDrink }) {
  return (
    <article className="w-56 sm:w-64 flex-shrink-0 bg-void-900 border border-void-800/80 hover:border-gold-500/40 rounded-lg overflow-hidden shadow-md transition-all group">
      <div className="relative aspect-[4/3] overflow-hidden bg-void-950">
        <img
          src={drink.image}
          alt={drink.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          decoding="async"
          width={256}
          height={192}
        />
      </div>
      <div className="p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-base sm:text-lg text-parchment-100 font-semibold leading-snug truncate">
              {drink.name}
            </h3>
            <span className="text-gold-400 font-semibold text-sm whitespace-nowrap">
              {formatPrice(drink.price)}
            </span>
          </div>
          <p className="mt-1 text-xs text-parchment-300 leading-relaxed font-normal truncate">
            {drink.subtitle}
          </p>
        </div>
      </div>
    </article>
  );
}

function useAutoScroll(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let animId: number;

    const step = () => {
      if (el) {
        el.scrollLeft += 1;
        const half = el.scrollWidth / 2;
        if (half > 0 && el.scrollLeft >= half) el.scrollLeft -= half;
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [ref]);
}

function BestSellerTrack() {
  const scrollRef = useRef<HTMLDivElement>(null);
  useAutoScroll(scrollRef);
  const displayDrinks = [...bestSellerDrinks, ...bestSellerDrinks, ...bestSellerDrinks, ...bestSellerDrinks];

  return (
    <div className="relative w-full overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-r from-void-950 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-24 bg-gradient-to-l from-void-950 to-transparent z-10" />
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto select-none py-2 [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', scrollBehavior: 'auto' }}
      >
        {displayDrinks.map((drink, idx) => (
          <BestSellerCard key={`${drink.id}-${idx}`} drink={drink} />
        ))}
      </div>
    </div>
  );
}

export default function BestSellerBanner() {
  return (
    <section className="py-14 sm:py-20 bg-void-950 border-t border-void-800/80 overflow-hidden">
      <BestSellerHeader />
      <BestSellerTrack />
    </section>
  );
}
