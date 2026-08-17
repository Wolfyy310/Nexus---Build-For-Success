import { Brain, Handshake, Bot, Truck } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { FeatureCard } from "@/components/FeatureCard";

const FEATURES = [
  {
    icon: Brain,
    title: "Tudás",
    description: "Gyakorlati útmutatók, tippek és rendszerek, amelyek segítenek elindulni.",
  },
  {
    icon: Handshake,
    title: "Kapcsolatok",
    description: "Ismerj meg hozzád hasonló, ambiciózus embereket, és építs értékes kapcsolatokat.",
  },
  {
    icon: Bot,
    title: "AI",
    description: "Modern eszközök és automatizációk, amelyek megkönnyítik a fejlődést.",
  },
  {
    icon: Truck,
    title: "Beszállítók",
    description: "Valódi, tesztelt privát kontaktok.",
  },
] as const;

export function Features() {
  return (
    <section className="px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Mit találsz a NEXUS-ban?">
          Egy hely, ahol tanulhatsz, kapcsolatokat építhetsz és valódi lehetőségeket találsz.
        </SectionHeading>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
