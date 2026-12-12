import { getSiteContent } from "@/lib/store-data";
import HeaderClient from "@/components/header-client";

export default async function Header() {
  const { general } = await getSiteContent();
  return (
    <HeaderClient
      announcementHighlight={general.announcementHighlight}
      announcementText={general.announcementText}
      whatsappNumber={general.whatsappNumber}
    />
  );
}
