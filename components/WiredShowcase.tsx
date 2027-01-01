import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PREVIEW_SERIES } from "@/content/packages";
import { PRODUCT_IMAGES, WIRED_TEXT } from "@/content/product-cards";

// Kartu paket kabel dengan DVR di beranda, satu kartu per seri. Harga dari content/packages.ts.
export function WiredShowcase() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {PREVIEW_SERIES.map((series, i) => (
        <ScrollReveal key={series.id} delay={i * 60}>
          <ProductCard
            id={`kartu-${series.id}-whatsapp-btn`}
            badge={series.recorder === "NVR" ? "IP camera + NVR" : "Analog + DVR"}
            title={series.title}
            text={WIRED_TEXT[series.id] ?? ""}
            image={PRODUCT_IMAGES[series.id]}
            rows={series.packages.map((item) => ({ label: `${item.cameras} kamera`, value: item.priceFormatted, strong: true }))}
            note={`Garansi unit ${series.warranty}.`}
            buttonText={`Tanya paket ${series.name}`}
            message={`Halo, saya ingin tanya paket CCTV ${series.title}.`}
            detail={{ href: `/paket-cctv/${series.id}/`, text: `Rincian ${series.brand} ${series.resolution.split(" ColorVu")[0]}` }}
          />
        </ScrollReveal>
      ))}
    </div>
  );
}
