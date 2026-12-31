import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { WIRELESS_CAMERAS, wirelessPrice } from "@/content/packages";
import { PRODUCT_IMAGES, WIRELESS_TEXT } from "@/content/product-cards";

// Kartu kamera satuan di beranda. Tipe dan harga mengikuti WIRELESS_CAMERAS di content/packages.ts.
export function WirelessShowcase() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {WIRELESS_CAMERAS.map((camera, i) => (
        <ScrollReveal key={camera.id} delay={i * 60}>
          <ProductCard
            id={`kartu-${camera.id}-whatsapp-btn`}
            badge={camera.group === "wifi" ? "CCTV WiFi" : "CCTV 4G"}
            title={`${camera.name} ${camera.resolution}`}
            text={WIRELESS_TEXT[camera.id] ?? ""}
            image={PRODUCT_IMAGES[camera.id]}
            rows={[
              { label: "1 kamera", value: wirelessPrice(camera.id), strong: true },
              { label: "Tempat", value: camera.place },
              { label: "Internet", value: camera.group === "wifi" ? "WiFi di lokasi" : "Kartu Telkomsel bawaan" },
              { label: "Daya", value: camera.power },
            ]}
            note="Garansi unit 1 tahun."
            buttonText={`Tanya ${camera.name}`}
            message={`Halo, saya ingin tanya ${camera.name} ${camera.resolution} terpasang.`}
            detail={camera.path ? { href: camera.path, text: `Rincian ${camera.name}` } : undefined}
          />
        </ScrollReveal>
      ))}
    </div>
  );
}
