"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { waUrl } from "@/data/company";
import { products } from "@/data/products";
import { services } from "@/data/services";

const req = z.string().trim().min(2, "Wajib diisi");
const schema = z.object({ nama: req, perusahaan: z.string(), telepon: z.string().regex(/^[0-9+\-\s]{8,}$/, "Nomor telepon tidak valid"), email: z.union([z.literal(""), z.string().email("Email tidak valid")]), layanan: req, lokasi: req, kebutuhan: z.string().trim().min(10, "Jelaskan minimal 10 karakter") });
type Data = z.infer<typeof schema>;
const fields: [keyof Data, string][] = [["nama","Nama lengkap"],["perusahaan","Nama perusahaan"],["telepon","Nomor telepon"],["email","Email"],["layanan","Produk atau layanan"],["lokasi","Lokasi proyek"],["kebutuhan","Deskripsi kebutuhan"]];

export default function QuoteForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<Data>({ resolver: zodResolver(schema) });
  const send = (d: Data) => { location.href = waUrl("Permintaan penawaran KEN-GLOSS\n" + fields.map(([k, l]) => `${l}: ${d[k] || "-"}`).join("\n")); };
  return (<form onSubmit={handleSubmit(send)} noValidate className="grid gap-4 md:grid-cols-2">{fields.map(([k, l]) => (
    <label key={k} className={`text-sm font-medium ${k === "kebutuhan" ? "md:col-span-2" : ""}`}>{l}
      {k === "layanan" ? <select className="field" {...register(k)}><option value="">Pilih salah satu</option>{[...products, ...services].map(s => <option key={s.slug}>{s.title}</option>)}</select>
       : k === "kebutuhan" ? <textarea rows={5} className="field py-3" {...register(k)} />
       : <input type={k === "email" ? "email" : k === "telepon" ? "tel" : "text"} className="field" {...register(k)} />}
      {errors[k] && <span role="alert" className="text-red-700">{errors[k]?.message}</span>}</label>))}
    <button className="btn primary md:col-span-2">Kirim lewat WhatsApp</button></form>);
}
