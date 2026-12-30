import { Banner, Cta, Process } from "@/components/blocks";
export const metadata = { title: "Tentang Kami", alternates: { canonical: "/tentang-kami" } };
export default function Page() {
  return (<><Banner title="Tentang Ken Gloss" text="High Performance Paints & Coatings" image="tongkang-selesai" crumbs={[]} />
    <section className="sec"><div className="wrap max-w-3xl"><h2>Mitra Profesional untuk Perawatan dan Perlindungan Permukaan</h2><p className="mt-4 text-steel">Ken Gloss menyediakan layanan blasting, painting, dan coating untuk mendukung kebutuhan perawatan permukaan kapal serta struktur industri dengan mengutamakan kualitas, ketelitian, dan profesionalisme. Lingkup layanan mencakup marine blasting, ship painting, marine coating, industrial coating, dan surface preparation.</p></div></section><Process /><Cta /></>);
}
