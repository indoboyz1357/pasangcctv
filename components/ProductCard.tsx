import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";

interface ProductCardProps {
  id: string;
  badge: string;
  title: string;
  text: string;
  image?: { file: string; alt: string };
  rows: readonly { label: string; value: ReactNode; strong?: boolean }[];
  note: string;
  buttonText: string;
  message: string;
  detail?: { href: string; text: string };
}

// Kartu produk di beranda. Dipakai sama untuk paket kabel dan kamera satuan supaya tampilannya seragam.
export function ProductCard({ id, badge, title, text, image, rows, note, buttonText, message, detail }: ProductCardProps) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent">
      {image && (
        <Image
          src={`/images/${image.file}`}
          alt={image.alt}
          width={800}
          height={450}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="aspect-video w-full border-b border-border object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-5">
        <span className="self-start rounded-full bg-accent px-3 py-1 text-xs font-bold text-bg">{badge}</span>
        <h3 className="mt-3 text-xl font-extrabold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">{text}</p>
        <dl className="mt-4 divide-y divide-border rounded-lg border border-accent/50 text-sm">
          {rows.map(({ label, value, strong }) => (
            <div key={label} className="flex items-baseline justify-between gap-4 px-4 py-2.5">
              <dt className="text-text-secondary">{label}</dt>
              <dd className={strong ? "whitespace-nowrap text-base font-bold text-accent" : "text-right text-white"}>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-text-secondary">{note}</p>
        <div className="mt-auto pt-5">
          <WhatsAppButton id={id} message={message} className="btn-primary w-full justify-center">{buttonText}</WhatsAppButton>
          {detail && (
            <p className="mt-3 text-center text-sm">
              <Link href={detail.href} className="text-accent hover:underline">{detail.text}</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
