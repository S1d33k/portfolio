import ContactHero from "../components/contact/ContactHero";
import ContactDetails from "../components/contact/ContactDetails";
import ContactForm from "../components/contact/ContactForm";
import ContactCTA from "../components/contact/ContactCTA";

export function meta() {
  return [
    { title: "Contact — Abubakar Sadiq" },
    {
      name: "description",
      content:
        "Contact Abubakar Sadiq for full-stack development, automation engineering, backend systems, and security-focused projects.",
    },
    {
      name: "keywords",
      content:
        "Abubakar Sadiq, contact developer, full-stack developer, automation engineer, penetration tester, software engineer",
    },
  ];
}

export default function Contact() {
  return (
    <>
      <ContactHero />
      <ContactDetails />
      <ContactForm />
      <ContactCTA />
    </>
  );
}