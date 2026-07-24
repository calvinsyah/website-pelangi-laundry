const fallbackSiteUrl = "https://pelangilaundry.dev";

export const siteConfig = {
  url: (import.meta.env.VITE_SITE_URL || fallbackSiteUrl).replace(/\/$/, ""),
  whatsappNumber: (
    import.meta.env.VITE_WHATSAPP_NUMBER || "6281234567890"
  ).replace(/\D/g, ""),
  phoneDisplay:
    import.meta.env.VITE_BUSINESS_PHONE_DISPLAY || "+62 812-3456-7890",
  activeClients: Number(import.meta.env.VITE_ACTIVE_CLIENTS || 40),
  showMockupNotice:
    import.meta.env.VITE_SHOW_MOCKUP_NOTICE === "true" || import.meta.env.DEV,
} as const;