"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Home, Images, MessageCircle, Phone, Wrench } from "lucide-react";
import { company, nav, waUrl } from "@/data/company";
import { services } from "@/data/services";

export default function Footer() {
  const path = usePathname();
  const tabs = [["/", "Beranda", Home], ["/produk", "Produk", Wrench], ["/portofolio", "Proyek", Images], ["/hubungi-kami", "Kontak", Phone]] as const;
  return (<><div className="coat" /><footer className="bg-navy text-white"><div className="wrap grid gap-8 py-12 pb-24 md:grid-cols-4">
      <div><b className="text-xl">KEN-GLOSS Paint</b><p className="mt-2 text-sm">{company.tagline}</p></div>
      <div><h3 className="mb-2">Perusahaan</h3>{nav.map(([h, l]) => <Link key={h} href={h} className="block py-2 text-sm">{l}</Link>)}</div>
      <div><h3 className="mb-2">Layanan</h3>{services.map(s => <Link key={s.slug} href={`/layanan/${s.slug}`} className="block py-2 text-sm">{s.title}</Link>)}</div>
      <div><h3 className="mb-2">Kontak</h3><a href={waUrl()} className="block py-2 text-sm">WhatsApp: {company.phone}</a><a href={`mailto:${company.email}`} className="block break-all py-2 text-sm">{company.email}</a><p className="py-2 text-sm">{company.address}</p>{company.social.map(([l, u]) => <a key={l} href={u} target="_blank" rel="noopener noreferrer" className="mr-4 inline-block py-2 text-sm underline">{l}</a>)}<br /><a href="#" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm"><ArrowUp size={16} />Kembali ke atas</a></div>
    </div><p className="border-t border-white/15 py-4 text-center text-xs" suppressHydrationWarning>© {new Date().getFullYear()} {company.legalName}</p></footer>
    {path !== "/hubungi-kami" && <a href={waUrl()} aria-label="Chat WhatsApp" className="fixed right-4 z-30 grid size-14 place-items-center rounded-full bg-[#1f9d55] text-white shadow-lg bottom-[calc(76px+env(safe-area-inset-bottom))] lg:bottom-6"><MessageCircle /></a>}
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">{tabs.map(([h, l, I]) => <Link key={h} href={h} className={`flex h-16 flex-col items-center justify-center gap-1 text-xs ${(h === "/" ? path === h : path.startsWith(h)) ? "font-semibold text-blue" : "text-steel"}`}><I size={20} />{l}</Link>)}</nav></>);
}
