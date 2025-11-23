const seeds = [
  { name: "Anna", seed: "Anna" },
  { name: "Sophie", seed: "Sophie" },
  { name: "Lotte", seed: "Lotte" },
  { name: "Emma", seed: "Emma" },
  { name: "Noa", seed: "Noa" },
  { name: "Liv", seed: "Liv" },
  { name: "Fleur", seed: "Fleur" },
  { name: "Mila", seed: "Mila" },
  { name: "Isabelle", seed: "Isabelle" },
  { name: "Sarah", seed: "Sarah" },
  { name: "Elise", seed: "Elise" },
  { name: "Nina", seed: "Nina" },
];

function avatarUrl(seed: string): string {
  const params = new URLSearchParams();
  // Prefer long hair variants; keep neutral styling
  ["LongHairStraight", "LongHairCurly", "LongHairMia"].forEach((v) =>
    params.append("top[]", v)
  );
  // Blonde colorways
  ["Blonde", "BlondeGolden"].forEach((v) =>
    params.append("hairColor[]", v)
  );
  // Keep everything non-explicit and professional
  params.append("accessories[]", "Blank");
  params.append("clothe[]", "BlazerShirt");
  params.append("clothingColor[]", "Blue03");
  params.append("style", "transparent");
  return `https://avatars.dicebear.com/api/avataaars/${encodeURIComponent(
    seed
  )}.svg?${params.toString()}`;
}

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      <header className="mx-auto max-w-5xl px-6 py-12 sm:px-8">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Blonde Vrouwen
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Een stijlvolle, respectvolle galerij met avatars die blonde kapsels
          tonen. Geen expliciete inhoud ? enkel design en inspiratie.
        </p>
      </header>
      <main className="mx-auto max-w-5xl px-6 pb-16 sm:px-8">
        <section>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {seeds.map(({ name, seed }) => (
              <article
                key={seed}
                className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md dark:border-white/10 dark:bg-zinc-900"
              >
                <div className="aspect-square w-full bg-gradient-to-br from-yellow-50 to-amber-100 dark:from-zinc-800 dark:to-zinc-800/60">
                  <img
                    src={avatarUrl(seed)}
                    alt={`Avatar ? ${name}`}
                    className="h-full w-full object-contain p-6"
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-medium">{name}</h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    Blond kapsel, minimalistische illustratie via DiceBear
                    Avataaars.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
        <footer className="mt-14 text-sm text-zinc-500 dark:text-zinc-400">
          Illustraties gegenereerd met{" "}
          <a
            href="https://www.dicebear.com/"
            className="underline underline-offset-4 hover:text-zinc-700 dark:hover:text-zinc-200"
            target="_blank"
            rel="noreferrer"
          >
            DiceBear
          </a>
          . Geen echte personen.
        </footer>
      </main>
    </div>
  );
}
