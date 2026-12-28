import Link from "next/link";
import type { ClientCard } from "@/lib/clients";
import { HEAD } from "./Parts";

function Card({ client, lead = false }: { client: ClientCard; lead?: boolean }) {
  return (
    <Link href={client.href} className="group block">
      <span className="block overflow-hidden rounded-[24px] border border-line bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={client.image} alt={client.alt} width={1280} height={720} loading="lazy" className={`aspect-video w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none ${lead ? "md:aspect-[2/1]" : ""}`} />
      </span>
      <span className={`mt-5 block font-semibold leading-tight tracking-[-0.02em] transition-colors duration-200 group-hover:text-brand ${lead ? "text-[30px] md:text-[44px]" : "text-[24px] md:text-[26px]"}`} style={HEAD}>{client.name}</span>
      <span className={`mt-1 block text-fg-2 ${lead ? "text-[17px] md:text-[20px]" : "text-[17px]"}`}>{client.what}</span>
    </Link>
  );
}

/** Clients side by side. `lead` is shown first, across the full width. */
export default function ClientWork({ lead, clients, className = "" }: { lead?: ClientCard; clients: ClientCard[]; className?: string }) {
  return (
    <ul className={`grid gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 ${className}`}>
      {lead && <li className="md:col-span-2"><Card client={lead} lead /></li>}
      {clients.map((c) => <li key={c.href}><Card client={c} /></li>)}
    </ul>
  );
}
