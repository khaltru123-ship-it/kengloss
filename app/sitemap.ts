import type { MetadataRoute } from "next";
import { company, nav } from "@/data/company";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav.map(n => n[0]), ...services.map(s => `/layanan/${s.slug}`), ...projects.map(p => `/portofolio/${p.slug}`)].map(p => ({ url: company.url + p }));
}
