import { channel } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="connect" className="mx-auto max-w-wrap px-6 py-16 sm:py-20">
      <div className="flex flex-col items-start justify-between gap-8 border-t border-line pt-10 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Don&apos;t miss the next run.
          </h2>
          <p className="mt-2 text-muted">{channel.uploadCadence}</p>
        </div>
        
          href={channel.youtubeUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-paper transition-transform hover:scale-[1.03]"
        >
          Subscribe on YouTube
        </a>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider text-muted">
        <div className="flex gap-6">
          {channel.socials.map((s) => (
            
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-ink"
            >
              {s.label}
            </a>
          ))}
        </div>
        <p>&copy; {new Date().getFullYear()} {channel.name}</p>
      </div>
    </footer>
  );
}
