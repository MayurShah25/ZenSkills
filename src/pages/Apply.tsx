import { useSearchParams } from 'react-router-dom';
import { durations } from '../data/durations';
import { programs } from '../data/programs';
import { DurationCard } from '../components/ui/DurationCard';

export function Apply() {
  const [searchParams] = useSearchParams();
  const trackId = searchParams.get('track');
  
  const selectedProgram = programs.find(p => p.id === trackId);
  const selectedTrackName = selectedProgram ? selectedProgram.title : null;
  const pricingTier = selectedProgram ? selectedProgram.tier : 'standard';

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm mb-4">
            Enrollment Open
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">Choose Your Duration</h1>
          <p className="text-xl text-gray-600">
            Select a plan that fits your schedule. {selectedTrackName ? `You are applying for the ${selectedTrackName} track.` : 'All plans include our core curriculum and certificate.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {durations.map((plan, index) => (
            <DurationCard 
              key={plan.id} 
              plan={plan} 
              selectedTrack={selectedTrackName} 
              pricingTier={pricingTier}
              index={index} 
            />
          ))}
        </div>

        <div className="mt-20 text-center max-w-2xl mx-auto bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Help Choosing?</h3>
          <p className="text-gray-600 mb-6">
            If you're unsure which duration is right for you, or if you have custom requirements for college credits, our team is here to guide you.
          </p>
          <a href="/contact" className="inline-flex font-semibold text-primary-600 hover:text-primary-700">
            Contact Academic Advisor &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
