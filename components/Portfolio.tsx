"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categories, projects } from "@/data/projects";

export default function Portfolio() {
  const [c, setC] = useState("Semua");
  const list = projects.filter(p => c === "Semua" || p.category === c);
  return (<><div className="my-6 flex flex-wrap gap-2">{["Semua", ...categories].map(x => <button key={x} onClick={() => setC(x)} aria-pressed={c === x} className={`min-h-11 rounded-sm border px-4 text-sm ${c === x ? "border-navy bg-navy text-white" : "bg-white"}`}>{x}</button>)}</div>
    {list.length ? <div className="grid gap-5 md:grid-cols-3">{list.map(p => <Link key={p.slug} href={`/portofolio/${p.slug}`} className="border border-steel/25 bg-white">
      <div className="relative aspect-[4/3]"><Image src={`/images/${p.images[0]}.jpg`} alt={p.title} fill sizes="(min-width:768px) 33vw,100vw" className="object-cover" /></div>
      <div className="p-4"><h3>{p.title}</h3><p className="text-sm text-steel">{p.category}{p.location && `, ${p.location}`}</p></div></Link>)}</div>
    : <p className="border border-dashed border-steel p-8 text-center text-steel">Dokumentasi {c} akan diperbarui.</p>}</>);
}
