import { siteConfig } from "../config/site";

export interface BusinessInfo {
  name: string;
  legalName: string;
  established: number;
  address: string;
  city: string;
  region: string;
  country: string;
  postalCode: string;
  mapsEmbed: string;
  mapsLink: string;
  email: string;
  phone: string;
  whatsapp: string;
  url: string;
  hours: {
    id: string;
    en: string;
  };
  priceRange: string;
  serviceArea: string[];
}

export const businessInfo: BusinessInfo = {
  name: "Pelangi Laundry",
  legalName: "CV. Pelangi Sepuluh Bersaudara",
  established: 2017,
  address: "Jl. Kertajaya II No. 8, Surabaya",
  city: "Surabaya",
  region: "Jawa Timur",
  country: "ID",
  postalCode: "60282",
  mapsEmbed: "https://www.google.com/maps?q=Jl.+Kertajaya+II+No.+8,+Surabaya&output=embed",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Jl.+Kertajaya+II+No.+8,+Surabaya",
  email: "info@pelangilaundry.id",
  phone: siteConfig.phoneDisplay,
  whatsapp: siteConfig.whatsappNumber,
  url: siteConfig.url,
  hours: {
    id: "Senin – Sabtu, 07.00 – 18.00 WIB",
    en: "Monday – Saturday, 07:00 – 18:00 WIB",
  },
  priceRange: "$$",
  serviceArea: ["Surabaya", "Sidoarjo", "Gresik"],
};
