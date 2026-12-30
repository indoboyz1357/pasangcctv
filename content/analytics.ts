// Event untuk GA4 lewat Google Tag Manager.
// Yang dikirim hanya halaman dan nama tombol. Isi form (nama, area) tidak pernah dikirim.

export type ContactEvent = "klik_whatsapp" | "klik_telepon" | "klik_peta";

export function trackEvent(name: ContactEvent, button: string) {
  const { gtag } = window as unknown as { gtag?: (...args: unknown[]) => void };
  gtag?.("event", name, { halaman: window.location.pathname, tombol: button });
}
