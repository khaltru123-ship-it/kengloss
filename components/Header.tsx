"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { company, nav, waUrl } from "@/data/company";
import { services } from "@/data/services";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false), [sub, setSub] = useState(false), [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 24); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { setOpen(false); setSub(false); }, [path]);
  const active = (h: string) => (h === "/" ? path === h : path.startsWith(h));
  return (<header className={`fixed inset-x-0 top-0 z-40 text-white transition ${solid || open ? "bg-navy shadow" : "bg-navy/60"}`}>
    <div className="wrap flex h-[72px] items-center justify-between gap-3">
      <Link href="/" className="flex items-center gap-3"><span className="rounded-sm bg-white p-1"><Image src={company.logo} alt="Logo Ken Gloss" width={76} height={50} className="h-11 w-auto" priority /></span>
        <span className="leading-tight"><b className="block">KEN GLOSS</b><span className="block max-w-[180px] text-[11px] sm:max-w-none">{company.tagline}</span></span></Link>
      <nav className="hidden items-center gap-5 text-sm lg:flex">{nav.map(([h, l]) => (
        <div key={h} className="group relative"><Link href={h} className={`flex h-[72px] items-center gap-1 border-b-2 ${active(h) ? "border-orange" : "border-transparent"}`}>{l}{h === "/layanan" && <ChevronDown size={14} />}</Link>
          {h === "/layanan" && <div className="invisible absolute left-0 w-56 bg-white py-2 text-navy shadow-lg group-focus-within:visible group-hover:visible">{services.map(s => <Link key={s.slug} href={`/layanan/${s.slug}`} className="block px-4 py-3 hover:bg-light">{s.title}</Link>)}</div>}</div>))}
        <a href={waUrl()} className="btn primary !min-h-10 !px-4">Hubungi Kami</a></nav>
      <button className="grid size-11 shrink-0 place-items-center lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <nav className="max-h-[calc(100svh-72px)] overflow-y-auto border-t border-white/15 px-5 pb-24 lg:hidden">{nav.map(([h, l]) => (
      <div key={h} className="border-b border-white/10"><div className="flex"><Link href={h} onClick={() => setOpen(false)} className={`flex min-h-12 flex-1 items-center ${active(h) ? "text-orange" : ""}`}>{l}</Link>
        {h === "/layanan" && <button onClick={() => setSub(!sub)} aria-label="Daftar layanan" aria-expanded={sub} className="grid size-12 place-items-center"><ChevronDown className={sub ? "rotate-180" : ""} /></button>}</div>
        {h === "/layanan" && sub && services.map(s => <Link key={s.slug} href={`/layanan/${s.slug}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center pl-4 text-sm">{s.title}</Link>)}</div>))}</nav>}
  </header>);
}
