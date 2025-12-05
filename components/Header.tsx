import React from 'react';
import { motion } from 'framer-motion';
import { CONTACT_INFO } from '../constants';

export const Header: React.FC = () => {
  return (
    <header className="relative bg-slate-900 text-white p-10 md:p-16 overflow-hidden print:p-0 print:bg-white print:text-black">
        {/* Animated Background Elements (Screen Only) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none print:hidden">
            <motion.div 
                animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                    x: [0, 50, 0] 
                }}
                transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
                className="absolute -top-20 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl mix-blend-screen" 
            />
            <motion.div 
                animate={{ 
                    scale: [1, 1.5, 1],
                    rotate: [0, -45, 0],
                    y: [0, -50, 0] 
                }}
                transition={{ duration: 15, repeat: Infinity, repeatType: "reverse", delay: 2 }}
                className="absolute -bottom-32 -left-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl mix-blend-screen" 
            />
             <motion.div 
                animate={{ 
                    opacity: [0.1, 0.3, 0.1],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_transparent_0%,_#0f172a_100%)]" 
            />
        </div>

        <div className="relative z-10 max-w-4xl">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-slate-400 print:text-black print:text-4xl print:mb-2 print:bg-none print:text-slate-900">
                    Freddie James Wajner
                </h1>
            </motion.div>

            <motion.div 
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1, delayChildren: 0.3 }
                    }
                }}
                className="flex flex-wrap gap-3 text-sm font-medium print:grid print:grid-cols-2 print:gap-1 print:text-slate-600"
            >
                {CONTACT_INFO.map((item, index) => {
                    const Icon = item.icon;
                    const content = (
                        <>
                            <Icon size={16} className="text-blue-400 print:text-slate-800" />
                            <span className="text-slate-200 print:text-slate-700">{item.text}</span>
                        </>
                    );

                    const classes = `flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all ${!item.href ? 'cursor-default' : 'cursor-pointer'} print:bg-transparent print:border-none print:p-0 print:block`;

                    return (
                        <motion.div 
                            key={index}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0 }
                            }}
                        >
                             {item.href ? (
                                <motion.a 
                                    href={item.href} 
                                    className={classes}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    {content}
                                </motion.a>
                            ) : (
                                <div className={classes}>
                                    {content}
                                </div>
                            )}
                        </motion.div>
                    );
                })}
            </motion.div>
        </div>
    </header>
  );
};