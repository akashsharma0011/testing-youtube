import { channel } from "@/lib/data";

export default function Nav() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-wrap items-center justify-between px-6 py-5">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          {channel.name}
        </a>
        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-wider text-muted sm:flex">
          <a href="#videos" className="transition-colors hover:text-ink">
            Videos
          </a>
          <a href="#about" className="transition-colors hover:text-ink">
            About
          </a>
          <a href="#connect" className="transition-colors hover:text-ink">
            Connect
          </a>
        </nav>
        
          href={channel.youtubeUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-ink px-4 py-2 font-mono text-xs uppercase tracking-wider text-paper transition-transform hover:scale-[1.03]"
        >
          Subscribe
        </a>
      </div>
    </header>
  );
}
