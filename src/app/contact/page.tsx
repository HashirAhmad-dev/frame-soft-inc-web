import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/contact/ContactForm";
import { AGENCY } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with us.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 pt-32">
      <SectionHeading
        eyebrow="Contact"
        title="Let's build something unreal"
        subtitle={`Tell us about your project and we'll reply within 48 hours — or email ${AGENCY.email}.`}
      />
      <ContactForm />
    </div>
  );
}
