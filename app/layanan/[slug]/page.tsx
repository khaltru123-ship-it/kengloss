import Link from "next/link";
import { notFound } from "next/navigation";
import { Banner, Cta } from "@/components/blocks";
import { waUrl } from "@/data/company";
import { services } from "@/data/services";
type P = { params: Promise<{ slug: string }> };
const find = async (p: P) => { const { slug } = await p.params; return services.find(s => s.slug === slug); };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
export async function generateMetadata(p: P) { const s = await find(p); return { title: s?.seo, description: s?.desc, alternates: { canonical: `/layanan/${s?.slug}` } }; }
export default async function Page(p: P) {
  const s = await find(p); if (!s) notFound();
  return (<><Banner title={s.title} text={s.desc} image={s.image} crumbs={[["/layanan", "Layanan"]]} />
    <section className="sec"><div className="wrap grid gap-10 md:grid-cols-2"><div><h2>Lingkup pekerjaan</h2><ul className="mt-4">{s.scope.map(x => <li key={x} className="border-b py-3">{x}</li>)}</ul><p className="mt-3 text-sm text-steel">Lingkup akhir disesuaikan dengan hasil peninjauan proyek.</p><a href={waUrl(`Halo KEN-GLOSS, saya ingin informasi mengenai ${s.title}.`)} className="btn primary mt-6">Tanyakan {s.title}</a></div>
      <div><h3>Layanan lainnya</h3>{services.filter(x => x !== s).map(x => <Link key={x.slug} href={`/layanan/${x.slug}`} className="flex min-h-12 items-center border-b underline">{x.title}</Link>)}</div></div></section><Cta /></>);
}
