import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { company, waUrl } from "@/data/company";

export const img = (n: string) => `/images/${n}.jpg`;

export function Banner({ title, text, image, crumbs }: { title: string; text: string; image?: string; crumbs?: [string, string][] }) {
  return (<section className="relative flex min-h-[380px] items-end bg-navy pt-20 text-white">
    {image && <Image src={img(image)} alt="" fill priority sizes="100vw" className="object-cover" />}
    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/30" />
    <div className="wrap relative w-full py-10">
      {crumbs && <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap gap-2 text-sm">{[["/", "Beranda"], ...crumbs].map(([h, l]) => <span key={h}><Link href={h} className="underline">{l}</Link> /</span>)}<span>{title}</span></nav>}
      <h1 className="max-w-3xl text-3xl md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-xl text-white/90">{text}</p>
    </div></section>);
}

export function ServiceGrid() {
  return (<div className="grid gap-5 md:grid-cols-6">{services.map((s, i) => (
    <article key={s.slug} className={`group overflow-hidden rounded-sm border border-steel/25 bg-white ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
      <div className="relative aspect-[4/3] overflow-hidden"><Image src={img(s.image)} alt={s.seo} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-300 group-hover:scale-[1.03]" /></div>
      <div className="p-5"><h3 className="text-xl">{s.title}</h3><p className="mt-2 text-steel">{s.desc}</p>
        <Link href={`/layanan/${s.slug}`} className="mt-3 inline-flex min-h-11 items-center font-semibold text-blue underline decoration-orange decoration-2 underline-offset-4">Pelajari Selengkapnya</Link></div>
    </article>))}</div>);
}

const steps = [["Konsultasi","Sampaikan jenis pekerjaan dan lokasi."],["Peninjauan kebutuhan","Kondisi permukaan dan lingkup ditinjau."],["Penyusunan penawaran","Lingkup, metode, dan biaya dijabarkan."],["Pelaksanaan pekerjaan","Persiapan permukaan hingga pelapisan."],["Pemeriksaan dan serah terima","Hasil diperiksa bersama klien."]];
export function Process() {
  return (<section className="sec"><div className="wrap"><h2>Alur koordinasi proyek</h2>
    <ol className="mt-8 grid lg:grid-cols-5">{steps.map(([t, d], i) => (
      <li key={t} className="border-l border-steel/40 pb-8 pl-5 lg:border-l-0 lg:border-t lg:pl-0 lg:pr-5 lg:pt-5">
        <span className="text-3xl font-semibold text-blue">{i + 1}</span><h3 className="mt-2">{t}</h3><p className="mt-1 text-sm text-steel">{d}</p></li>))}</ol></div></section>);
}

export function Cta() {
  return (<section className="relative bg-navy text-white"><Image src={img("tongkang-selesai")} alt="" fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-navy/80" />
    <div className="wrap sec relative"><h2 className="max-w-2xl">Diskusikan Kebutuhan Proyek Anda Bersama KEN-GLOSS</h2>
      <p className="mt-4 max-w-xl">Hubungi kami untuk informasi layanan blasting, painting, dan coating sesuai kebutuhan proyek Anda.</p>
      <p className="mt-5 text-2xl font-semibold">{company.phone}</p><a href={waUrl()} target="_blank" rel="noopener noreferrer" className="btn primary mt-4">Konsultasi via WhatsApp</a></div></section>);
}
