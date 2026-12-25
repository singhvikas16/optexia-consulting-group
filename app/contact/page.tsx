import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Optexia Consulting Group. Tell us what you're trying to achieve.",
};

const channels = [
  { label: "Email", value: company.email, href: `mailto:${company.email}` },
  { label: "Phone", value: company.phone, href: `tel:${company.phone.replace(/[^+\d]/g, "")}` },
  { label: "Head office", value: company.address },
  { label: "Hours", value: company.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Contact"
        title="Let's talk about what's next."
        lead="Tell us what you're trying to achieve. We'll come back within one business day to set up a conversation with the right people."
      />

      <section className="bg-paper">
        <div className="shell grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:py-24">
          {/* Details */}
          <div id="locations" className="scroll-mt-28 lg:col-span-4">
            <h2 className="font-display text-xl font-semibold text-ink">
              Reach us directly
            </h2>
            <ul className="mt-6 space-y-6">
              {channels.map((c) => (
                <li key={c.label}>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-600">
                    {c.label}
                  </p>
                  {c.href ? (
                    <a
                      href={c.href}
                      className="mt-1 block text-ink transition-colors hover:text-teal-600"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-ink">{c.value}</p>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-2xl border border-line bg-paper-muted p-6">
              <p className="font-display text-base font-semibold text-ink">
                Prefer a warm intro?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Many of our best engagements start with a referral. If a colleague
                pointed you our way, mention them in the form — it helps us route
                you faster.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
