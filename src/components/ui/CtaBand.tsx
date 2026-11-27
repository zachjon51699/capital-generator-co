import { LeadForm } from "@/components/forms/LeadForm";
import { Eyebrow, Section } from "@/components/ui/Section";
import { isPrelaunch } from "@/config/site";

export function CtaBand({
  title = "Be Prepared Before the Next Power Outage.",
  leadType = "interest",
}: {
  title?: string;
  leadType?: string;
}) {
  return (
    <Section tone="navy" id="register">
      <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Eyebrow>South Louisiana</Eyebrow>
          <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-white/75">
            {isPrelaunch()
              ? "Register your interest so we can share launch information for planned residential standby generator installation. This is not a contract, deposit, or scheduled job."
              : "Request an estimate for residential standby generator installation. We will follow up using the contact details you provide."}
          </p>
        </div>
        <LeadForm leadType={leadType} compact />
      </div>
    </Section>
  );
}
