'use client';

import { motion } from 'motion/react';

export default function BuildingAssembly() {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (i: number) => {
      const delay = 1 + i * 0.5;
      return {
        pathLength: 1,
        opacity: 1,
        transition: {
          pathLength: { delay, type: "spring", duration: 1.5, bounce: 0 } as const,
          opacity: { delay, duration: 0.01 }
        }
      };
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto aspect-square">
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 600 600"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="stroke-[#00F2FF] stroke-[2px] fill-transparent"
      >
        {/* Foundation Grid */}
        <motion.path
          d="M100,500 L500,500 L550,450 L150,450 Z"
          variants={draw}
          custom={0}
          className="stroke-[1px] opacity-50"
        />
        <motion.path
          d="M150,450 L150,150"
          variants={draw}
          custom={1}
        />
        <motion.path
          d="M550,450 L550,150"
          variants={draw}
          custom={1}
        />
        <motion.path
          d="M150,150 L550,150"
          variants={draw}
          custom={2}
        />
        
        {/* Internal Structure */}
        <motion.path
          d="M250,450 L250,150"
          variants={draw}
          custom={3}
          className="stroke-dashed"
          strokeDasharray="10 5"
        />
        <motion.path
          d="M450,450 L450,150"
          variants={draw}
          custom={3}
          className="stroke-dashed"
          strokeDasharray="10 5"
        />
        
        {/* Cross Bracing */}
        <motion.path
          d="M150,450 L250,300"
          variants={draw}
          custom={4}
        />
        <motion.path
          d="M250,300 L150,150"
          variants={draw}
          custom={4}
        />
        
        {/* Top Crane / Detail */}
        <motion.path
          d="M350,150 L350,50"
          variants={draw}
          custom={5}
        />
        <motion.path
          d="M300,50 L450,50"
          variants={draw}
          custom={6}
        />
        
        {/* Measurement Lines */}
        <motion.line
          x1="580" y1="450" x2="580" y2="150"
          className="stroke-slate-500 stroke-[1px]"
          variants={draw}
          custom={7}
        />
        <motion.text
          x="600" y="300"
          className="fill-slate-500 stroke-none text-xs font-mono"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 5 }}
        >
          300m
        </motion.text>
      </motion.svg>
      
      {/* Overlay Labels */}
      <motion.div 
        className="absolute top-10 left-10 font-mono text-xs text-[#00F2FF]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        SECTOR_04 // ASSEMBLING
      </motion.div>
    </div>
  );
}
