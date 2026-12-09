import { LeadForm } from "@/components/forms/LeadForm";
import { Eyebrow, Section } from "@/components/ui/Section";

export function CtaBand({
  title = "Get a free generator quote for your Baton Rouge-area home.",
  leadType = "interest",
}: {
  title?: string;
  leadType?: string;
}) {
  return (
    <Section tone="paper" id="register">
      <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>Greater Baton Rouge</Eyebrow>
          <h2 className="mt-3 font-display text-3xl text-navy sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-muted">
            Tell us about your home and we will follow up with a free generator quote. No contract
            and no deposit to get started.
          </p>
        </div>
        <LeadForm leadType={leadType} compact />
      </div>
    </Section>
  );
}
