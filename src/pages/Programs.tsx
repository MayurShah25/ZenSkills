import { useState, useMemo } from 'react';
import { programs, type Domain } from '../data/programs';
import { ProgramCard } from '../components/ui/ProgramCard';

const domains: Domain[] = [
  'Data & Analytics',
  'Development',
  'Cloud & DevOps',
  'Cybersecurity',
  'Mobile Development',
  'Design',
  'Emerging Tech',
  'Mechanical',
  'Civil'
];

export function Programs() {
  const [activeDomain, setActiveDomain] = useState<Domain | 'All'>('All');

  const filteredPrograms = useMemo(() => {
    if (activeDomain === 'All') return programs;
    return programs.filter(p => p.domain === activeDomain);
  }, [activeDomain]);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">Explore Our Programs</h1>
          <p className="text-xl text-gray-600">
            Choose from 31 specialized tracks designed to make you industry-ready.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveDomain('All')}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
              activeDomain === 'All' 
                ? 'bg-gray-900 text-white shadow-md' 
                : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            All Tracks
          </button>
          {domains.map((domain) => (
            <button
              key={domain}
              onClick={() => setActiveDomain(domain)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeDomain === domain 
                  ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPrograms.map((program, index) => (
            <ProgramCard key={program.id} program={program} index={index} />
          ))}
        </div>
        
        {filteredPrograms.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No programs found for this category.
          </div>
        )}
      </div>
    </div>
  );
}
