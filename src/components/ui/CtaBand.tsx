import Image from "next/image";
import { LeadForm } from "@/components/forms/LeadForm";
import { Eyebrow } from "@/components/ui/Section";

export function CtaBand({
  title = "Be Prepared Before the Next Power Outage.",
  leadType = "interest",
  withBackground = true,
}: {
  title?: string;
  leadType?: string;
  withBackground?: boolean;
}) {
  return (
    <section
      id="register"
      className={withBackground ? "relative overflow-hidden bg-navy" : "relative"}
    >
      {withBackground ? (
        <>
          <Image
            src="/images/hero-standby-louisiana-home.jpg"
            alt="Residential standby generator on a concrete pad beside a brick Louisiana home with live oaks"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-navy/70" />
        </>
      ) : null}
      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Eyebrow>South Louisiana</Eyebrow>
            <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/85">
              Request a free consultation for residential standby generator installation. We will
              follow up using the contact details you provide. Submitting the form does not create a
              contract or require a deposit.
            </p>
          </div>
          <LeadForm leadType={leadType} compact />
        </div>
      </div>
    </section>
  );
}
