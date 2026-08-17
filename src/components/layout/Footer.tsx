import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/50 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <Logo />
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} NEXUS. Minden jog fenntartva.
        </p>
      </div>
    </footer>
  );
}
