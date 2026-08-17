import { Bot } from "lucide-react";
import { DiscordButton } from "@/components/DiscordButton";
import heroWebp from "@/assets/nexus-hero.webp";
import heroPng from "@/assets/nexus-hero.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-16 sm:pt-24 lg:pb-28 lg:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="max-w-xl animate-fade-in-up">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/20 bg-gold/5 px-3 py-1 text-xs font-medium text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />A legjobb magyar resell közösség.
          </span>
          <h1 className="mt-6 text-6xl font-extrabold tracking-tight text-foreground sm:text-7xl lg:text-8xl">
            NEXUS
          </h1>
          <p className="mt-5 text-balance text-xl font-medium leading-relaxed text-foreground/90 sm:text-2xl">
            Egy közösség ambiciózus fiataloknak, akik fejlődni szeretnének az AI, a resell és az
            online világ segítségével.
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
            Belépés után azonnal hozzáférsz a NEXUS Starter Guide-hoz, ahol megtalálod az első
            lépéseket, hasznos tippeket és új lehetőségeket.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <DiscordButton className="w-full sm:w-auto">🚀 Csatlakozz a NEXUS-hoz</DiscordButton>
          </div>
        </div>

        <div
          className="relative mx-auto w-full max-w-lg animate-fade-in-up lg:max-w-none"
          style={{ animationDelay: "120ms" }}
        >
          <div className="relative rounded-3xl border border-gold/10 bg-card/50 p-2 backdrop-blur-sm">
            <picture>
              <source srcSet={heroWebp} type="image/webp" />
              <img
                src={heroPng}
                alt="A NEXUS Discord-szerver felülete: csatornák, üdvözlő üzenet és aktív közösségi beszélgetés"
                width={1200}
                height={896}
                className="w-full rounded-2xl object-cover"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            {/* Floating accent */}
            <div className="absolute bottom-5 left-5 hidden rounded-2xl border border-gold/10 bg-card/90 p-4 shadow-2xl backdrop-blur-sm lg:block">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gold/10 text-gold">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">AI eszközök</p>
                  <p className="text-xs text-muted-foreground">#ai-eszközök</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
