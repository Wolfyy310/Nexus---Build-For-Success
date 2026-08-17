import { SectionHeading } from "@/components/SectionHeading";

const FAQ_ITEMS = [
  {
    q: "Mi a NEXUS?",
    a: "A NEXUS egy közösség, ahol online lehetőségeket, AI-eszközöket, resell-tippeket és hasznos tudásanyagokat találsz.",
  },
  {
    q: "Hol kezdjem?",
    a: "A belépés után nyisd meg a NEXUS Starter Guide csatornát, ahol minden fontos információt megtalálsz.",
  },
  {
    q: "Kell pénz a kezdéshez?",
    a: "Nem feltétlenül. A szerveren több olyan útmutató és lehetőség is található, amelyek kis kezdőtőkével vagy akár anélkül is elkezdhetők.",
  },
  {
    q: "Milyen témákkal foglalkozik a szerver?",
    a: "AI és automatizáció, resell és Vinted, online pénzkeresési lehetőségek, beszállítók, közösség és kapcsolatépítés.",
  },
  {
    q: "Van ingyenes tartalom?",
    a: "Igen, minden új tag hozzáfér a NEXUS Starter Guide-hoz és több ingyenes tudásanyaghoz.",
  },
];

export function Faq() {
  return (
    <section id="gyik" className="relative px-6 py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-surface" />
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="GYIK" title="Gyakran ismételt kérdések" />
        <div className="mt-12 space-y-4">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-gold/20 hover:bg-surface-elevated sm:p-8"
            >
              <h3 className="text-base font-semibold text-card-foreground">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
