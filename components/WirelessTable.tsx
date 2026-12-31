import Link from "next/link";
import { WIRELESS_CAMERAS, wirelessPrice } from "@/content/packages";

interface WirelessTableProps {
  group?: "wifi" | "4g";
  ids?: readonly string[];
  counts?: readonly number[];
  caption: string;
}

// Tabel kamera satuan tanpa DVR. Tipe baru di WIRELESS_CAMERAS tampil sendiri menurut grupnya.
export function WirelessTable({ group, ids, counts, caption }: WirelessTableProps) {
  const cameras = WIRELESS_CAMERAS.filter((camera) => (!group || camera.group === group) && (!ids || ids.includes(camera.id)));
  const cell = "px-3 py-3 sm:px-4";
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[480px] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-surface text-white">
          <tr>
            <th scope="col" className={cell}>Kamera</th>
            {counts
              ? counts.map((count) => <th key={count} scope="col" className={cell}>{count} outlet</th>)
              : <><th scope="col" className={cell}>Harga terpasang</th><th scope="col" className={cell}>Tempat</th><th scope="col" className={cell}>Daya</th></>}
          </tr>
        </thead>
        <tbody className="text-text-secondary">
          {cameras.map((camera) => (
            <tr key={camera.id} className="border-t border-border">
              <th scope="row" className={`${cell} font-medium`}>{camera.path ? <Link href={camera.path} className="text-accent hover:underline">{camera.name}</Link> : camera.name} {camera.resolution}</th>
              {counts
                ? counts.map((count) => <td key={count} className={`${cell} whitespace-nowrap text-white`}>{wirelessPrice(camera.id, count)}</td>)
                : <><td className={`${cell} whitespace-nowrap text-white`}>{wirelessPrice(camera.id)}</td><td className={cell}>{camera.place}</td><td className={cell}>{camera.power}</td></>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
