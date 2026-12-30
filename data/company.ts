export const company = {
  name: "Ken Gloss",
  tagline: "High Performance Paints & Coatings",
  phone: "+62 811-1152-568",
  waNumber: "628111152568",
  waMessage: "Halo Ken Gloss, saya ingin mendapatkan informasi mengenai layanan blasting dan painting.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "", address: "", hours: "", social: [] as string[],
  logo: "/images/logo.png",
  heroDesktop: "/images/tongkang-primer.jpg",
  heroMobile: "/images/tongkang-lambung.jpg",
};
export const waUrl = (msg: string = company.waMessage) => `https://wa.me/${company.waNumber}?text=${encodeURIComponent(msg)}`;
export const nav = [["/","Beranda"],["/tentang-kami","Tentang Kami"],["/layanan","Layanan"],["/portofolio","Portofolio"],["/komitmen-kualitas","Komitmen Kualitas"],["/hubungi-kami","Kontak"]] as const;
