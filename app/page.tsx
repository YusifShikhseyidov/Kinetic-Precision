'use client';

import WireframeHero from '@/components/WireframeHero';
import BuildingAssembly from '@/components/BuildingAssembly';
import Dashboard from '@/components/Dashboard';
import { motion } from 'motion/react';
import { ArrowDown, Cpu, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0A0F1E]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 border border-[#00F2FF] flex items-center justify-center">
              <div className="w-4 h-4 bg-[#00F2FF]" />
            </div>
            <span className="font-display font-bold text-xl tracking-tighter">KINETIC<span className="text-[#00F2FF]">PRECISION</span></span>
          </div>
          <nav className="hidden md:flex gap-8 font-mono text-xs tracking-widest text-slate-400">
            <a href="#" className="hover:text-[#00F2FF] transition-colors">PROJECTS</a>
            <a href="#" className="hover:text-[#00F2FF] transition-colors">SCHEMATICS</a>
            <a href="#" className="hover:text-[#00F2FF] transition-colors">DATA</a>
            <a href="#" className="hover:text-[#00F2FF] transition-colors">CONTACT</a>
          </nav>
          <button className="px-6 py-2 border border-[#00F2FF] text-[#00F2FF] font-mono text-xs hover:bg-[#00F2FF] hover:text-[#0A0F1E] transition-all">
            INITIATE_PROJECT
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <WireframeHero />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-3 py-1 border border-[#00F2FF]/30 rounded-full mb-6"
            >
              <div className="w-2 h-2 bg-[#00F2FF] rounded-full animate-pulse" />
              <span className="font-mono text-xs text-[#00F2FF] tracking-widest">SYSTEM ONLINE</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-display text-6xl md:text-8xl font-bold leading-none mb-6"
            >
              ALGORITHMIC <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F2FF] to-white/50">PRECISION</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-mono text-slate-400 max-w-md mb-8 leading-relaxed"
            >
              We engineer future-proof infrastructure using kinetic data modeling and automated construction schematics.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-4"
            >
              <button className="bg-[#00F2FF] text-[#0A0F1E] px-8 py-4 font-bold tracking-wide hover:bg-white transition-colors">
                VIEW BLUEPRINT
              </button>
              <button className="border border-slate-700 px-8 py-4 font-mono text-sm hover:border-[#00F2FF] transition-colors">
                ACCESS DATA
              </button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#00F2FF]/50"
        >
          <span className="font-mono text-[10px] tracking-[0.2em]">SCROLL TO ASSEMBLE</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.div>
      </section>

      {/* Assembly Section */}
      <section className="py-32 border-t border-white/5 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00F2FF]/50 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <BuildingAssembly />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                KINETIC <span className="text-[#00F2FF]">ASSEMBLY</span>
              </h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Our proprietary construction algorithms visualize every beam, bolt, and panel before ground is broken. Watch as the structure assembles itself through our predictive modeling engine.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: Cpu, title: "Automated Logic", desc: "AI-driven structural integrity verification." },
                  { icon: Zap, title: "Real-time Rendering", desc: "Instant visualization of architectural changes." },
                  { icon: ShieldCheck, title: "Safety Protocol", desc: "Predictive hazard mitigation systems." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="w-12 h-12 border border-slate-800 flex items-center justify-center group-hover:border-[#00F2FF] transition-colors">
                      <item.icon className="w-5 h-5 text-slate-400 group-hover:text-[#00F2FF]" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg">{item.title}</h3>
                      <p className="font-mono text-xs text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Dashboard Section */}
      <section className="py-32 bg-[#050810] relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#00F2FF 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
        />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-2">LIVE PROJECT <span className="text-[#00F2FF]">DATA</span></h2>
              <p className="font-mono text-slate-400">REAL-TIME TELEMETRY FROM ACTIVE SITES</p>
            </div>
            <div className="flex items-center gap-2 text-[#00F2FF] font-mono text-xs border border-[#00F2FF]/30 px-3 py-1 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00F2FF] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00F2FF]"></span>
              </span>
              LIVE FEED ACTIVE
            </div>
          </div>
          
          <Dashboard />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-20 bg-[#020408]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 border border-[#00F2FF] flex items-center justify-center">
                <div className="w-3 h-3 bg-[#00F2FF]" />
              </div>
              <span className="font-display font-bold text-lg tracking-tighter">KINETIC<span className="text-[#00F2FF]">PRECISION</span></span>
            </div>
            <p className="font-mono text-slate-500 text-sm max-w-sm">
              Redefining the skyline through algorithmic precision and digital craftsmanship. The future is built on code.
            </p>
          </div>
          
          <div>
            <h4 className="font-mono text-white text-xs uppercase tracking-widest mb-6">Sitemap</h4>
            <ul className="space-y-4 font-mono text-sm text-slate-500">
              <li><a href="#" className="hover:text-[#00F2FF]">Projects</a></li>
              <li><a href="#" className="hover:text-[#00F2FF]">Technology</a></li>
              <li><a href="#" className="hover:text-[#00F2FF]">Careers</a></li>
              <li><a href="#" className="hover:text-[#00F2FF]">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-mono text-white text-xs uppercase tracking-widest mb-6">Legal</h4>
            <ul className="space-y-4 font-mono text-sm text-slate-500">
              <li><a href="#" className="hover:text-[#00F2FF]">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#00F2FF]">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#00F2FF]">Security</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex justify-between items-center font-mono text-xs text-slate-600">
          <p>© 2026 KINETIC PRECISION INC.</p>
          <p>SYSTEM STATUS: NOMINAL</p>
        </div>
      </footer>
    </main>
  );
}
