/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_WHATSAPP_NUMBER?: string;
  readonly VITE_BUSINESS_PHONE_DISPLAY?: string;
  readonly VITE_ACTIVE_CLIENTS?: string;
  readonly VITE_SHOW_MOCKUP_NOTICE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
