/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  ChevronRight, 
  Calendar, 
  Users, 
  ShoppingBag, 
  Menu as MenuIcon, 
  X,
  Instagram,
  Facebook,
  Twitter,
  ArrowRight,
  Search
} from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Types ---
interface CartItem {
  id: string;
  name: string;
  servings: number;
  price: number;
  quantity: number;
}

interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  prices: { servings: number; price: number }[];
  image: string;
  badge?: string;
}

interface AdditionalItem {
  name: string;
  price: number;
}

interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  city: string;
}

// --- Data ---
const LOGO_URL = "https://cdn.prod.website-files.com/63de61fd6af00b31333c0d3a/63f0729263ea2212dc19bb79_logo-4-removebg-p-800.webp";
const MENU_CATEGORIES = ['Popular', 'Kacchi', 'Teheri', 'Polao', 'Chui Gosht', 'Mishti & Drinks', 'Other'];

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'k1',
    name: 'Basmati Kacchi',
    category: 'Kacchi',
    description: 'Heritage Basmati Kacchi with tender mutton and slow-cooked potatoes.',
    prices: [{ servings: 1, price: 320 }, { servings: 3, price: 950 }, { servings: 5, price: 1580 }],
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=800&auto=format&fit=crop',
    badge: 'Popular'
  },
  {
    id: 'k2',
    name: 'Kacchi Khadok',
    category: 'Kacchi',
    description: 'Extra serving of meat for the true Kacchi lovers.',
    prices: [{ servings: 1, price: 520 }, { servings: 3, price: 1420 }, { servings: 5, price: 2480 }],
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'k3',
    name: 'Basmati Kacchi + Borhani + Firni',
    category: 'Popular',
    description: 'The classic royal combo for a complete experience.',
    prices: [{ servings: 1, price: 440 }, { servings: 3, price: 1300 }, { servings: 5, price: 2150 }],
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=800&auto=format&fit=crop',
    badge: 'Bestseller'
  },
  {
    id: 't1',
    name: 'Special Mutton Teheri',
    category: 'Teheri',
    description: 'Aromatic Chinigura rice with small pieces of juicy mutton.',
    prices: [{ servings: 1, price: 260 }, { servings: 3, price: 770 }, { servings: 5, price: 1280 }],
    image: 'https://images.unsplash.com/photo-1645177623570-528f89b9328a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'p1',
    name: 'Plain Polao + Chicken Roast + Borhani',
    category: 'Polao',
    description: 'Traditional Bangladeshi festival meal.',
    prices: [{ servings: 1, price: 290 }, { servings: 3, price: 850 }, { servings: 5, price: 1400 }],
    image: 'https://images.unsplash.com/photo-1603912627214-1213cbdf344f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'c1',
    name: 'Chui Gosht + Plain Polao',
    category: 'Chui Gosht',
    description: 'Famous Chui Jhal spicy beef served with aromatic polao.',
    prices: [{ servings: 1, price: 230 }, { servings: 3, price: 680 }, { servings: 5, price: 1100 }],
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=800&auto=format&fit=crop'
  }
];

const ADDITIONAL_ITEMS: AdditionalItem[] = [
  { name: 'Badam Sharbat', price: 90 },
  { name: 'Borhani', price: 70 },
  { name: 'Malai Lassi', price: 100 },
  { name: 'Firni', price: 70 },
  { name: 'Doi', price: 70 },
  { name: 'Jorda', price: 70 },
  { name: 'Plain Polao', price: 120 },
  { name: 'Chicken Roast', price: 150 },
  { name: 'Beef Rezala', price: 200 },
  { name: 'Jali Kebab', price: 60 },
  { name: 'Chutney', price: 20 },
];

const BRANCHES: Branch[] = [
  { id: '1', name: 'Banani', address: 'Banani, Dhaka', phone: '01332-805878', hours: '11:30 AM - 11:30 PM', city: 'Dhaka' },
  { id: '2', name: 'Gulshan', address: 'Gulshan, Dhaka', phone: '01713-698940', hours: '11:30 AM - 11:30 PM', city: 'Dhaka' },
  { id: '3', name: 'Dhanmondi', address: 'Dhanmondi, Dhaka', phone: '01713-698945', hours: '11:30 AM - 11:30 PM', city: 'Dhaka' },
  { id: '4', name: 'Mohammadpur', address: '24/6 Ring Road (Tajmahal Road), Mohammadpur, opposite Japan Garden City, Dhaka 1207', phone: '01713-478013', hours: '11:30 AM - 11:30 PM', city: 'Dhaka' },
  { id: '5', name: 'Narayanganj', address: '25 DIT Plot, Monir Tower, Balurmath, Chashara Narayanganj', phone: '01713-879996', hours: '11:30 AM - 11:30 PM', city: 'Narayanganj' },
  { id: '6', name: 'Uttara', address: 'Sector 3, Uttara, Dhaka', phone: '01713-698943', hours: '11:30 AM - 11:30 PM', city: 'Dhaka' },
  { id: '7', name: 'Chattogram', address: 'Chattogram City', phone: '01322-909352', hours: '11:30 AM - 11:30 PM', city: 'Chattogram' },
  { id: '8', name: 'Cox’s Bazar', address: 'Cox’s Bazar Beach Area', phone: '01332-805872', hours: '11:30 AM - 11:30 PM', city: 'Cox’s Bazar' },
  { id: '9', name: 'Sylhet', address: 'Sylhet City', phone: '01322-909362', hours: '11:30 AM - 11:30 PM', city: 'Sylhet' },
  { id: '10', name: 'Rajshahi', address: 'Rajshahi City', phone: '01322-909356', hours: '11:30 AM - 11:30 PM', city: 'Rajshahi' },
];

const REVIEWS = [
  { id: '1', name: 'Arif Ahmed', rating: 5, comment: 'Authentic Basmati Kacchi. The mutton is always tender and flavorful.' },
  { id: '2', name: 'Sultana Begum', rating: 5, comment: 'Best place for family gatherings. Their Borhani is legendary.' }
];

// --- Sub-components ---

const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && i.servings === item.servings);
      if (existing) {
        return prev.map(i => (i.id === item.id && i.servings === item.servings) ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, item];
    });
  };
  const removeFromCart = (id: string, servings: number) => {
    setCart(prev => prev.filter(i => !(i.id === id && i.servings === servings)));
  };
  const updateQuantity = (id: string, servings: number, delta: number) => {
    setCart(prev => prev.map(i => (i.id === id && i.servings === servings) ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i));
  };
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return { cart, addToCart, removeFromCart, updateQuantity, total };
};

function Navbar({ cartCount, onOpenCart }: { cartCount: number; onOpenCart: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-black/80 backdrop-blur-md py-4 shadow-2xl border-b border-white/10' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center border-2 border-brand-gold shadow-[0_0_20px_rgba(212,175,55,0.3)] overflow-hidden">
            <img 
              src="https://cdn.prod.website-files.com/63de61fd6af00b31333c0d3a/63f0729263ea2212dc19bb79_logo-4-removebg-p-800.webp" 
              alt="Kacchi Bhai Logo" 
              className="w-full h-full object-contain p-1"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-display font-black uppercase tracking-tight text-brand-red leading-none">KACCHI BHAI</span>
            <span className="text-[10px] text-brand-gold uppercase tracking-[0.2em] font-bold">Taste Of Traditional Kacchi</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.15em] text-white/50">
          {['Home', 'Menu', 'Offer', 'Branches', 'About Us', 'Booking'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="hover:text-brand-gold transition-colors cursor-pointer">{item}</a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button 
            onClick={onOpenCart}
            className="relative p-2 text-white/70 hover:text-brand-red transition-all"
          >
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-2.5 border border-brand-gold text-brand-gold text-[10px] font-bold uppercase tracking-widest rounded-sm hover:bg-brand-gold hover:text-black transition-all"
          >
            Book Now
          </button>
        </div>

        <button className="lg:hidden text-brand-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-black/95 backdrop-blur-xl border-t border-white/5 p-6 md:hidden flex flex-col gap-6 text-center shadow-2xl"
          >
            {['Menu', 'Offer', 'Branches', 'About Us', 'Booking', 'Corporate Order'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={() => setIsMenuOpen(false)} className="text-lg font-display uppercase tracking-widest">{item}</a>
            ))}
            <button className="bg-brand-red text-white py-4 rounded-sm font-bold uppercase tracking-widest">
              Order Online
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden border-b border-white/5 bg-[#050505]">
      {/* Background Watermark */}
      <img src={LOGO_URL} className="absolute -top-20 -right-20 w-[600px] opacity-[0.03] rotate-12 pointer-events-none select-none" alt="" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-10"
        >
          <div className="inline-block px-4 py-1 bg-white/5 border-l-4 border-brand-gold self-start">
            <span className="text-brand-gold text-[12px] font-bold uppercase tracking-[0.25em]">Taste Of Traditional Kacchi</span>
          </div>
          
          <h1 className="text-[60px] md:text-[90px] leading-[0.85] font-black uppercase tracking-tighter">
            THE KING OF <br />
            <span className="text-brand-red">BASMATI</span>
          </h1>
          
          <p className="text-lg text-white/60 max-w-md font-light leading-relaxed">
            Experience the authentic taste of old Dhaka with our signature slow-cooked mutton kacchi, infused with 21 secret spices and pure saffron.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button 
              onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-10 py-4 bg-brand-red text-white font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-brand-red/30 hover:scale-105 transition-all rounded-sm flex items-center justify-center gap-3 group"
            >
              EXPLORE MENU <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto px-10 py-4 border border-white/20 hover:border-brand-gold text-white font-bold text-xs uppercase tracking-[0.2em] rounded-sm transition-all"
            >
              RESERVE TABLE
            </button>
          </div>

          <div className="flex items-center gap-10 pt-4">
            {[
              { val: '50+', label: 'Branches' },
              { val: '1M+', label: 'Happy Hearts' },
              { val: '4.9', label: 'Avg Rating' }
            ].map((stat, i) => (
              <div key={stat.label} className="flex gap-10 items-center">
                 <div className="flex flex-col">
                   <div className="text-4xl font-bold text-brand-gold">{stat.val}</div>
                   <div className="text-[10px] uppercase tracking-[0.3em] font-black text-white/30">{stat.label}</div>
                 </div>
                 {i < 2 && <div className="w-px h-10 bg-white/10" />}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full aspect-square max-w-xl mx-auto flex items-center justify-center">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-brand-red/10 blur-[150px] rounded-full animate-pulse" />
            
            {/* Main Circle Frame */}
            <div className="relative w-[500px] h-[500px] rounded-full overflow-hidden border-8 border-white/5 shadow-2xl bg-[#1a1a1a]">
               <div className="absolute inset-0 bg-gradient-to-tr from-black to-transparent opacity-80 z-10" />
               <div className="absolute inset-0 flex items-center justify-center z-20">
                 <img 
                    src="https://cdn.prod.website-files.com/63de61fd6af00b31333c0d3a/63f0729263ea2212dc19bb79_logo-4-removebg-p-800.webp" 
                    alt="Kacchi Bhai Mascot" 
                    className="w-[300px] h-[300px] object-contain drop-shadow-[0_20px_50px_rgba(211,47,47,0.5)]"
                    referrerPolicy="no-referrer"
                 />
                 <div className="absolute bottom-20 left-0 right-0 text-center">
                    <div className="text-[10px] uppercase tracking-[1em] text-brand-gold font-black opacity-60">Premium Quality</div>
                 </div>
               </div>
               {/* Real food image background if needed */}
               <img 
                 src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=1000&auto=format&fit=crop" 
                 alt="Kacchi Plate" 
                 className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale-[20%]"
               />
            </div>

            {/* Testimonial Panel */}
            <div className="absolute -bottom-10 -right-10 w-72 bg-black border border-brand-gold/30 p-8 flex flex-col items-center justify-center z-30 shadow-3xl rounded-sm">
                <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center mb-6 text-black">
                   <Users size={32} />
                </div>
                <p className="text-center text-xs leading-relaxed text-white/80 font-medium mb-4 italic">
                  "Kacchi Bhai ensures every grain of rice tells a story of royalty."
                </p>
                <span className="text-[10px] text-brand-red font-black uppercase tracking-[0.3em]">
                  - EXECUTIVE CHEF
                </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MenuSection({ onAddToCart }: { onAddToCart: (item: CartItem) => void }) {
  const [activeCategory, setActiveCategory] = useState('Kacchi');
  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory || activeCategory === 'Popular');

  return (
    <section id="menu" className="py-24 bg-[#0a0a0a] relative border-b border-white/5">
       {/* Background Watermarks */}
       <img src={LOGO_URL} className="absolute top-40 -left-20 w-80 opacity-[0.02] -rotate-12 pointer-events-none" alt="" />
       <div className="max-w-7xl mx-auto px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 mb-16">
            <div className="space-y-4">
              <div className="flex gap-2 mb-4">
                 <div className="w-12 h-1.5 bg-brand-red"></div>
                 <div className="w-6 h-1.5 bg-white/20"></div>
                 <div className="w-3 h-1.5 bg-white/20"></div>
              </div>
              <h2 className="text-5xl font-black uppercase tracking-tight">CRAFTED <span className="text-brand-gold">MENU</span></h2>
              <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.4em]">Prices may vary by branch</p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {MENU_CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest border transition-all ${activeCategory === cat ? 'bg-brand-red border-brand-red text-white' : 'border-white/10 text-white/40 hover:border-brand-gold'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredItems.map((dish, idx) => (
              <motion.div 
                key={dish.id} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group flex flex-col sm:flex-row gap-6 bg-white/[0.02] border border-white/5 p-6 rounded-sm hover:border-brand-gold/20 transition-all duration-500"
              >
                <div className="w-full sm:w-32 h-32 bg-black rounded-sm overflow-hidden flex-shrink-0 border border-white/5 relative">
                  <img src={dish.image} alt={dish.name} className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" />
                  {dish.badge && (
                    <div className="absolute top-2 left-2 bg-brand-red text-white text-[8px] font-black uppercase px-2 py-1 rounded-sm shadow-lg">
                      {dish.badge}
                    </div>
                  )}
                </div>
                <div className="flex-1 flex flex-col justify-between py-1 text-left">
                  <div>
                    <h4 className="text-lg font-black uppercase tracking-tight group-hover:text-brand-red transition-colors mb-1">{dish.name}</h4>
                    <p className="text-xs text-white/30 font-medium line-clamp-2 mb-4">{dish.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-4 items-center">
                    {dish.prices.map(p => (
                      <button 
                        key={p.servings}
                        onClick={() => onAddToCart({ id: dish.id, name: dish.name, servings: p.servings, price: p.price, quantity: 1 })}
                        className="flex flex-col p-2 bg-white/5 hover:bg-brand-red/20 border border-white/10 hover:border-brand-red transition-all group/btn rounded-sm"
                      >
                        <span className="text-[8px] font-black text-white/20 group-hover/btn:text-brand-red uppercase tracking-widest">Serves {p.servings}</span>
                        <span className="text-brand-gold group-hover/btn:text-white font-black text-sm">৳{p.price}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
             {ADDITIONAL_ITEMS.map(item => (
                <button 
                  key={item.name}
                  onClick={() => onAddToCart({ id: `add-${item.name}`, name: item.name, servings: 1, price: item.price, quantity: 1 })}
                  className="p-4 bg-white/[0.01] border border-white/5 rounded-sm hover:bg-white/[0.03] hover:border-brand-red transition-all text-left group"
                >
                   <div className="text-[10px] font-black text-white/30 group-hover:text-brand-red uppercase tracking-tight mb-1">{item.name}</div>
                   <div className="text-brand-red group-hover:text-white font-black">৳{item.price}</div>
                </button>
             ))}
          </div>
       </div>
    </section>
  );
}

function ReservationSection() {
  return (
    <section id="reservation" className="py-24 relative overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto px-10 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-10">
           <div className="inline-block px-4 py-1 bg-brand-red/10 border-l-4 border-brand-red">
             <span className="text-brand-red text-[10px] font-black uppercase tracking-[0.4em]">Reservation</span>
           </div>
           <h2 className="text-6xl font-black leading-[0.9] uppercase tracking-tighter">BOOK A <br /><span className="text-brand-gold">ROYAL TABLE</span></h2>
           <p className="text-white/40 text-lg font-light leading-relaxed">Experience prestige dining with our legendary hospitality. Reserve your spot for an unforgettable taste of tradition.</p>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-sm bg-white/5 border border-white/10 group hover:border-brand-red/30 transition-all">
                 <Phone size={24} className="text-brand-red mb-4" />
                 <div className="text-[10px] uppercase text-white/40 font-black tracking-widest mb-1">Call for Booking</div>
                 <div className="text-xl font-bold">01713-698940</div>
              </div>
              <div className="p-6 rounded-sm bg-white/5 border border-white/10 group hover:border-brand-gold/30 transition-all">
                 <Users size={24} className="text-brand-gold mb-4" />
                 <div className="text-[10px] uppercase text-white/40 font-black tracking-widest mb-1">Guest Loyalty</div>
                 <div className="text-xl font-bold">500+ Reviews</div>
              </div>
           </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0c0c0c] p-10 md:p-14 border border-white/10 shadow-3xl rounded-sm"
        >
          <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-3 col-span-full md:col-span-1">
              <label className="text-[9px] uppercase font-black text-brand-gold tracking-[0.3em] ml-1">Branch</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-sm px-5 py-4 focus:border-brand-red outline-none transition-all appearance-none text-white text-xs font-bold uppercase tracking-widest cursor-pointer">
                <option className="bg-black">Select Branch</option>
                {BRANCHES.map(b => <option key={b.id} className="bg-black">{b.name} Branch</option>)}
              </select>
            </div>
            <div className="space-y-3 col-span-full md:col-span-1">
              <label className="text-[9px] uppercase font-black text-white/40 tracking-[0.3em] ml-1">Guests</label>
              <div className="relative">
                <select className="w-full bg-white/5 border border-white/10 rounded-sm px-5 py-4 focus:border-brand-red outline-none transition-all appearance-none text-white text-xs font-bold uppercase tracking-widest cursor-pointer">
                  {[1,2,3,4,5,6,10,20].map(n => <option key={n} className="bg-black">{n} Persons</option>)}
                </select>
                <Users className="absolute right-5 top-5 text-white/20" size={16} />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-[9px] uppercase font-black text-white/40 tracking-[0.3em] ml-1">Date</label>
              <input type="date" className="w-full bg-white/5 border border-white/10 rounded-sm px-5 py-4 focus:border-brand-red outline-none transition-all text-white text-xs uppercase tracking-widest" />
            </div>
            <div className="space-y-3">
              <label className="text-[9px] uppercase font-black text-white/40 tracking-[0.3em] ml-1">Time</label>
              <input type="time" className="w-full bg-white/5 border border-white/10 rounded-sm px-5 py-4 focus:border-brand-red outline-none transition-all text-white text-xs uppercase tracking-widest" />
            </div>
            <div className="space-y-3 col-span-full">
              <label className="text-[9px] uppercase font-black text-white/40 tracking-[0.3em] ml-1">Phone Number</label>
              <input type="tel" placeholder="+880 1XXX XXXXXX" className="w-full bg-white/5 border border-white/10 rounded-sm px-5 py-4 focus:border-brand-red outline-none transition-all text-white text-xs uppercase tracking-widest placeholder:text-white/10" />
            </div>
            <div className="space-y-3 col-span-full">
              <label className="text-[9px] uppercase font-black text-white/40 tracking-[0.3em] ml-1">Special Request</label>
              <textarea placeholder="e.g., Birthday, Anniversary, or allergic info..." className="w-full bg-white/5 border border-white/10 rounded-sm px-5 py-4 focus:border-brand-red outline-none transition-all text-white text-xs font-bold uppercase tracking-widest placeholder:text-white/10 min-h-[100px] resize-none" />
            </div>
            <button className="col-span-full py-5 bg-brand-red text-white font-black uppercase tracking-[0.3em] text-xs mt-4 shadow-xl shadow-brand-red/10 rounded-sm hover:-translate-y-1 transition-all">
              CONFIRM RESERVATION
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function CartSidebar({ 
  isOpen, 
  onClose, 
  cart, 
  updateQuantity, 
  removeFromCart, 
  total 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (id: string, servings: number, delta: number) => void;
  removeFromCart: (id: string, servings: number) => void;
  total: number;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-brand-black border-l border-white/10 z-[101] shadow-3xl flex flex-col pt-10"
          >
            <div className="px-8 flex items-center justify-between mb-10">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Your <span className="text-brand-red">Order</span></h2>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-all">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-20 opacity-20 italic">Your cart is as empty as a dry clay pot.</div>
              ) : (
                cart.map(item => (
                  <div key={`${item.id}-${item.servings}`} className="flex gap-4 p-4 bg-white/5 border border-white/10 rounded-sm group">
                    <div className="flex-1">
                      <div className="text-xs font-black uppercase text-brand-gold mb-1">Serves {item.servings}</div>
                      <div className="text-sm font-bold uppercase tracking-tight mb-2">{item.name}</div>
                      <div className="text-brand-red font-black">৳{item.price * item.quantity}</div>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                       <button 
                        onClick={() => updateQuantity(item.id, item.servings, 1)}
                        className="p-1 hover:bg-brand-red text-white transition-all rounded-sm"
                       >
                         <ChevronRight size={16} className="-rotate-90" />
                       </button>
                       <span className="text-sm font-black">{item.quantity}</span>
                       <button 
                        onClick={() => updateQuantity(item.id, item.servings, -1)}
                        className="p-1 hover:bg-brand-red text-white transition-all rounded-sm"
                       >
                         <ChevronRight size={16} className="rotate-90" />
                       </button>
                       <button 
                        onClick={() => removeFromCart(item.id, item.servings)}
                        className="mt-2 text-white/20 hover:text-red-500"
                       >
                        <X size={14} />
                       </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-8 border-t border-white/10 space-y-4">
              <div className="flex justify-between items-center text-xl font-black">
                <span>TOTAL</span>
                <span className="text-brand-gold">৳{total}</span>
              </div>
              <button 
                disabled={cart.length === 0}
                className="w-full py-4 bg-brand-red text-white font-black uppercase tracking-[0.2em] rounded-sm shadow-xl disabled:opacity-50"
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function CorporateSection() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="corporate-order" className="py-24 bg-white/[0.01] relative overflow-hidden">
       {/* Background Watermark */}
       <img src={LOGO_URL} className="absolute bottom-10 right-10 w-96 opacity-[0.03] grayscale pointer-events-none" alt="" />
       
       <div className="max-w-7xl mx-auto px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <div className="space-y-8">
                <div className="w-12 h-1.5 bg-brand-gold mb-4"></div>
                <h2 className="text-5xl font-black uppercase">CORPORATE <br /><span className="text-brand-red">EVENTS</span></h2>
                <p className="text-lg text-white/40 font-light leading-relaxed">Planning a corporate lunch or festive celebration? We specialize in large-scale event catering with the same royal quality you love.</p>
                <div className="space-y-4">
                  {[
                    'Special Event Pricing',
                    'Dedicated Catering Manager',
                    'Flexible Menu Customization',
                    'On-time delivery guarantee'
                  ].map(p => (
                    <div key={p} className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-brand-gold">
                      <Star size={16} className="fill-brand-gold" /> {p}
                    </div>
                  ))}
                </div>
             </div>

             <div className="bg-[#121212] p-10 border border-white/10 relative">
               {!submitted ? (
                 <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                    <div className="grid grid-cols-2 gap-6">
                      <input placeholder="Organization Name" className="col-span-full md:col-span-1 bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase focus:border-brand-gold outline-none" required />
                      <input placeholder="Contact Person" className="col-span-full md:col-span-1 bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase focus:border-brand-gold outline-none" required />
                    </div>
                    <input placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase focus:border-brand-gold outline-none" required />
                    <input type="number" placeholder="Estimated Guest Count" className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase focus:border-brand-gold outline-none" required />
                    <textarea placeholder="Event Details & Requirements" className="w-full bg-white/5 border border-white/10 p-4 text-xs font-bold uppercase focus:border-brand-gold outline-none min-h-[120px] resize-none" />
                    <button className="w-full py-5 bg-brand-gold text-black font-black uppercase tracking-[0.2em] hover:bg-white transition-all">SUBMIT ENQUIRY</button>
                 </form>
               ) : (
                 <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center space-y-6"
                 >
                   <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-6 text-black">
                     <Clock size={40} />
                   </div>
                   <h3 className="text-3xl font-black uppercase">Enquiry Received</h3>
                   <p className="text-white/40">Our catering manager will contact you within 2 hours to discuss your event.</p>
                   <button onClick={() => setSubmitted(false)} className="text-brand-gold text-xs font-black uppercase tracking-widest hover:underline">Send another enquiry</button>
                 </motion.div>
               )}
             </div>
          </div>
       </div>
    </section>
  );
}

function BranchLocator() {
  const [search, setSearch] = useState('');
  
  const filtered = BRANCHES.filter(b => b.name.toLowerCase().includes(search.toLowerCase()) || b.city.toLowerCase().includes(search.toLowerCase()));

  return (
    <section id="branches" className="py-24 max-w-7xl mx-auto px-10">
       <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <div className="space-y-4">
             <div className="w-12 h-1.5 bg-brand-red mb-4"></div>
             <h2 className="text-5xl font-black uppercase">FIND A <span className="text-brand-gold">BRANCH</span></h2>
             <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.4em]">Official Kacchi Bhai Network</p>
          </div>
          <div className="relative w-full max-w-md">
             <input 
               type="text" 
               placeholder="Search by area or city..." 
               value={search}
               onChange={(e) => setSearch(e.target.value)}
               className="w-full bg-white/5 border border-white/10 rounded-sm px-6 py-4 text-xs font-bold uppercase tracking-widest focus:border-brand-red outline-none transition-all placeholder:text-white/10"
             />
             <Search className="absolute right-6 top-4 text-white/20" size={18} />
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[800px] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-brand-red scrollbar-track-white/5">
          {filtered.map(branch => (
             <div key={branch.id} className="p-8 rounded-sm bg-white/[0.02] border border-white/5 hover:border-brand-gold/30 transition-all group">
                <div className="flex justify-between items-start mb-6">
                   <div className="w-12 h-12 bg-white/5 rounded-sm flex items-center justify-center text-brand-gold group-hover:bg-brand-red group-hover:text-white transition-all">
                      <MapPin size={24} />
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-widest text-white/20 border border-white/10 px-3 py-1 rounded-sm">{branch.city}</span>
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-4 group-hover:text-brand-red transition-colors">{branch.name}</h3>
                <div className="space-y-4 text-[11px] font-bold uppercase tracking-widest text-white/30">
                   <div className="flex items-start gap-4"><MapPin size={16} className="text-brand-red flex-shrink-0" /> <span className="leading-relaxed">{branch.address}</span></div>
                   <div className="flex items-center gap-4"><Phone size={16} className="text-brand-red" /> {branch.phone}</div>
                   <div className="flex items-center gap-4"><Clock size={16} className="text-brand-red" /> {branch.hours}</div>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-3">
                   <button className="py-3 bg-white/5 hover:bg-white/10 text-[9px] font-black uppercase tracking-widest transition-all">Menu</button>
                   <button className="py-3 bg-brand-red hover:bg-brand-red/80 text-[9px] font-black uppercase tracking-widest transition-all">Order Now</button>
                </div>
             </div>
          ))}
       </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5 relative">
       {/* Background Watermark */}
       <img src={LOGO_URL} className="absolute bottom-0 left-0 w-80 opacity-[0.02] pointer-events-none" alt="" />
       
       <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 relative z-10 text-left">
          <div className="space-y-10">
             <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center border border-brand-gold overflow-hidden">
                   <img 
                      src="https://cdn.prod.website-files.com/63de61fd6af00b31333c0d3a/63f0729263ea2212dc19bb79_logo-4-removebg-p-800.webp" 
                      alt="Kacchi Bhai Logo" 
                      className="w-full h-full object-contain p-0.5"
                      referrerPolicy="no-referrer"
                   />
                </div>
                <div className="text-xl font-black uppercase tracking-tight text-white">KACCHI BHAI</div>
             </div>
             <p className="text-white/30 leading-relaxed text-sm font-medium">Preserving the timeless craft of Dhakai Kacchi, served with royal hospitality across Bangladesh.</p>
             <div className="flex gap-4">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                   <a key={i} className="w-9 h-9 rounded-sm border border-white/10 flex items-center justify-center hover:bg-brand-red hover:border-brand-red transition-all cursor-pointer opacity-50 hover:opacity-100">
                      <Icon size={16} />
                   </a>
                ))}
             </div>
          </div>

          {[
            { title: 'Navigation', links: ['Home', 'Menu', 'Offer', 'Branches', 'About Us', 'Booking', 'Corporate Order'] },
            { title: 'Information', links: ['Reviews', 'Updates', 'Branch Contacts', 'Our Story', 'Careers'] },
            { title: 'Support', links: ['Privacy Policy', 'Terms', 'Refunds', 'Help Center', 'Report a Bug'] }
          ].map(group => (
            <div key={group.title} className="space-y-8">
               <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-brand-gold">{group.title}</h4>
               <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-white/30">
                  {group.links.map(link => (
                    <li key={link} className="hover:text-brand-red cursor-pointer transition-colors">
                      <a href={`#${link.toLowerCase().replace(' ', '-')}`}>{link}</a>
                    </li>
                  ))}
               </ul>
            </div>
          ))}
       </div>
       <div className="max-w-7xl mx-auto px-10 mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10 text-[9px] uppercase font-black tracking-[0.4em] text-white/20 relative z-10">
          <div>© 2024 KACCHI BHAI LTD. AUTHENTIC BANGLADESHI CUISINE.</div>
          <div className="flex gap-10">
             <span className="hover:text-white transition-colors cursor-pointer">PRIVACY POLICY</span>
             <span className="hover:text-white transition-colors cursor-pointer">TERMS OF SERVICE</span>
          </div>
       </div>
    </footer>
  );
}

function MobileActionBar({ onOpenCart }: { onOpenCart: () => void }) {
  return (
    <>
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 px-8 py-3.5 bg-brand-red rounded-full shadow-[0_15px_40px_rgba(211,47,47,0.4)] flex items-center gap-8 z-[100] border-2 border-brand-gold whitespace-nowrap hidden md:flex">
         <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse shadow-[0_0_10px_white]"></span>
            <span className="text-[12px] font-black tracking-[0.15em] text-white uppercase italic">NOW DELIVERING TO BANANI & GULSHAN</span>
         </div>
         <div className="w-px h-5 bg-white/20"></div>
         <button 
          onClick={onOpenCart}
          className="text-[12px] font-black text-white hover:underline uppercase tracking-[0.1em]"
         >
           Order Now
         </button>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-black/90 backdrop-blur-xl border-t border-white/10 px-8 py-5 flex items-center justify-between gap-6">
         <button onClick={() => document.getElementById('branches')?.scrollIntoView({ behavior: 'smooth' })} className="flex flex-col items-center gap-1.5 opacity-40 hover:opacity-100 transition-opacity">
            <MapPin size={20} className="text-brand-gold" />
            <span className="text-[9px] font-black uppercase tracking-widest">Branch</span>
         </button>
         <button 
          onClick={onOpenCart}
          className="px-10 py-3.5 bg-brand-red text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-sm shadow-xl shadow-brand-red/20"
         >
            ORDER NOW
         </button>
         <button onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })} className="flex flex-col items-center gap-1.5 opacity-40 hover:opacity-100 transition-opacity">
            <Calendar size={20} className="text-brand-gold" />
            <span className="text-[9px] font-black uppercase tracking-widest">Book</span>
         </button>
      </div>
    </>
  );
}

export default function App() {
  const { cart, addToCart, removeFromCart, updateQuantity, total } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-brand-red selection:text-white bg-brand-black">
      <Navbar cartCount={cart.length} onOpenCart={() => setIsCartOpen(true)} />
      
      <main>
        <Hero />
        
        {/* Brand Story Snippet */}
        <section id="about-us" className="py-32 bg-black overflow-hidden relative">
           <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
              <div className="text-white font-black text-[200px] absolute -top-20 -left-20 rotate-12 select-none">KACCHI</div>
           </div>
           {/* Center Background Watermark */}
           <img src={LOGO_URL} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 opacity-[0.02] pointer-events-none" alt="" />
           
           <div className="max-w-4xl mx-auto px-10 relative z-10 text-center space-y-12">
              <div className="flex justify-center mb-6">
                 <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center p-4 border border-white/10">
                    <img src={LOGO_URL} alt="Mascot" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                 </div>
              </div>
              <div className="inline-block px-4 py-1 bg-white/5 border-l-4 border-brand-red mb-4">
                <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em]">Our Legacy</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black leading-[0.9] uppercase">CRAFTED WITH <span className="text-brand-red">PASSION</span>, SERVED WITH <span className="text-brand-gold">HONOR</span>.</h2>
              <p className="text-white/40 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
                At Kacchi Bhai, we don't just cook—we orchestrate a symphony of spices. Our secret recipe, passed down through generations, combines legendary Basmati rice with pure saffron and the finest mutton.
              </p>
           </div>
        </section>

        <MenuSection onAddToCart={addToCart} />
        <section id="offer"> {/* Offer section marker for nav */}
           <div className="py-24 max-w-7xl mx-auto px-6">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative rounded-sm overflow-hidden bg-brand-red p-12 md:p-20 text-center"
              >
                  {/* Patterns */}
                  <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden select-none">
                    <div className="text-black font-black text-9xl absolute -top-10 -left-10 rotate-12">DEALS</div>
                    <div className="text-black font-black text-9xl absolute -bottom-10 -right-10 -rotate-12">OFFER</div>
                  </div>

                  <div className="relative z-10 space-y-8">
                    <h2 className="text-5xl md:text-7xl font-black text-white leading-none uppercase">FAMILY FEAST <br /> <span className="text-black">COMBO PACKS</span></h2>
                    <p className="text-white/80 text-xl font-bold max-w-2xl mx-auto tracking-widest uppercase">Feast like royalty from only ৳1299.</p>
                    <button 
                      onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                      className="bg-black text-white px-12 py-5 rounded-sm font-black uppercase tracking-widest text-lg hover:bg-white hover:text-brand-black transition-all shadow-2xl"
                    >
                        CLAIM OFFER NOW
                    </button>
                  </div>
              </motion.div>
           </div>
        </section>
        <ReservationSection />
        <BranchLocator />
        <CorporateSection />
        
        {/* Social Proof */}
        <section className="py-24 bg-white/[0.02] relative">
           <img src={LOGO_URL} className="absolute top-0 right-0 w-64 opacity-[0.02] rotate-45 pointer-events-none" alt="" />
           <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-8">
                 <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-red/10 border border-brand-red/20 rounded-sm">
                    <Facebook size={18} className="text-brand-red" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Official Facebook Community</span>
                 </div>
                 <h2 className="text-4xl font-black leading-tight uppercase tracking-tighter">JOIN 116K+ <br /> <span className="text-brand-red">KACCHI LOVERS</span></h2>
                 <p className="text-lg font-medium text-brand-white/60">Be part of the biggest Kacchi community in Bangladesh. Get exclusive updates, participate in contests, and share your experiences.</p>
                 <a href="https://facebook.com" target="_blank" rel="noreferrer" className="inline-block px-8 py-3 bg-brand-red text-white text-[10px] font-black uppercase tracking-widest rounded-sm hover:scale-105 transition-all outline-none">
                    JOIN COMMUNITY
                 </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {REVIEWS.map(review => (
                   <div key={review.id} className="p-8 rounded-sm bg-black border border-white/10 space-y-6 group hover:border-brand-gold/30 transition-all text-left">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 rounded-full bg-brand-red/20 flex items-center justify-center text-brand-red font-black text-xl">
                            {review.name.charAt(0)}
                         </div>
                         <div className="font-black uppercase tracking-tight text-sm text-white">{review.name}</div>
                      </div>
                      <div className="flex gap-1 text-brand-gold">
                         {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                      </div>
                      <p className="text-xs text-brand-white/40 italic leading-relaxed font-medium">"{review.comment}"</p>
                   </div>
                 ))}
                 <div className="p-8 rounded-sm bg-white/5 border border-dashed border-white/10 flex flex-col items-center justify-center text-center gap-4 group hover:border-brand-gold transition-colors">
                    <span className="text-3xl font-black text-brand-gold">500+</span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Verified Branch Reviews</span>
                 </div>
              </div>
           </div>
        </section>
      </main>

      <Footer />
      <MobileActionBar onOpenCart={() => setIsCartOpen(true)} />
      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        total={total}
      />
    </div>
  );
}
