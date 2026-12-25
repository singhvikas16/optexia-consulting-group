import { Reveal } from "@/components/Reveal";
import { approach } from "@/lib/content";

export function Approach() {
  return (
    <section className="bg-paper-muted">
      <div className="shell py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky title column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">
              How we work
            </p>
            <h2 className="section-title mt-5">
              A partner on the ground, not a report on the shelf
            </h2>
            <p className="mt-5 max-w-sm text-pretty text-ink-muted">
              Four phases, run alongside your teams — so the solution we design is
              the one that actually ships and sticks.
            </p>
          </div>

          {/* Flow of phases */}
          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="space-y-4">
              {approach.map((a, i) => (
                <li key={a.step}>
                  <Reveal delay={i * 60}>
                    <div className="flex gap-5">
                      {/* Signature: operations flow rail with nodes */}
                      <div className="flex flex-col items-center" aria-hidden="true">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-teal-500/40 bg-paper font-display text-sm font-medium tabular-nums text-teal-600">
                          {a.step}
                        </span>
                        {i < approach.length - 1 && (
                          <span className="mt-2 w-px grow rounded bg-gradient-to-b from-teal-500/70 to-brand-500/40" />
                        )}
                      </div>

                      <div className="card-soft flex-1 rounded-2xl border border-line bg-paper-soft p-6 transition-[transform,border-color,box-shadow] duration-200 ease-out-expo hover:-translate-y-0.5 hover:border-teal-500/50 hover:shadow-[0_18px_40px_-20px_rgba(8,19,38,0.35)] sm:p-7">
                        <h3 className="font-display text-xl font-medium text-ink">
                          {a.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-pretty leading-relaxed text-ink-muted">
                          {a.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
