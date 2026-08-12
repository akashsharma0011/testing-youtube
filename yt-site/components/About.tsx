import { about } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-wrap gap-8 px-6 py-16 sm:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          About the channel
        </p>
        <div className="lg:-mt-1">
          <h2 className="font-display text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            {about.heading}
          </h2>
          <p className="mt-5 max-w-xl text-muted">{about.body}</p>
        </div>
      </div>
    </section>
  );
}
