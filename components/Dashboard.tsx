'use client';

import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';

const StatCard = ({ label, value, unit, delay }: { label: string, value: number, unit: string, delay: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const stepTime = duration / steps;
      let current = 0;
      const increment = value / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(current);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="border border-[#00F2FF]/20 bg-[#0A0F1E]/80 backdrop-blur-sm p-6 relative group hover:border-[#00F2FF]/50 transition-colors"
    >
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00F2FF]" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#00F2FF]" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#00F2FF]" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#00F2FF]" />
      
      <h3 className="font-mono text-slate-400 text-xs uppercase tracking-widest mb-2">{label}</h3>
      <div className="flex items-baseline gap-2">
        <span className="font-display text-4xl font-bold text-white">
          {count.toLocaleString(undefined, { maximumFractionDigits: 0 })}
        </span>
        <span className="font-mono text-[#00F2FF] text-sm">{unit}</span>
      </div>
      
      <div className="w-full h-[1px] bg-slate-800 mt-4 overflow-hidden">
        <motion.div 
          className="h-full bg-[#00F2FF]"
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          transition={{ delay: delay + 0.5, duration: 1.5 }}
        />
      </div>
    </motion.div>
  );
};

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard label="Sq Ft Under Construction" value={1250000} unit="SQ.FT" delay={0.1} />
      <StatCard label="Precision Tolerance" value={99} unit="%" delay={0.2} />
      <StatCard label="Safety Hours" value={4520} unit="HRS" delay={0.3} />
      <StatCard label="Active Sensors" value={842} unit="NODES" delay={0.4} />
    </div>
  );
}
