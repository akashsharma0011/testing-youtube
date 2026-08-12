import { videos } from "@/lib/data";
import VideoCard from "./VideoCard";

export default function VideoGrid() {
  return (
    <section id="videos" className="mx-auto max-w-wrap px-6 py-16 sm:py-20">
      <div className="mb-8 flex items-end justify-between border-b border-line pb-4">
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          Latest uploads
        </h2>
        <span className="font-mono text-xs uppercase tracking-wider text-muted">
          {videos.length} shown
        </span>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </section>
  );
}
