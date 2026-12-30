// Pindahkan PDF ke public/ sebelum domain ken-gloss.com dialihkan ke situs ini.
export const TDS = "https://ken-gloss.com/wp-content/uploads/pdf";
export const pdf = (folder: string, name: string) => `${TDS}/${folder}/${name.replace(/ /g, "-")}.pdf`;
const m = "protective-and-marine/";
const list = (s: string) => s.split(",");
export const products = [
 {slug:"protective-and-marine-paint",title:"Protective & Marine Paint",image:"tongkang-lambung",desc:"Perlindungan kapal dan baja terhadap korosi, abrasi, dan organisme laut.",groups:[
  {name:"Acrylic Coatings",folder:m+"ACRYLIC-COATINGS",items:list("KEN CLEAR ACRYLIC,KEN CRYL 104,KEN CRYL 114,KEN ROAD MARK")},
  {name:"Alkyd Coatings",folder:m+"ALKYD-COATINGS",items:list("KEN GLOSS JUNIOR,KEN KYD 100 ZP,KEN KYD 102,KEN KYD 200 SP")},
  {name:"Antifouling System",folder:m+"ANTIFOULING",items:list("KEN COAT AF 800,KEN COAT AF 801")},
  {name:"Epoxy Coatings",folder:m+"EPOXY-COATINGS",items:list("KEN GUARD 400,KEN GUARD 401,KEN GUARD 405 GL,KEN GUARD 411 HB,KEN GUARD 415,KEN GUARD 420,KEN GUARD 430 SP,KEN GUARD 475,KEN GUARD GLASFLAKE 600,KEN GUARD MASTIC 407 AL,KEN GUARD MASTIC 407,KEN GUARD PHENOCOAT 409")},
  {name:"Polyurethane System",folder:m+"POLYURETHANE-COATINGS",items:list("KEN THANE 500,KEN THANE 500 Clear")},
  {name:"Special Coating System",folder:m+"SPECIAL-COATING",items:list("KEN CRYL ULTIMATE,KEN HEAT 400-1000,KEN PRO 2000,KEN THANE 5000")},
  {name:"Zinc Rich Coatings",folder:m+"ZINC-RICH-COATINGS",items:list("KEN RICH 200")}]},
 {slug:"decorative-paint",title:"Decorative Paint",image:"",desc:"Cat dinding interior dan eksterior, waterproofing, serta kebutuhan hunian.",groups:[
  {name:"Cat dinding dan waterproofing",folder:"decorative",items:list("ALKEN SUPERGUARD,ALKEN WATERPROOFING,ALKEN PLATINUM,KEN-LUX,ALKEN EXOTIC")}]},
 {slug:"floor-coating",title:"Floor Coating (Epoxy Lantai)",image:"",desc:"Pelapis lantai beton untuk pabrik, gudang, rumah sakit, parkir, dan fasilitas umum.",groups:[
  {name:"Epoxy floor coating",folder:"floor-coatings",items:list("KEN FLOOR KF 100 AS,KEN FLOOR KF 110 AS,KEN FLOOR KF P-01 AS,KEN FLOOR KF P-03 AS,KEN FLOOR P-01,KEN FLOOR P-02,KEN FLOOR 75,KEN FLOOR 100,KEN GUARD 400")}]},
];
