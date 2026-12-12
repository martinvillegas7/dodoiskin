import { getSiteContent } from "@/lib/store-data";
import FAQClient from "@/components/faq-client";

export default async function FAQSection() {
  const { faq, general } = await getSiteContent();
  const items = faq.items.filter((i) => i.question && i.answer);
  return <FAQClient items={items} whatsappNumber={general.whatsappNumber} />;
}
