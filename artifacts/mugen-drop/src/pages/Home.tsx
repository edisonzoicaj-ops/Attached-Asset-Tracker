import { motion } from "framer-motion";
import { useCart, Product } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Cart } from "@/components/Cart";
import { ShoppingCart } from "lucide-react";

const PRODUCTS: Product[] = [
  {
    id: "p_1",
    name: "MUGEN OVERSIZE HOODIE",
    price: 49.00,
    image: "/hoodie.png",
    description: "Heavyweight 400gsm cotton. Boxy fit. Drop shoulder. Distressed edges."
  },
  {
    id: "p_2",
    name: "DARK MANGA T-SHIRT",
    price: 32.00,
    image: "/tshirt.png",
    description: "280gsm thick cotton. Vintage wash. Oversized graphic."
  },
  {
    id: "p_3",
    name: "BERSERK TRIBUTE POSTER",
    price: 22.00,
    image: "/poster.png",
    description: "A2 size. Premium 300g matte art paper. Archival ink."
  },
  {
    id: "p_4",
    name: "VOID TOTE BAG",
    price: 18.00,
    image: "/totebag.png",
    description: "Heavy black canvas. Reinforced straps. Inside pocket."
  }
];

export default function Home() {
  const { addItem } = useCart();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-red-600 selection:text-white font-mono overflow-x-hidden">
      <Navbar />
      <Cart />

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            alt="Dark Manga Tokyo Alleyway" 
            className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/80" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0a0a0a_100%)] opacity-80" />
        </div>

        <div className="relative z-10 w-full px-4 sm:px-6 max-w-7xl mx-auto flex flex-col items-center text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            <h1 className="font-serif text-[15vw] sm:text-[12vw] leading-[0.8] tracking-tighter text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)] mix-blend-difference mb-4">
              MUGEN
              <br />
              DROP
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-red-600 font-mono text-sm sm:text-base md:text-xl tracking-[0.5em] mt-8 uppercase border-y border-red-600/30 py-4 inline-block px-8"
            >
              DARK EDITION / CAPSULE 01
            </motion.p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] tracking-widest text-white/50 rotate-90 origin-left mb-8">SCROLL</span>
          <div className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-4 sm:px-6 bg-[#0a0a0a] relative z-10 border-t border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-serif text-4xl md:text-6xl text-white/90 leading-tight mb-8"
          >
            "NOT FOR THE FAINT OF HEART."
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="text-white/50 font-mono text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
          >
            MUGEN DROP IS THE VOID DISTILLED INTO WEARABLE ART. NO RESTOCKS. NO REPRINTS. WHEN IT'S GONE, IT'S GONE. BORN IN THE UNDERGROUND, WORN IN THE SHADOWS.
          </motion.p>
        </div>
      </section>

      {/* Drops / Products */}
      <section id="drops" className="py-24 px-4 sm:px-6 max-w-[1600px] mx-auto relative z-10">
        <div className="flex items-end justify-between mb-16 pb-8 border-b border-white/10">
          <div>
            <h2 className="font-serif text-5xl md:text-7xl">01</h2>
            <p className="font-mono text-red-600 tracking-widest mt-2 uppercase text-sm">Latest Drops</p>
          </div>
          <p className="font-mono text-white/40 tracking-widest text-xs hidden sm:block">LIMITED QUANTITIES</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-24">
          {PRODUCTS.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#111] mb-6">
                <div className="absolute inset-0 bg-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 z-20 bg-[#0a0a0a] text-white text-xs font-mono px-3 py-1 border border-white/10">
                  €{product.price.toFixed(2)}
                </div>
              </div>
              
              <div className="flex flex-col flex-1 justify-between gap-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight uppercase group-hover:text-red-500 transition-colors">{product.name}</h3>
                  <p className="text-white/50 text-sm mt-3 font-mono leading-relaxed">{product.description}</p>
                </div>
                
                <button 
                  onClick={() => addItem(product)}
                  className="flex items-center justify-center gap-3 w-full bg-transparent border border-red-600 text-red-600 font-mono py-4 uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300 relative overflow-hidden group/btn"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <ShoppingCart className="w-4 h-4" /> Add To Cart
                  </span>
                  <div className="absolute inset-0 bg-red-600 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-in-out z-0" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] border-t border-white/10 pt-24 pb-12 px-4 sm:px-6 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,0,0,0.05)_0%,transparent_70%)] pointer-events-none" />
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left relative z-10">
          <div>
            <h2 className="font-serif text-3xl md:text-5xl tracking-tighter text-white/20 mb-4 hover:text-white transition-colors cursor-pointer">MUGEN DROP</h2>
            <p className="font-mono text-red-600/50 tracking-widest text-xs">EMBRACE THE VOID.</p>
          </div>
          
          <div className="flex gap-8 font-mono text-sm tracking-widest text-white/50">
            <a href="#" className="hover:text-red-500 transition-colors">INSTAGRAM</a>
            <a href="#" className="hover:text-red-500 transition-colors">TIKTOK</a>
            <a href="#" className="hover:text-red-500 transition-colors">TERMS</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
