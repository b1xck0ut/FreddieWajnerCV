import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, User, Star, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';
import { Header } from './components/Header';
import { Section } from './components/Section';
import { PrintButton } from './components/PrintButton';
import { 
  PROFILE_TEXT, 
  EDUCATION_HISTORY, 
  EMPLOYMENT_HISTORY, 
  SKILLS, 
  INTERESTS, 
  AVAILABILITY_TEXT,
  HOLIDAYS 
} from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-100 print:bg-white relative">
      {/* Background Pattern (Screen Only) */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none print:hidden" 
           style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>

      <PrintButton />
      
      <div className="relative z-10 flex justify-center items-start py-8 px-4 print:p-0">
        <motion.main 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-[210mm] min-h-[297mm] bg-white shadow-2xl rounded-2xl overflow-hidden print:shadow-none print:rounded-none print:w-full print:max-w-none"
        >
          <Header />

          <div className="p-8 md:p-16 print:p-8 space-y-10">
            
            {/* Personal Profile */}
            <Section title="Personal Profile" icon={<User size={20} />}>
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 print:bg-transparent print:p-0 print:border-none">
                 <p className="text-slate-700 leading-relaxed text-lg print:text-black">
                   {PROFILE_TEXT}
                 </p>
              </div>
            </Section>

            {/* Experience & Education Grid */}
            <div className="grid grid-cols-1 gap-12 print:block print:space-y-8">
              
               {/* Education */}
               <Section title="Education" icon={<GraduationCap size={20} />}>
                 <div className="space-y-4">
                   {EDUCATION_HISTORY.map((edu, idx) => (
                     <motion.div 
                        key={idx}
                        whileHover={{ y: -4, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 transition-colors print:shadow-none print:border-0 print:border-l-2 print:border-slate-200 print:rounded-none print:pl-4 print:p-0 print:mb-4"
                     >
                       <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                         <h3 className="font-bold text-slate-800 text-lg">{edu.institution}</h3>
                         <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wide print:bg-transparent print:p-0 print:text-slate-500">
                           {edu.period}
                         </span>
                       </div>
                       <div className="text-slate-600">{edu.details}</div>
                     </motion.div>
                   ))}
                 </div>
               </Section>

               {/* Employment */}
               <Section title="Employment History" icon={<Briefcase size={20} />}>
                 <div className="space-y-4">
                   {EMPLOYMENT_HISTORY.map((job, idx) => (
                     <motion.div 
                        key={idx}
                        whileHover={{ y: -4, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-300 transition-colors print:shadow-none print:border-0 print:border-l-2 print:border-slate-200 print:rounded-none print:pl-4 print:p-0"
                     >
                       <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                         <h3 className="font-bold text-slate-800 text-lg">{job.company}</h3>
                         <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wide print:bg-transparent print:p-0 print:text-slate-500">
                           {job.period}
                         </span>
                       </div>
                       <div className="text-slate-800 font-medium mb-2 flex items-center gap-2">
                          <span className="print:hidden"><ChevronRight size={14} className="text-indigo-500" /></span>
                          {job.role}
                       </div>
                       <div className="text-slate-600 pl-6 print:pl-0">{job.details}</div>
                     </motion.div>
                   ))}
                 </div>
               </Section>
            </div>

            <hr className="border-slate-100 my-8 print:border-slate-200" />

            {/* Key Skills */}
            <Section title="Key Skills" icon={<CheckCircle2 size={20} />}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {SKILLS.map((skill, idx) => (
                  <motion.div 
                    key={idx} 
                    whileHover={{ scale: 1.03, backgroundColor: "#f8fafc" }}
                    className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-md transition-all print:border-none print:p-0 print:shadow-none print:bg-transparent"
                  >
                    <div className="mt-0.5 text-blue-500 print:hidden">
                      <CheckCircle2 size={18} />
                    </div>
                    <div>
                      <strong className="block text-slate-800 font-bold mb-0.5">{skill.name}</strong>
                      <span className="text-slate-500 text-sm">{skill.description}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 print:block print:space-y-8">
                {/* Interests */}
                <Section title="Interests" icon={<Star size={20} />}>
                   <div className="space-y-6">
                     {INTERESTS.map((interest, idx) => (
                       <div key={idx}>
                          <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2 text-lg">
                             <span className="text-amber-400 print:hidden"><Star size={16} fill="currentColor" /></span>
                             {interest.title}
                          </h3>
                          <p className="text-slate-600 leading-relaxed text-sm">
                            {interest.description}
                          </p>
                       </div>
                     ))}
                   </div>
                </Section>

                {/* Availability */}
                <Section title="Availability" icon={<Calendar size={20} />}>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-6 h-full print:bg-transparent print:border-none print:p-0">
                      <p className="text-slate-700 font-medium mb-6 leading-relaxed">
                        {AVAILABILITY_TEXT}
                      </p>
                      
                      <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-blue-100/50 print:bg-transparent print:p-0 print:border-none">
                         <h4 className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-3 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse print:hidden"></span>
                            Pre-booked Holidays
                         </h4>
                         <ul className="space-y-2">
                           {HOLIDAYS.map((holiday, idx) => (
                             <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium text-sm">
                               <Calendar size={14} className="text-slate-400 print:hidden" />
                               {holiday}
                             </li>
                           ))}
                         </ul>
                      </div>
                  </div>
                </Section>
            </div>

            <div className="text-center pt-8 text-slate-400 italic text-sm font-light print:pt-4">
              References available upon request
            </div>

          </div>
        </motion.main>
      </div>
    </div>
  );
};

export default App;