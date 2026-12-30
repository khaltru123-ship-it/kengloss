import { Banner, Cta, ServiceGrid } from "@/components/blocks";
export const metadata = { title: "Layanan Blasting, Painting & Coating", alternates: { canonical: "/layanan" } };
export default function Page() {
  return (<><Banner title="Layanan Kami" text="Solusi Blasting, Painting, dan Coating untuk Kebutuhan Industri" image="painting-lambung" crumbs={[]} /><section className="sec"><div className="wrap"><ServiceGrid /></div></section><Cta /></>);
}
