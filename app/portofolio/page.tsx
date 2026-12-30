import { Banner, Cta } from "@/components/blocks";
import Portfolio from "@/components/Portfolio";
export const metadata = { title: "Portofolio", alternates: { canonical: "/portofolio" } };
export default function Page() {
  return (<><Banner title="Portofolio" text="Dokumentasi pekerjaan di lapangan." image="tongkang-primer" crumbs={[]} /><section className="sec"><div className="wrap"><Portfolio /></div></section><Cta /></>);
}
