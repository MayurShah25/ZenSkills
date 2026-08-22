import { Check, Zap } from 'lucide-react';
import type { DurationPlan } from '../../data/durations';
import type { PricingTier } from '../../data/programs';
import { motion } from 'framer-motion';

export function DurationCard({ 
  plan, 
  selectedTrack, 
  pricingTier, 
  index 
}: { 
  plan: DurationPlan; 
  selectedTrack: string | null; 
  pricingTier: PricingTier;
  index: number;
}) {
  const isPopular = plan.weeks === 6 || plan.weeks === 12;
  const currentPrice = plan.prices[pricingTier];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className={`relative bg-white rounded-3xl p-6 sm:p-8 border-2 transition-all hover:shadow-2xl flex flex-col h-full ${
        isPopular ? 'border-primary-500 shadow-xl shadow-primary-500/10' : 'border-gray-100 hover:border-primary-200'
      }`}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
          <Zap className="w-3 h-3 fill-current" /> Most Popular
        </div>
      )}

      <div className="text-center mb-6 pt-2">
        <h3 className="text-xl font-bold text-gray-900">{plan.title}</h3>
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="text-gray-400 line-through text-lg">₹{currentPrice.originalPrice}</span>
          <span className="text-4xl font-extrabold text-gray-900">₹{currentPrice.price}</span>
        </div>
      </div>

      <ul className="space-y-4 mb-8 flex-grow">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-gray-600">
            <Check className="w-5 h-5 text-primary-500 shrink-0" />
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href={plan.paymentLink}
        className={`block w-full py-3.5 px-6 rounded-xl text-center font-bold transition-all ${
          isPopular 
            ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50' 
            : 'bg-gray-900 text-white hover:bg-gray-800'
        }`}
      >
        Register Now
      </a>
      
      {selectedTrack && (
        <p className="text-center text-xs text-gray-400 mt-4">
          Applying for: <span className="font-semibold text-gray-600">{selectedTrack}</span>
        </p>
      )}
    </motion.div>
  );
}
