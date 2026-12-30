import Image from "next/image";
import { notFound } from "next/navigation";
import { Banner, Cta, img } from "@/components/blocks";
import { projects } from "@/data/projects";
type P = { params: Promise<{ slug: string }> };
const find = async (p: P) => { const { slug } = await p.params; return projects.find(x => x.slug === slug); };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata(p: P) { const x = await find(p); return { title: x?.title, description: x?.desc, alternates: { canonical: `/portofolio/${x?.slug}` } }; }
export default async function Page(p: P) {
  const x = await find(p); if (!x) notFound();
  return (<><Banner title={x.title} text={x.desc} image={x.images[0]} crumbs={[["/portofolio", "Portofolio"]]} />
    <section className="sec"><div className="wrap"><p className="text-steel">{[x.category, x.location, x.date].filter(Boolean).join(", ")}</p><h2 className="my-5">Galeri</h2>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto md:grid md:grid-cols-2">{x.images.map((n, i) => <div key={n} className="relative aspect-[4/3] w-[85%] shrink-0 snap-center md:w-auto"><Image src={img(n)} alt={`${x.title}, foto ${i + 1}`} fill sizes="(min-width:768px) 50vw,85vw" className="object-cover" /></div>)}</div></div></section><Cta /></>);
}
