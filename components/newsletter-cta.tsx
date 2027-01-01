import { SignupForm } from "@/components/signup-form";

export function NewsletterCta({ idPrefix }: { idPrefix: string }) {
  return (
    <section className="newsletter-cta" aria-labelledby={`${idPrefix}-signup-heading`}>
      <SignupForm
        idPrefix={idPrefix}
        heading="Get the weekly What's On in Wilmslow email"
        lead="One Friday email for families in SK9. Your address is used only for that. You can unsubscribe whenever you like."
      />
    </section>
  );
}
