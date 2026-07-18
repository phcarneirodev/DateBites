import {
  Coffee,
  Heart,
  IceCreamBowl,
  MapPin,
  Shuffle,
  UtensilsCrossed,
} from "lucide-react";

import CategoryCard from "../../components/ui/CategoryCard";

function Home() {
  return (
    <main className="min-h-screen pb-28">
      <div className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <span className="text-xl font-bold tracking-tight text-white">
              DateBites
            </span>

            <div className="mt-1 h-1 w-8 rounded-full bg-[var(--color-brand)]" />
          </div>

          <button
            type="button"
            className="
              flex h-11 w-11 items-center justify-center
              rounded-full border border-white/10
              bg-white/5 text-sm font-semibold text-white
              transition-colors hover:bg-white/10
            "
            aria-label="Abrir perfil"
          >
            P
          </button>
        </header>

        <section className="mb-10">
          <p className="mb-2 text-sm font-medium text-zinc-400">
            Boa noite, Pedro.
          </p>

          <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Onde vamos hoje?
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Escolha uma categoria ou deixe o DateBites encontrar algo para vocês.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <CategoryCard
            title="Restaurantes"
            subtitle="Encontre lugares para almoçar ou jantar."
            icon={<UtensilsCrossed size={25} />}
            variant="brand"
          />

          <CategoryCard
            title="Cafeterias"
            subtitle="Cafés, encontros e pausas especiais."
            icon={<Coffee size={25} />}
            variant="accent"
          />

          <div className="sm:col-span-2">
            <CategoryCard
              title="Escolha por nós"
              subtitle="Deixe o DateBites decidir o próximo lugar."
              icon={<Shuffle size={25} />}
              featured
            />
          </div>

          <CategoryCard
            title="Sobremesas"
            subtitle="Doces, sorvetes e experiências especiais."
            icon={<IceCreamBowl size={25} />}
          />

          <CategoryCard
            title="Favoritos"
            subtitle="Seus lugares preferidos em um só lugar."
            icon={<Heart size={25} />}
            variant="favorite"
          />

          <div className="sm:col-span-2">
            <CategoryCard
              title="Wishlist"
              subtitle="Lugares que vocês ainda querem conhecer."
              icon={<MapPin size={25} />}
              variant="wishlist"
            />
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;