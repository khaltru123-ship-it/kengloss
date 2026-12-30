import { notFound } from "next/navigation";
import { Banner, Cta } from "@/components/blocks";
import { waUrl } from "@/data/company";
import { pdf, products } from "@/data/products";
type P = { params: Promise<{ slug: string }> };
const find = async (p: P) => { const { slug } = await p.params; return products.find(x => x.slug === slug); };
export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
export async function generateMetadata(p: P) { const x = await find(p); return { title: x?.title, description: x?.desc, alternates: { canonical: `/produk/${x?.slug}` } }; }
export default async function Page(p: P) {
  const x = await find(p); if (!x) notFound();
  return (<><Banner title={x.title} text={x.desc} image={x.image} crumbs={[["/produk", "Produk"]]} />
    <section className="sec"><div className="wrap"><p className="mb-6 text-steel">Pilih nama produk untuk membuka lembar data (PDF).</p>
      {x.groups.map(g => <div key={g.name} className="grid gap-3 border-t py-6 md:grid-cols-[1fr_2fr]"><h2 className="!text-xl">{g.name}</h2>
        <ul className="grid gap-x-6 sm:grid-cols-2">{g.items.map(n => <li key={n}><a href={pdf(g.folder, n)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-blue underline">{n}</a></li>)}</ul></div>)}
      <a href={waUrl(`Halo KEN-GLOSS, saya ingin bertanya mengenai ${x.title}.`)} className="btn primary mt-4">Tanyakan produk ini</a></div></section><Cta /></>);
}
