import { channel } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-wrap px-6 pb-16 pt-14 sm:pb-24 sm:pt-20">
      <p className="font-mono text-xs uppercase tracking-wider text-accent">
        {channel.handle}
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
        {channel.name}
      </h1>
      <p className="mt-6 max-w-lg text-lg text-muted">{channel.tagline}</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        
          href={channel.youtubeUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-paper transition-transform hover:scale-[1.03]"
        >
          Watch on YouTube
        </a>
        
          href="#videos"
          className="rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
        >
          Latest uploads
        </a>
      </div>
    </section>
  );
}
