import Link from "next/link";

export function AreaAround({ areas }: { areas: readonly { href: string; name: string }[] }) {
  if (!areas.length) return null;

  return (
    <section className="card mt-6" aria-labelledby="area-sekitar">
      <h2 id="area-sekitar" className="text-xl font-bold">Area sekitar</h2>
      <p className="mt-2 text-sm text-text-secondary">Pratinjau kecamatan lain dalam direktori kota ini.</p>
      <ul className="mt-3 space-y-2">
        {areas.map(({ href, name }) => (
          <li key={href}><Link href={href} className="text-accent hover:underline">{name}</Link></li>
        ))}
      </ul>
    </section>
  );
}
