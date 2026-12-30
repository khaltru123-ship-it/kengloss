import { Banner, Cta } from "@/components/blocks";
import ProductGrid from "@/components/ProductGrid";
export const metadata = { title: "Produk Cat Marine, Dekoratif & Epoxy Lantai", alternates: { canonical: "/produk" } };
export default function Page() {
  return (<><Banner title="Produk KEN-GLOSS Paint" text="Protective & marine, decorative, dan floor coating." image="tongkang-selesai" crumbs={[]} /><section className="sec"><div className="wrap"><ProductGrid /></div></section><Cta /></>);
}
