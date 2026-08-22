import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Program } from '../../data/programs';
import { motion } from 'framer-motion';

export function ProgramCard({ program, index }: { program: Program; index: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
    >
      <div className="mb-4">
        <span className="inline-block px-3 py-1 bg-primary-50 text-primary-700 text-xs font-semibold rounded-full mb-3">
          {program.domain}
        </span>
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
          {program.title}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2 min-h-[40px]">
          {program.description}
        </p>
      </div>

      <div className="mt-auto pt-4 border-t border-gray-100">
        <ul className="space-y-2 mb-6">
          {program.features.slice(0, 3).map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
              <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <Link
          to={`/apply?track=${program.id}`}
          className="inline-flex items-center justify-center w-full bg-gray-50 text-gray-900 hover:bg-primary-600 hover:text-white font-medium py-2.5 px-4 rounded-xl transition-colors group/btn gap-2"
        >
          Select Track
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
