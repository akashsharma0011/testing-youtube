import type { Video } from "@/lib/data";

export default function VideoCard({ video }: { video: Video }) {
  return (
    
      href={video.url}
      target="_blank"
      rel="noreferrer"
      className="group block overflow-hidden rounded-lg border border-line bg-white transition-all hover:-translate-y-1 hover:border-ink hover:shadow-[0_8px_0_0_#14171A]"
    >
      <div className="relative aspect-video overflow-hidden bg-ink">
        <div
          className="absolute inset-0 opacity-90 transition-transform duration-300 group-hover:scale-105"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #2F5DFF 0px, #2F5DFF 2px, #14171A 2px, #14171A 14px)",
          }}
        />
        <span className="absolute left-2.5 top-2.5 rounded bg-paper px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-ink">
          {video.tag}
        </span>
        <span className="absolute bottom-2.5 right-2.5 rounded bg-ink/80 px-1.5 py-0.5 font-mono text-[10px] text-paper">
          {video.duration}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-display text-base font-medium leading-snug">
          {video.title}
        </h3>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-muted">
          {video.views} views · {video.published}
        </p>
      </div>
    </a>
  );
}
