export const company = {
  name: "KEN-GLOSS Paint",
  legalName: "CV Keong Emas Nusantara",
  tagline: "High Performance Paints & Coatings",
  phone: "+62 811-1152-568",
  waNumber: "628111152568",
  waMessage: "Halo KEN-GLOSS, saya ingin mendapatkan informasi mengenai layanan blasting dan painting.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "marketing@ken-gloss.com",
  address: "Jl. Wibawa Mukti KM 4,1 No. 77, Kota Bekasi, Jawa Barat 17426",
  hours: "",
  social: [["Facebook","https://web.facebook.com/profile.php?id=61572351933893"],["Instagram","https://www.instagram.com/kengloss.official"],["YouTube","https://www.youtube.com/@kenglosspaint"]],
  logo: "/images/logo.png",
  heroDesktop: "/images/tongkang-primer.jpg",
  heroMobile: "/images/tongkang-lambung.jpg",
};
export const waUrl = (msg: string = company.waMessage) => `https://wa.me/${company.waNumber}?text=${encodeURIComponent(msg)}`;
export const nav = [["/","Beranda"],["/tentang-kami","Tentang Kami"],["/produk","Produk"],["/layanan","Layanan"],["/portofolio","Portofolio"],["/komitmen-kualitas","Kualitas & K3"],["/hubungi-kami","Kontak"]] as const;
