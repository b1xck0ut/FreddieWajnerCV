import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
  delay?: number; // Kept for backward compatibility if needed, though viewport handles timing now
}

export const Section: React.FC<SectionProps> = ({ title, children, icon, className = '' }) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
      className={`mb-12 print:mb-6 print-break-inside-avoid ${className}`}
    >
      <div className="flex items-center gap-4 mb-6 border-b border-slate-200 pb-3 print:border-slate-300">
        {icon && (
          <div className="p-2.5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl text-white shadow-lg shadow-blue-500/20 print:hidden">
            {icon}
          </div>
        )}
        <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight print:text-black uppercase print:text-lg">
          {title}
        </h2>
      </div>
      <div className="text-sm md:text-base text-slate-600">
        {children}
      </div>
    </motion.section>
  );
};