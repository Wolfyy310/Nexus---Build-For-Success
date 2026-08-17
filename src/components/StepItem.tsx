type StepItemProps = {
  number: string;
  title: string;
  description: string;
  isLast?: boolean;
};

export function StepItem({ number, title, description, isLast }: StepItemProps) {
  return (
    <div className="relative flex gap-5">
      <div className="flex flex-col items-center">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/30 bg-card text-sm font-bold text-gold">
          {number}
        </div>
        {!isLast && <div className="mt-3 h-10 w-px bg-gradient-to-b from-gold/30 to-transparent" />}
      </div>
      <div className={isLast ? "pb-0" : "pb-10"}>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
