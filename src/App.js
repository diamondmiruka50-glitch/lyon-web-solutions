import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Smartphone, Car, MessageCircle } from 'lucide-react';

export default function LyonWebSolutions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white overflow-hidden">
      <section className="relative px-8 py-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center relative z-10"
        >
          <div className="inline-block px-4 py-2 rounded-full border border-slate-700 bg-slate-900/60 backdrop-blur mb-6 text-sm text-slate-300">
            Professional Web Developer
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight bg-gradient-to-r from-white via-slate-300 to-slate-500 bg-clip-text text-transparent">
            Lyon Web Solutions
          </h1>

          <p className="text-2xl md:text-3xl text-slate-200 max-w-3xl mx-auto mb-8 font-light">
            Websites That Grow Your Business
          </p>

          <p className="text-base text-slate-400 max-w-2xl mx-auto mb-10">
            Professional mobile-friendly websites for businesses, car dealerships,
            restaurants, salons, and growing brands.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <button className="bg-white text-black rounded-2xl px-8 py-4 text-lg font-semibold shadow-2xl hover:scale-105 hover:opacity-90 transition duration-300">
              View My Work
            </button>

            <button className="border border-slate-500 bg-slate-900/40 backdrop-blur rounded-2xl px-8 py-4 text-lg font-semibold hover:bg-white hover:text-black transition duration-300 hover:scale-105">
              Get a Quote
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="bg-slate-900/50 backdrop-blur border border-slate-800 rounded-3xl p-6">
              <h3 className="text-4xl font-bold mb-2">20+</h3>
              <p className="text-slate-400">Modern Designs Created</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur border border-slate-800 rounded-3xl p-6">
              <h3 className="text-4xl font-bold mb-2">100%</h3>
              <p className="text-slate-400">Mobile Responsive</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur border border-slate-800 rounded-3xl p-6">
              <h3 className="text-4xl font-bold mb-2">24/7</h3>
              <p className="text-slate-400">Client Support</p>
            </div>
          </div>
        </motion.div>

        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/20 blur-3xl rounded-full"></div>
      </section>

      <section className="px-8 py-20 max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        <div className="rounded-3xl shadow-2xl bg-slate-900/60 backdrop-blur border border-slate-800 hover:-translate-y-3 hover:border-slate-600 transition duration-300">
          <div className="p-6">
            <Globe className="mb-4" />
            <h3 className="text-xl font-semibold mb-2">Business Websites</h3>
            <p className="text-slate-400">
              Modern websites built to attract customers and improve your online presence.
            </p>
          </div>
        </div>

        <div className="rounded-2xl shadow-xl bg-slate-900 border border-slate-800">
          <div className="p-6">
            <Car className="mb-4" />
            <h3 className="text-xl font-semibold mb-2">Car Dealership Sites</h3>
            <p className="text-slate-400">
              Inventory displays, pricing pages, inquiry forms, and dealership branding.
            </p>
          </div>
        </div>

        <div className="rounded-2xl shadow-xl bg-slate-900 border border-slate-800">
          <div className="p-6">
            <Smartphone className="mb-4" />
            <h3 className="text-xl font-semibold mb-2">Mobile Optimization</h3>
            <p className="text-slate-400">
              Responsive designs that look great on phones, tablets, and desktops.
            </p>
          </div>
        </div>
      </section>

      <section className="px-8 py-24 max-w-5xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-black mb-6">Let’s Build Your Website</h2>

        <p className="text-slate-400 mb-8">
          Ready to grow your business online? Contact Lyon Web Solutions today.
        </p>

        <button className="bg-gradient-to-r from-white to-slate-300 text-black rounded-2xl px-10 py-5 text-lg font-bold flex items-center gap-2 mx-auto hover:scale-105 transition duration-300 shadow-2xl">
          <MessageCircle size={20} /> Contact on WhatsApp
        </button>
      </section>
    </div>
  );
}
