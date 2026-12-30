const old = { "/protective-and-marine-paint": "/produk/protective-and-marine-paint", "/decorative-paint": "/produk/decorative-paint", "/floor-coating": "/produk/floor-coating", "/portfolio": "/portofolio", "/contact": "/hubungi-kami" };
export default { redirects: async () => Object.entries(old).map(([source, destination]) => ({ source, destination, permanent: true })) };
