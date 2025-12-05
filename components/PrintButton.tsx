import React from 'react';
import { Printer } from 'lucide-react';
import { motion } from 'framer-motion';

export const PrintButton: React.FC = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
      whileTap={{ scale: 0.9 }}
      onClick={handlePrint}
      className="fixed bottom-8 right-8 bg-blue-600 text-white p-4 rounded-full shadow-xl z-50 hover:bg-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-300/50 no-print flex items-center justify-center group"
      aria-label="Print CV"
    >
      <Printer size={24} />
      <span className="absolute right-full mr-4 bg-slate-800 text-white text-xs font-medium py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 whitespace-nowrap shadow-lg">
        Save as PDF / Print
      </span>
    </motion.button>
  );
};