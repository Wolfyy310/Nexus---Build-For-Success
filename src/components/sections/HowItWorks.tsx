import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { StepItem } from "@/components/StepItem";
import { DiscordButton } from "@/components/DiscordButton";

const STEPS = [
  {
    number: "1",
    title: "Csatlakozz",
    description: "Lépj be a NEXUS Discord-szerverére.",
  },
  {
    number: "2",
    title: "Kezdd a Starter Guide-dal",
    description: "Ismerd meg az alapokat és fedezd fel az első lehetőségeket.",
  },
  {
    number: "3",
    title: "Fedezd fel a közösséget",
    description: "Beszélgess, kérdezz és tanulj másoktól.",
  },
  {
    number: "4",
    title: "Kezdj el te is pénzt keresni",
    description:
      "A beszállítóink és metódusaink segítségével könnyen el tudod kezdeni te is ezt a folyamatot.",
    isLast: true,
  },
] as const;

const CHECKLIST = [
  "Ingyenes belépés",
  "NEXUS Starter Guide",
  "Premium közösségi élmény",
  "Valódi lehetőségek",
];

export function HowItWorks() {
  return (
    <section id="hogyan-mukodik" className="relative px-6 py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-surface" />
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading align="left" eyebrow="Lépések" title="Hogyan működik?">
              Egyszerű folyamat, bárki számára lehetséges, sikerre specializálva.
            </SectionHeading>
            <div className="mt-12">
              {STEPS.map((step) => (
                <StepItem key={step.number} {...step} />
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-full">
            <div className="rounded-3xl border border-gold/10 bg-card p-8 sm:p-10">
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                Kezdéshez elég pár kattintás.
              </h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Csatlakozz most, és pillanatokon belül hozzáférsz a teljes tartalomhoz és a
                közösséghez.
              </p>
              <ul className="mt-6 space-y-3">
                {CHECKLIST.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-card-foreground">
                    <div className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/10 text-gold">
                      <ArrowRight className="h-3 w-3" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <DiscordButton className="w-full">🚀 Csatlakozz a NEXUS-hoz</DiscordButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
