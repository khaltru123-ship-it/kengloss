import { Banner, Cta } from "@/components/blocks";
export const metadata = { title: "Komitmen Kualitas dan K3", alternates: { canonical: "/komitmen-kualitas" } };
const items = [["Perencanaan pekerjaan","Lingkup, urutan kerja, dan kebutuhan alat dibahas sebelum mulai."],["Keselamatan kerja","Risiko pekerjaan dikenali dan alat pelindung disesuaikan."],["Pengawasan pekerjaan","Pelaksanaan dipantau agar sesuai lingkup yang disepakati."],["Pemeriksaan kualitas","Permukaan dan lapisan diperiksa pada tahap penting."],["Lingkungan kerja","Area kerja dan sisa material diperhatikan."],["Komunikasi dengan klien","Perkembangan dan kendala disampaikan dengan jelas."]];
export default function Page() {
  return (<><Banner title="Komitmen Kualitas dan K3" text="Komitmen terhadap Kualitas dan Keselamatan Kerja" image="tongkang-sebelum" crumbs={[]} />
    <section className="sec"><div className="wrap grid gap-x-10 md:grid-cols-2">{items.map(([t, d]) => <div key={t} className="border-t-2 border-orange py-6"><h3 className="text-xl">{t}</h3><p className="mt-2 text-steel">{d}</p></div>)}</div></section><Cta /></>);
}
