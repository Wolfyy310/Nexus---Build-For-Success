import { DiscordButton } from "@/components/DiscordButton";

const HIGHLIGHTS = [
  { emoji: "🧠", label: "NEXUS Starter Guide" },
  { emoji: "🤝", label: "Aktív közösség" },
  { emoji: "🤖", label: "AI-eszközök és tippek" },
  { emoji: "📈", label: "Beszállítók" },
];

export function FinalCta() {
  return (
    <section className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          Miért csatlakoztak már több mint 2500-an?
        </h2>
        <div className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 text-left text-sm font-medium text-card-foreground"
            >
              <span className="text-lg">{item.emoji}</span>
              {item.label}
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-xl text-base text-muted-foreground">
          Egy közösség tele tudással, és hasonló sikeres beállítottságú emberekkel.
        </p>
        <div className="mt-10">
          <DiscordButton className="px-8 py-4 text-base">🚀 Csatlakozz a NEXUS-hoz</DiscordButton>
        </div>

        <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Built For Success.
        </p>
      </div>
    </section>
  );
}
