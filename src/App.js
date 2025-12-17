import React, { useState } from 'react';
import { Search, ShoppingBag, User, ArrowUpRight, Play, Plus, X } from 'lucide-react';

// --- Mock Data based on your screenshot ---
const PRODUCTS = [
  { id: 1, name: "Rumpi Chair", price: 100.00, category: "Chair", image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&q=80&w=400" },
  { id: 2, name: "Romp Toll", price: 86.00, category: "Sofa", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs03DMTNR_wt6BGRltrEcnhkAO5fQeLgERGw&s" },
  { id: 3, name: "Almirah", price: 222.00, category: "Cabinet", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=400" },
  { id: 4, name: "Easy Sofa", price: 66.00, category: "Sofa", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=400" },
  { id: 5, name: "Comfy Chair", price: 126.00, category: "Chair", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=400" },
  { id: 6, name: "Blue Cabinet", price: 138.00, category: "Cabinet", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkNwknfVu21KgKowk5YYrXh-Yd9AFrZ86JdQ&s" },
];

const CATEGORIES = ["All", "Chair", "Cabinet", "Sofa", "Bed"];

// --- Components ---

const Navbar = () => (
  <nav className="flex justify-between items-center py-6 px-8 max-w-7xl mx-auto">
    <div className="flex items-center gap-2 font-bold text-xl">
      <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-white text-xs">M</div>
      Modulive
    </div>
    <ul className="hidden md:flex gap-8 text-gray-600 text-sm font-medium">
      <li className="text-black cursor-pointer">Products</li>
      <li className="hover:text-black cursor-pointer">About Us</li>
      <li className="hover:text-black cursor-pointer">Our Store</li>
      <li className="hover:text-black cursor-pointer">Delivery</li>
    </ul>
    <div className="flex gap-6">
      <Search className="w-5 h-5 cursor-pointer" />
      <ShoppingBag className="w-5 h-5 cursor-pointer" />
      <User className="w-5 h-5 cursor-pointer" />
    </div>
  </nav>
);

const Hero = () => (
  <section className="px-8 max-w-7xl mx-auto mb-20">
    <div className="text-center mb-12 mt-8">
      <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
        Transform <span className="inline-block w-12 h-12 bg-gray-200 rounded-full align-middle mx-1 overflow-hidden relative"><img src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&q=80&w=100" className="object-cover w-full h-full" alt="icon"/></span> Space with
        <br />
        <span className="inline-block w-24 h-12 bg-gray-200 rounded-full align-middle mx-2 overflow-hidden relative"><img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=200" className="object-cover w-full h-full" alt="icon"/></span>
        Sustainable Furniture
      </h1>
    </div>

    {/* Hero Grid Layout */}
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[500px]">
      {/* Large Left Image */}
      <div className="md:col-span-8 bg-gray-100 rounded-[2rem] overflow-hidden relative group">
        <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1600" alt="Sofa" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute top-6 left-6 flex -space-x-2">
           {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white"></div>)}
           <span className="ml-4 text-sm font-medium bg-white/80 px-2 py-1 rounded backdrop-blur-sm">Check reviews</span>
        </div>
        <button className="absolute bottom-6 right-6 bg-black text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-gray-800 transition">
          Shop Now <ArrowUpRight size={16} />
        </button>
      </div>

      {/* Right Column Products */}
      <div className="md:col-span-4 flex flex-col gap-6">
        <div className="flex-1 bg-gray-50 rounded-[2rem] p-4 flex flex-col justify-between hover:shadow-lg transition">
           <img src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=400" className="w-full h-32 object-contain rounded-xl" alt="Chair"/>
           <div className="flex justify-between items-end">
             <div>
               <h3 className="font-bold">Muffin Chair</h3>
               <div className="flex text-yellow-400 text-xs">★★★★☆</div>
             </div>
             <span className="font-bold">$126.00</span>
           </div>
        </div>
        <div className="flex-1 bg-gray-50 rounded-[2rem] p-4 flex flex-col justify-between hover:shadow-lg transition">
           <img src="https://m.media-amazon.com/images/I/71Uc9avhkOL._AC_UF894,1000_QL80_.jpg" className="w-full h-32 object-contain rounded-xl" alt="Chair"/>
           <div className="flex justify-between items-end">
             <div>
               <h3 className="font-bold">Elite Chair</h3>
               <div className="flex text-yellow-400 text-xs">★★★★★</div>
             </div>
             <span className="font-bold">$150.00</span>
           </div>
        </div>
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section className="max-w-7xl mx-auto px-8 py-12 flex flex-col md:flex-row justify-between border-b border-gray-100">
    {[
      { num: "18K+", label: "Happy and loyal customers buy our products" },
      { num: "700+", label: "Products than we have created and sold on the market" },
      { num: "95%", label: "Customers who have purchased and next come back" }
    ].map((stat, idx) => (
      <div key={idx} className="text-center md:text-left mb-8 md:mb-0 max-w-xs">
        <h2 className="text-4xl font-bold mb-2">{stat.num}</h2>
        <p className="text-gray-500 text-sm">{stat.label}</p>
      </div>
    ))}
  </section>
);

const ProductSection = () => {
  const [activeCat, setActiveCat] = useState("All");

  const filteredProducts = activeCat === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCat);

  return (
    <section className="max-w-7xl mx-auto px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-8">Our Best Quality Products</h2>
        <div className="flex justify-center gap-4 flex-wrap">
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCat === cat 
                ? 'bg-black text-white' 
                : 'bg-white border border-gray-200 text-gray-600 hover:border-black'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map(product => (
          <div key={product.id} className="group cursor-pointer">
            <div className="bg-gray-50 rounded-[2rem] p-8 mb-4 relative overflow-hidden h-80 flex items-center justify-center">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" 
              />
              <button className="absolute bottom-4 right-4 bg-black text-white w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                <ArrowUpRight size={18} />
              </button>
            </div>
            <div className="flex justify-between items-center px-2">
              <div>
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="text-gray-500 text-sm">{product.category}</p>
              </div>
              <span className="font-bold">${product.price.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Features = () => (
  <section className="max-w-7xl mx-auto px-8 py-20 bg-white">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <div className="relative">
        <img 
          src="https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=800" 
          alt="Interior" 
          className="rounded-[2rem] w-full object-cover h-[500px]"
        />
        <div className="absolute bottom-8 right-8 bg-white/30 backdrop-blur-md p-4 rounded-full cursor-pointer hover:bg-white/50 transition">
          <Play fill="white" className="text-white w-8 h-8" />
        </div>
        <p className="mt-4 text-sm text-gray-600 font-medium">Watch the video and learn more about Modulive</p>
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-2">Why Choose Us</h2>
        <p className="text-gray-500 mb-8 text-sm">Here are the reasons why Modulive stands out as the ultimate choice.</p>
        
        <div className="space-y-4">
          <div className="border-b border-gray-200 pb-4">
            <div className="flex justify-between items-center cursor-pointer">
              <h3 className="font-bold text-lg">Sustainability</h3>
              <Plus size={20} />
            </div>
          </div>
          <div className="border-b border-gray-200 pb-4">
            <div className="flex justify-between items-center cursor-pointer mb-2">
              <h3 className="font-bold text-lg">Unrivaled quality</h3>
              <X size={20} />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Incidunt est urna diam blandit fermentum nunc dolor.
            </p>
          </div>
          <div className="border-b border-gray-200 pb-4">
            <div className="flex justify-between items-center cursor-pointer">
              <h3 className="font-bold text-lg">Unmatched variety</h3>
              <Plus size={20} />
            </div>
          </div>
          <div className="border-b border-gray-200 pb-4">
            <div className="flex justify-between items-center cursor-pointer">
              <h3 className="font-bold text-lg">Legacy of excellence</h3>
              <Plus size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Banner = () => (
  <section className="max-w-7xl mx-auto px-8 mb-20">
    <div className="bg-[#4A5D6B] rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-white">
      <div className="relative z-10 max-w-xl">
        <h2 className="text-4xl font-bold leading-tight mb-8">
          When We Create Furniture, We Strive For The Finest Quality.
        </h2>
        <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition">
          See Products
        </button>
      </div>
      <div className="absolute right-0 top-0 h-full w-1/2 hidden md:block">
         <img 
            src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800" 
            className="w-full h-full object-cover mix-blend-overlay opacity-50"
            alt="Banner bg"
         />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-black text-white py-16 px-8 rounded-t-[3rem] mt-auto">
    <div className="max-w-4xl mx-auto text-center mb-16">
      <h2 className="text-3xl font-bold mb-6">Subscribe to our newsletter and grab 30% OFF</h2>
      <div className="flex max-w-md mx-auto bg-white/10 rounded-full p-2 backdrop-blur-sm border border-white/20">
        <input 
          type="email" 
          placeholder="Your email..." 
          className="bg-transparent border-none outline-none text-white px-4 flex-1 placeholder-gray-400"
        />
        <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-gray-800">
          Subscribe
        </button>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start text-sm text-gray-400 border-t border-gray-800 pt-8">
       <div className="space-y-2 mb-8 md:mb-0">
         <h4 className="text-white font-bold mb-4">Service</h4>
         <p>Legal Notice</p>
         <p>Data Protection</p>
       </div>
       <div className="space-y-2 mb-8 md:mb-0">
         <h4 className="text-white font-bold mb-4">Newsletter</h4>
         <p>Enter Email Address</p>
         <p>Sign Up</p>
       </div>
       <div className="flex items-center gap-2 text-white text-xl font-bold">
         <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-black text-xs">M</div>
         Modulive
       </div>
       <div className="space-y-2">
         <h4 className="text-white font-bold mb-4">Connect</h4>
         <p>Instagram</p>
         <p>Facebook</p>
       </div>
    </div>
  </footer>
);

// --- Main App Component ---
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Stats />
      <ProductSection />
      <Features />
      <Banner />
      <Footer />
    </div>
  );
}

export default App;