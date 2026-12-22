import { Link } from "react-router-dom";
import { faqs } from "./data";
import { SectionLabel } from "./ui";

export function Faq() {
  return (
    <section id="faq" className="bg-surface py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionLabel>Questions</SectionLabel>
          <h2 className="reveal-heading text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight text-ink">
            Good to know.
          </h2>
        </div>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-lilac text-brand transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="pb-6 pr-14 text-base leading-relaxed text-ink/60">
                <p>{faq.answer}</p>
                {faq.link && (
                  <Link
                    to={faq.link.href}
                    className="mt-3 inline-block font-semibold text-brand hover:underline"
                  >
                    {faq.link.label}
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
