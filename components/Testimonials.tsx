import { TESTIMONIALS } from "@/content/testimonials";

// Bagian testimoni di beranda. Tidak tampil selama content/testimonials.ts masih kosong.
// Sengaja tanpa schema Review: Google tidak menampilkan bintang untuk ulasan yang dimuat usahanya sendiri.
export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section id="testimoni" className="section-padding bg-surface/40 border-y border-border">
      <div className="container-max">
        <div className="label-tag">Testimoni</div>
        <h2 className="section-title">Kata pelanggan kami</h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map(({ name, place, work, text, sourceUrl }) => (
            <figure key={`${name}-${place}`} className="card flex h-full flex-col">
              <blockquote className="leading-relaxed text-text-secondary">{text}</blockquote>
              <figcaption className="mt-auto pt-5 text-sm">
                <span className="block font-bold text-white">{name}</span>
                <span className="block text-text-secondary">{place}. {work}</span>
                {sourceUrl && <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-accent hover:underline">Lihat ulasan asli</a>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
