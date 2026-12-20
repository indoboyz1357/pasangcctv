import Image from "next/image";

// Gambar isi halaman beserta keterangannya.
// Hanya untuk gambar yang tercatat di references/images.md. Gambar AI wajib diberi keterangan "Ilustrasi".
interface ContentFigureProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  className?: string;
}

export function ContentFigure({ src, alt, width, height, caption, className = "" }: ContentFigureProps) {
  return (
    <figure className={`max-w-3xl ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 768px, 100vw"
        className="w-full h-auto rounded-lg border border-border"
      />
      <figcaption className="mt-2 text-sm text-text-secondary">{caption}</figcaption>
    </figure>
  );
}
