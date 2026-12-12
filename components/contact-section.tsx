import { getSiteContent } from "@/lib/store-data";
import ContactClient from "@/components/contact-client";

export default async function ContactSection() {
  const { contact, general } = await getSiteContent();
  return <ContactClient contact={contact} general={general} />;
}
