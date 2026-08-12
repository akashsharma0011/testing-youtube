import { channel } from "@/lib/data";

export default function StatusBar() {
  return (
    <div className="border-b border-line bg-ink text-paper">
      <div className="mx-auto flex max-w-wrap flex-wrap items-center gap-x-8 gap-y-2 px-6 py-2.5 font-mono text-[11px] uppercase tracking-wider">
        <span className="flex items-center gap-2">
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              channel.live ? "bg-alert" : "bg-accent"
            }`}
          />
          {channel.live ? "Live now" : "Offline"}
        </span>
        <span className="text-paper/50">|</span>
        <span>{channel.subscriberCount} subscribers</span>
        <span className="text-paper/50">|</span>
        <span>{channel.videoCount} videos</span>
        <span className="text-paper/50 hidden sm:inline">|</span>
        <span className="hidden sm:inline">{channel.uploadCadence}</span>
      </div>
    </div>
  );
}
