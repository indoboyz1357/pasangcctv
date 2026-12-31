import Link from "next/link";
import { wirelessMinPrice } from "@/content/packages";

// Catatan di bagian "Kapan Anda tidak perlu jasa kami": kamera WiFi boleh dipasang sendiri, kami juga bisa memasangkan.
export function WirelessNote({ className = "mt-4 text-text-secondary leading-relaxed" }: { className?: string }) {
  return (
    <p className={className}>
      Ingin dipasangkan? <Link href="/paket-cctv-wifi/" className="text-accent hover:underline">Paket CCTV WiFi</Link> mulai {wirelessMinPrice("wifi")} per kamera. Untuk tempat tanpa internet, ada <Link href="/cctv-4g-tanpa-wifi/" className="text-accent hover:underline">CCTV 4G</Link>.
    </p>
  );
}
