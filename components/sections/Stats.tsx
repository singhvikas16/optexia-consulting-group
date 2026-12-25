import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { stats } from "@/lib/content";

export function Stats() {
  return (
    <section className="bg-navy-900 text-white">
      <div className="shell py-16 lg:py-20">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70} className="text-center lg:text-left">
              <CountUp
                value={s.value}
                className="block font-display text-4xl font-semibold tracking-tight text-brand-400 tabular-nums sm:text-5xl"
              />
              <p className="mt-2 text-sm text-white/60">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
