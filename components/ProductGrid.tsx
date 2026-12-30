import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
export default function ProductGrid() {
  return (<div className="grid gap-5 md:grid-cols-3">{products.map(p => (
    <Link key={p.slug} href={`/produk/${p.slug}`} className="relative flex min-h-72 items-end overflow-hidden rounded-sm bg-blue text-white">
      {p.image && <><Image src={`/images/${p.image}.jpg`} alt={p.title} fill sizes="(min-width:768px) 33vw,100vw" className="object-cover" /><span className="absolute inset-0 bg-gradient-to-t from-navy to-navy/10" /></>}
      <span className="relative p-5"><h3 className="text-xl">{p.title}</h3><span className="mt-2 block text-sm">{p.desc}</span><span className="mt-3 block font-semibold underline decoration-orange decoration-2 underline-offset-4">Lihat produk</span></span></Link>))}</div>);
}
