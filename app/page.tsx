import Image from "next/image";
import Link from "next/link";
import { CheckSquare, HardHat, MessagesSquare, Ruler, Search } from "lucide-react";
import { Cta, Process, ServiceGrid, img } from "@/components/blocks";
import ProductGrid from "@/components/ProductGrid";
import Portfolio from "@/components/Portfolio";
import Reveal from "@/components/Reveal";
import { company, waUrl } from "@/data/company";

export const metadata = { alternates: { canonical: "/" } };
const why = [["Ketelitian pengerjaan", Search], ["Fokus terhadap kualitas", CheckSquare], ["Kepedulian terhadap keselamatan kerja", HardHat], ["Komunikasi yang jelas", MessagesSquare], ["Pendekatan sesuai kebutuhan proyek", Ruler]] as const;

export default function Home() {
  return (<>
    <section className="relative flex min-h-[82svh] items-end bg-navy text-white md:min-h-[90vh] md:items-center">
      <Image src={company.heroMobile} alt="Tongkang di galangan" fill priority sizes="100vw" className="object-cover object-[50%_50%] md:hidden" />
      <Image src={company.heroDesktop} alt="Tongkang berlapis primer di galangan" fill priority sizes="100vw" className="hidden object-cover md:block" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/10 md:bg-gradient-to-r md:from-navy/95" />
      <div className="wrap relative w-full pb-10 pt-28">
        <p className="text-sm font-semibold">KEN GLOSS, {company.tagline}</p>
        <h1 className="mt-3 max-w-2xl text-[1.9rem] leading-tight md:text-6xl">Cat Marine, Industri, dan Dekoratif Sejak 1998</h1>
        <p className="mt-4 max-w-lg">Protective &amp; marine paint, decorative paint, dan floor coating, didukung layanan blasting dan painting.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row"><a href={waUrl()} className="btn primary">Konsultasi via WhatsApp</a><Link href="/produk" className="btn ghost">Lihat Produk</Link></div>
      </div></section><div className="coat" />
    <section className="sec"><div className="wrap"><h2 className="mb-8">Produk KEN-GLOSS Paint</h2><ProductGrid /></div></section>
    <section className="sec"><div className="wrap grid items-center gap-8 md:grid-cols-2"><div className="relative aspect-[4/3]"><Image src={img("coating-dek")} alt="Pengecatan dinding dek tongkang" fill sizes="(min-width:768px) 50vw,100vw" className="object-cover" /></div>
      <Reveal><h2>Mitra Profesional untuk Perawatan dan Perlindungan Permukaan</h2><p className="mt-4 text-steel">KEN-GLOSS menyediakan layanan blasting, painting, dan coating untuk mendukung kebutuhan perawatan permukaan kapal serta struktur industri dengan mengutamakan kualitas, ketelitian, dan profesionalisme.</p><Link href="/tentang-kami" className="btn ghost mt-6 text-navy">Tentang KEN-GLOSS</Link></Reveal></div></section>
    <section className="sec bg-light"><div className="wrap"><h2>Layanan Kami</h2><p className="mb-8 mt-2 text-steel">Solusi Blasting, Painting, dan Coating untuk Kebutuhan Industri</p><ServiceGrid /></div></section>
    <section className="sec"><div className="wrap grid gap-8 md:grid-cols-2"><h2>Mengutamakan Kualitas dalam Setiap Pekerjaan</h2><ul>{why.map(([t, I]) => <li key={t} className="flex items-center gap-4 border-b py-4"><I className="shrink-0 text-blue" strokeWidth={1.5} />{t}</li>)}</ul></div></section>
    <section className="relative flex min-h-[520px] items-end bg-navy text-white"><Image src={img("tongkang-haluan")} alt="" fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/20" />
      <div className="wrap relative w-full py-12"><h2 className="max-w-2xl">Perawatan Permukaan untuk Kebutuhan Industri Maritim</h2><p className="mt-4 max-w-xl">Air laut, garam, dan cuaca mempercepat korosi baja. Persiapan permukaan yang tepat membantu lapisan cat menempel dan melindungi lebih baik.</p></div></section>
    <Process />
    <section className="sec"><div className="wrap"><h2>Dipercaya oleh</h2><ul className="mt-6 grid grid-cols-2 gap-px bg-steel/25 md:grid-cols-4">{["Pertamina","Jasa Marga","Ebara","KAI","PLN","Krakatau Steel","PUPR","Indocement"].map(n => <li key={n} className="bg-white p-5 text-center font-semibold text-navy">{n}</li>)}</ul></div></section>
    <section className="sec bg-light"><div className="wrap"><h2>Dokumentasi Pekerjaan</h2><Portfolio /></div></section>
    <section className="relative bg-navy text-white"><Image src={img("tongkang-sebelum")} alt="" fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-navy/85" /><div className="wrap sec relative"><h2 className="max-w-2xl">Komitmen terhadap Kualitas dan Keselamatan Kerja</h2><p className="mt-4 max-w-xl">Perencanaan, pengawasan, dan pemeriksaan menjadi bagian dari setiap pekerjaan.</p><Link href="/komitmen-kualitas" className="btn ghost mt-6">Lihat komitmen kami</Link></div></section>
    <Cta /></>);
}
