import { LeadForm } from "@/components/forms/LeadForm";
import { Eyebrow, Section } from "@/components/ui/Section";

export function CtaBand({
  title = "Be Prepared Before the Next Power Outage.",
  leadType = "interest",
}: {
  title?: string;
  leadType?: string;
}) {
  return (
    <Section tone="navy" id="register" compact>
      <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>South Louisiana</Eyebrow>
          <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-white/75">
            Request a free consultation for residential standby generator installation. We will
            follow up using the contact details you provide. Submitting the form does not create a
            contract or require a deposit.
          </p>
        </div>
        <LeadForm leadType={leadType} compact />
      </div>
    </Section>
  );
}
