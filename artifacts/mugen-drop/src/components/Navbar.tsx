import { Link } from "wouter";
import { useCart } from "@/context/CartContext";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

export function Navbar() {
  const { items, setIsCartOpen } = useCart();
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference bg-background/50 backdrop-blur-sm border-b border-white/5">
      <div className="container mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl md:text-3xl font-bold tracking-tighter text-white uppercase hover:text-red-500 transition-colors duration-300">
          MUGEN DROP
        </Link>

        <div className="flex items-center gap-6 sm:gap-10">
          <div className="hidden sm:flex items-center gap-8 text-sm font-medium tracking-widest text-white/80">
            <Link href="#drops" className="hover:text-white transition-colors duration-300">DROPS</Link>
            <Link href="#archive" className="hover:text-white transition-colors duration-300">ARCHIVE</Link>
          </div>

          <button 
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 text-sm font-medium tracking-widest text-white hover:text-red-500 transition-colors duration-300 relative group"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
            <span className="hidden sm:inline">CART</span>
            {itemCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold"
              >
                {itemCount}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
