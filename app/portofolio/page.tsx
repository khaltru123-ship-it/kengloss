import { Banner, Cta } from "@/components/blocks";
import Portfolio from "@/components/Portfolio";
export const metadata = { title: "Portofolio", alternates: { canonical: "/portofolio" } };
export default function Page() {
  return (<><Banner title="Portofolio" text="Dokumentasi pekerjaan di lapangan." image="tongkang-primer" crumbs={[]} /><section className="sec"><div className="wrap"><Portfolio /><h2 className="mb-4 mt-12">Proyek cat marine lainnya</h2><ul className="grid gap-x-6 md:grid-cols-3">{["KRI Layang 635","KRI Slamet Riyadi","KM Sentosa 207","MV Intan 61","MT Dawi Tanker","SBP Sainty General"].map(n => <li key={n} className="border-b py-3">{n}</li>)}</ul></div></section><Cta /></>);
}
