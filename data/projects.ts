export type Category = "Marine" | "Industrial" | "Steel Structure";
export const categories: Category[] = ["Marine","Industrial","Steel Structure"];
export const projects: {slug:string;title:string;category:Category;location:string;date:string;desc:string;images:string[]}[] = [
 {slug:"tongkang-berkat-tiona-3003",title:"Tongkang Berkat Tiona 3003",category:"Marine",location:"",date:"",desc:"Dokumentasi kondisi lambung dan dinding muatan tongkang setelah pengecatan.",images:["tongkang-lambung","tongkang-haluan"]},
 {slug:"pengecatan-tongkang-serang",title:"Pengecatan tongkang di Serang",category:"Marine",location:"Kabupaten Serang",date:"November 2026",desc:"Aplikasi cat pada lambung dan dek tongkang.",images:["tongkang-primer","painting-lambung","coating-dek","tongkang-selesai"]},
 {slug:"pelapisan-lambung-serang",title:"Pelapisan lambung di Serang",category:"Marine",location:"Kabupaten Serang",date:"September 2026",desc:"Pekerjaan pelapisan pada lambung tongkang.",images:["persiapan-lambung"]},
];
