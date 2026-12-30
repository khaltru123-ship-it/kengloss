import { Banner, Cta, Process } from "@/components/blocks";
export const metadata = { title: "Tentang Kami", alternates: { canonical: "/tentang-kami" } };
export default function Page() {
  return (<><Banner title="Tentang KEN-GLOSS" text="High Performance Paints & Coatings" image="tongkang-selesai" crumbs={[]} />
    <section className="sec"><div className="wrap max-w-3xl"><h2>Mitra Profesional untuk Perawatan dan Perlindungan Permukaan</h2><p className="mt-4 text-steel">KEN-GLOSS menyediakan layanan blasting, painting, dan coating untuk mendukung kebutuhan perawatan permukaan kapal serta struktur industri dengan mengutamakan kualitas, ketelitian, dan profesionalisme. Lingkup layanan mencakup marine blasting, ship painting, marine coating, industrial coating, dan surface preparation.</p></div></section><section className="sec bg-light"><div className="wrap max-w-3xl space-y-4"><h2>Sejarah kami</h2>
    <p>Kehadiran KEN-GLOSS Paint dalam industri cat nasional ditandai dengan pendirian perusahaan oleh empat sekawan, Hendry Susanto, Iwan Partiwa, Hendrayanto, dan Puryanto, pada 13 Agustus 1998.</p>
    <p>CV Keong Emas Nusantara dikukuhkan di hadapan Notaris Linda Herawati, SH di Jakarta, dengan pengesahan bernomor 299/CV/2003/PN BKS pada 7 Maret 2003.</p>
    <p>Keong emas dikenal menghasilkan banyak keturunan. Hal itu mewakili tekad perusahaan mengembangkan turunan bisnis hingga menjangkau seluruh Nusantara, melalui konsistensi kerja dan komitmen pelayanan yang terukur.</p></div></section><Process /><Cta /></>);
}
