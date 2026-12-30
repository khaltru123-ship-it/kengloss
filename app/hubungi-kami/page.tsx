import { Banner } from "@/components/blocks";
import QuoteForm from "@/components/QuoteForm";
import { company, waUrl } from "@/data/company";
export const metadata = { title: "Hubungi Kami", alternates: { canonical: "/hubungi-kami" } };
export default function Page() {
  return (<><Banner title="Hubungi Kami" text="Ceritakan kebutuhan proyek Anda." image="tongkang-haluan" crumbs={[]} />
    <section className="sec"><div className="wrap grid gap-10 md:grid-cols-3"><div><h2>{company.name}</h2><p>{company.tagline}</p><p className="my-4 text-xl font-semibold">{company.phone}</p><a href={waUrl()} className="btn primary">Chat WhatsApp</a>
      {[company.email, company.address, company.hours].filter(Boolean).map(v => <p key={v} className="mt-3">{v}</p>)}
      {company.address && <iframe title="Peta lokasi" loading="lazy" className="mt-4 h-64 w-full" src={`https://maps.google.com/maps?q=${encodeURIComponent(company.address)}&output=embed`} />}</div>
      <div className="md:col-span-2"><h2 className="mb-5">Permintaan penawaran</h2><QuoteForm /></div></div></section></>);
}
