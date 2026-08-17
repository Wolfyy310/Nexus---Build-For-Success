import { MessageCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { DiscordButton } from "@/components/DiscordButton";

export function Header() {
  return (
    <header className="relative z-10 border-b border-border/50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Logo />
        <DiscordButton className="px-4 py-2.5 text-xs" variant="outline">
          <MessageCircle className="h-4 w-4" />
          Csatlakozz
        </DiscordButton>
      </div>
    </header>
  );
}
