/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { User, ShoppingCart } from 'lucide-react';
import PizzaModel from './PizzaModel';

export default function App() {
  const [quantities, setQuantities] = useState([1, 1, 1]);
  const containerRef = useRef(null);

  const updateQuantity = (index: number, delta: number) => {
    setQuantities(prev => {
      const newQ = [...prev];
      newQ[index] = Math.max(1, newQ[index] + delta);
      return newQ;
    });
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-[#f5f4ef] flex flex-col relative overflow-visible">
      {/* Pizza - Fixed full-screen canvas, model moves inside */}
      <PizzaModel />

      {/* Hidden pixel-perfect landing targets */}
      <div id="pizza-target" style={{ position: 'absolute', left: 697, top: 1764, width: 1, height: 1, pointerEvents: 'none' }} />
      <div id="pizza-target-3" style={{ position: 'absolute', left: 500, top: 2738, width: 1, height: 1, pointerEvents: 'none' }} />

      {/* Navigation Bar */}
      <nav className="absolute top-0 left-0 w-full z-50 px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand */}
          <div className="text-2xl lg:text-3xl font-black text-gray-900 uppercase tracking-tighter shrink-0">
            Pizza<span className="text-red-600">Maestro</span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex flex-1 justify-end items-center pr-8 lg:pr-12 gap-8">
            <a href="#" className="text-gray-900 hover:text-red-600 font-bold uppercase tracking-wider text-sm transition-colors">Home</a>
            <a href="#" className="text-gray-900 hover:text-red-600 font-bold uppercase tracking-wider text-sm transition-colors">Menu</a>
            <a href="#" className="text-gray-900 hover:text-red-600 font-bold uppercase tracking-wider text-sm transition-colors">About Us</a>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 shrink-0">
            <button className="w-12 h-12 bg-white hover:bg-gray-50 rounded-full flex items-center justify-center shadow-md transition-colors text-gray-900">
              <User className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 bg-white hover:bg-gray-50 rounded-full flex items-center justify-center shadow-md transition-colors text-gray-900 relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white translate-x-1 -translate-y-1">
                2
              </span>
            </button>
          </div>
        </div>
      </nav>

      <section className="relative w-full h-screen overflow-visible">
        <img
          src="https://res.cloudinary.com/drufv7gh5/image/upload/v1777130305/b8f05e45-3f2d-4130-9c66-d77cb84d0610_schzxu.jpg"
          alt="Hero"
          className="w-full h-full object-cover object-top"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-start pt-20 md:pt-28 text-center px-4 z-20 pointer-events-none overflow-visible">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">
            Your <span className="text-red-500">delicious pizza</span><br />starts here!
          </h1>
          <p className="mt-4 text-xs md:text-sm lg:text-base text-white font-black uppercase tracking-[0.3em] drop-shadow-lg opacity-90 leading-relaxed">
            Handcrafted with passion<br />100% Organic Ingredients
          </p>
        </div>
      </section>

      <section className="w-full flex items-center justify-center pt-48 pb-20">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-start gap-12">
          <img
            src="https://res.cloudinary.com/drufv7gh5/image/upload/v1777115235/2835692e-81e6-4fd9-bd64-39b3ec589126-removebg-preview_nshjq9.png"
            alt="Additional Content"
            className="w-full max-w-xl h-auto object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight">
              A slice of <span className="text-red-600">perfection</span> in every bite!
            </h2>
            <p className="mt-6 text-base md:text-lg text-gray-700 leading-relaxed max-w-xl">
              We believe great pizza starts with simple, honest ingredients. From our 48-hour fermented dough to our vine-ripened tomato sauce and 100% whole-milk mozzarella, every element is chosen for flavor. We don’t just make dinner; we craft an experience that honors the art of the perfect pie.
            </p>
          </div>
        </div>
      </section>

      {/* Flat Cards Section */}
      <section className="relative w-full pb-24">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-60">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
              Your <span className="text-red-600">delicious pizza</span> starts from here!
            </h2>
            <p className="mt-4 text-base md:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
              Hot, fresh, and ready for pickup or delivery. Your perfect meal is just a click away.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Light mint green card */}
            <div className="bg-[#d4f5b5] p-6 lg:p-8 rounded-2xl flex flex-col min-h-[400px]">
              <div className="flex-1 flex items-end justify-center text-center pb-6">
                <h3 className="text-3xl lg:text-4xl font-black text-gray-900 leading-tight">Vegetable Pizza</h3>
              </div>
              <div className="flex flex-wrap sm:flex-nowrap md:flex-wrap xl:flex-nowrap items-center justify-center gap-2 xl:gap-4 w-full pt-8">
                <div className="flex items-center bg-white/60 rounded-full p-1 border border-white/40 shadow-sm shrink-0">
                  <button onClick={() => updateQuantity(0, -1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-900 font-bold hover:bg-gray-50 transition-colors shadow-sm text-lg">-</button>
                  <span className="w-8 text-center font-bold text-gray-900 text-lg">{quantities[0]}</span>
                  <button onClick={() => updateQuantity(0, 1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-900 font-bold hover:bg-gray-50 transition-colors shadow-sm text-lg">+</button>
                </div>
                <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold transition-colors shadow-md whitespace-nowrap shrink-0 w-full sm:w-auto md:w-full xl:w-auto">
                  Order Now
                </button>
              </div>
            </div>

            {/* Very light cream card */}
            <div className="bg-[#fcecd7] p-6 lg:p-8 rounded-2xl flex flex-col min-h-[400px]">
              <div className="flex-1 flex items-end justify-center text-center pb-6">
                <h3 className="text-3xl lg:text-4xl font-black text-gray-900 leading-tight">Mushroom Pizza</h3>
              </div>
              <div className="flex flex-wrap sm:flex-nowrap md:flex-wrap xl:flex-nowrap items-center justify-center gap-2 xl:gap-4 w-full pt-8">
                <div className="flex items-center bg-white/60 rounded-full p-1 border border-white/40 shadow-sm shrink-0">
                  <button onClick={() => updateQuantity(1, -1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-900 font-bold hover:bg-gray-50 transition-colors shadow-sm text-lg">-</button>
                  <span className="w-8 text-center font-bold text-gray-900 text-lg">{quantities[1]}</span>
                  <button onClick={() => updateQuantity(1, 1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-900 font-bold hover:bg-gray-50 transition-colors shadow-sm text-lg">+</button>
                </div>
                <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold transition-colors shadow-md whitespace-nowrap shrink-0 w-full sm:w-auto md:w-full xl:w-auto">
                  Order Now
                </button>
              </div>
            </div>

            {/* Light pale yellow card */}
            <div className="bg-[#ffefb8] p-6 lg:p-8 rounded-2xl flex flex-col min-h-[400px]">
              <div className="flex-1 flex items-end justify-center text-center pb-6">
                <h3 className="text-3xl lg:text-4xl font-black text-gray-900 leading-tight">Mix Veg Pizza</h3>
              </div>
              <div className="flex flex-wrap sm:flex-nowrap md:flex-wrap xl:flex-nowrap items-center justify-center gap-2 xl:gap-4 w-full pt-8">
                <div className="flex items-center bg-white/60 rounded-full p-1 border border-white/40 shadow-sm shrink-0">
                  <button onClick={() => updateQuantity(2, -1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-900 font-bold hover:bg-gray-50 transition-colors shadow-sm text-lg">-</button>
                  <span className="w-8 text-center font-bold text-gray-900 text-lg">{quantities[2]}</span>
                  <button onClick={() => updateQuantity(2, 1)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-gray-900 font-bold hover:bg-gray-50 transition-colors shadow-sm text-lg">+</button>
                </div>
                <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold transition-colors shadow-md whitespace-nowrap shrink-0 w-full sm:w-auto md:w-full xl:w-auto">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Image Section */}
      <section
        className="relative w-full bg-cover bg-center py-16 md:py-24"
        style={{ backgroundImage: "url('https://res.cloudinary.com/drufv7gh5/image/upload/v1777130305/b8f05e45-3f2d-4130-9c66-d77cb84d0610_schzxu.jpg')" }}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-start gap-12 w-full">
            <img
              src="https://res.cloudinary.com/drufv7gh5/image/upload/v1777122764/output-onlinetools_1_ujkm4v.png"
              alt="Pizza preparation"
              className="w-full max-w-lg object-contain shrink-0"
            />
            <div className="flex-1 text-left z-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-black leading-tight uppercase tracking-tight">
                meet <span className="text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]">the meastro behind</span> the magic!
              </h2>
              <p className="mt-6 text-lg md:text-xl text-black font-medium leading-relaxed max-w-2xl">
                Every great masterpiece has a creator. Behind our signature pies is a maestro dedicated to the ancient craft of pizza-making. With decades of experience and a deep respect for tradition, they transform simple flour and water into the gold standard of crusts. It’s not just cooking; it’s a performance you can taste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-24">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight capitalize">
              what our <span className="text-red-600">customer</span> saying
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Light mint green card */}
            <div className="bg-[#d4f5b5] p-8 rounded-2xl flex flex-col min-h-[300px] shadow-sm">
              <p className="text-gray-800 text-lg md:text-xl font-medium leading-relaxed italic flex-1">
                "The best pizza I've ever had! The crust is perfectly crispy and the toppings are so fresh. Highly recommended."
              </p>
              <div className="mt-8 font-bold text-gray-900 text-lg">- Sarah J.</div>
            </div>

            {/* Very light cream card */}
            <div className="bg-[#fcecd7] p-8 rounded-2xl flex flex-col min-h-[300px] shadow-sm">
              <p className="text-gray-800 text-lg md:text-xl font-medium leading-relaxed italic flex-1">
                "Absolutely delicious! Every bite is a burst of flavor. This is my go-to spot for pizza night with the family."
              </p>
              <div className="mt-8 font-bold text-gray-900 text-lg">- Mark T.</div>
            </div>

            {/* Light pale yellow card */}
            <div className="bg-[#ffefb8] p-8 rounded-2xl flex flex-col min-h-[300px] shadow-sm">
              <p className="text-gray-800 text-lg md:text-xl font-medium leading-relaxed italic flex-1">
                "A true masterpiece. You can really taste the quality of the ingredients. The mix veg pizza is phenomenal!"
              </p>
              <div className="mt-8 font-bold text-gray-900 text-lg">- Emily R.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="w-full bg-red-600 text-white pt-20 pb-10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Detail */}
            <div className="flex flex-col">
              <h3 className="text-3xl font-black mb-6 tracking-tight uppercase leading-none">
                Pizza<br />Maestro
              </h3>
              <p className="text-red-100 font-medium leading-relaxed">
                Baking the finest artisan pizzas with passon, tradition, and the freshest ingredients right in the heart of the city.
              </p>
            </div>

            {/* Location */}
            <div className="flex flex-col">
              <h4 className="text-xl font-bold mb-6 uppercase tracking-wider">Find Us</h4>
              <p className="text-red-100 font-medium leading-relaxed">
                123 Slice Avenue<br />
                Flavor Town, NY 10012<br />
                United States
              </p>
            </div>

            {/* Operating Hours */}
            <div className="flex flex-col">
              <h4 className="text-xl font-bold mb-6 uppercase tracking-wider">Hours</h4>
              <ul className="text-red-100 font-medium space-y-3">
                <li className="flex justify-between"><span>Mon - Thu</span> <span>11am - 10pm</span></li>
                <li className="flex justify-between"><span>Fri - Sat</span> <span>11am - 11pm</span></li>
                <li className="flex justify-between"><span>Sunday</span> <span>12pm - 9pm</span></li>
              </ul>
            </div>

            {/* Contact & Socials */}
            <div className="flex flex-col">
              <h4 className="text-xl font-bold mb-6 uppercase tracking-wider">Say Hello</h4>
              <ul className="text-red-100 font-medium space-y-3 mb-6">
                <li>(555) 123-4567</li>
                <li>hello@pizzamaestro.com</li>
              </ul>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 cursor-pointer transition-colors font-bold text-sm">IG</div>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 cursor-pointer transition-colors font-bold text-sm">FB</div>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/40 cursor-pointer transition-colors font-bold text-sm">X</div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-red-500/50 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-red-200 text-sm font-medium">© 2026 Pizza Maestro. All rights reserved.</p>
            <div className="flex gap-6 text-sm font-medium text-red-200">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
