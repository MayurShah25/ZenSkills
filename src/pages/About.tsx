import { CheckCircle2 } from 'lucide-react';

export function About() {
  const values = [
    { title: 'Innovation', desc: 'Staying ahead of tech trends to bring you the best curriculum.' },
    { title: 'Excellence', desc: 'Committed to high-quality education and mentorship.' },
    { title: 'Empowerment', desc: 'Equipping students with skills to build their own futures.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">About ZEN.Skills</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We are on a mission to bridge the gap between academic education and industry expectations by providing world-class, hands-on technical training.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Founded with a vision to democratize tech education, ZEN.Skills started as a small initiative to help college students build real-world projects. Today, we've grown into a comprehensive platform offering over 30 specialized tracks.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We believe that practical experience is the key to mastering any technology. That's why our programs focus heavily on project-based learning, guided by industry veterans.
              </p>
            </div>
            <div className="bg-primary-50 rounded-3xl p-8 relative">
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 relative z-10">Why We Do It</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  'To solve the tech talent shortage',
                  'To provide affordable, premium education',
                  'To foster a community of builders',
                  'To help students land their dream jobs'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-primary-500" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-gray-800 border border-gray-700">
                <h3 className="text-xl font-bold mb-3 text-primary-400">{value.title}</h3>
                <p className="text-gray-400">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
