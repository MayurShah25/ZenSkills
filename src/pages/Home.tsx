import { Link } from 'react-router-dom';
import { ArrowRight, Code, Shield, Cloud, Smartphone, MonitorPlay, Users, Briefcase, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

export function Home() {
  const stats = [
    { label: 'Students Trained', value: '10,000+', icon: Users },
    { label: 'Industry Projects', value: '50+', icon: Briefcase },
    { label: 'Placement Rate', value: '94%', icon: GraduationCap },
  ];

  const features = [
    { title: 'Project-Based Learning', description: 'Build real-world applications that solve actual industry problems.', icon: Code },
    { title: 'Expert Mentorship', description: 'Learn directly from professionals working in top tech companies.', icon: Users },
    { title: 'Career Support', description: 'Resume building, mock interviews, and direct placement assistance.', icon: Briefcase },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-gray-50 -z-10" />
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-primary-100/50 rounded-full blur-3xl -z-10 opacity-50" />

        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1.5 px-4 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm mb-6 border border-primary-200">
                🚀 Elevate Your Tech Career
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-8">
                Master Skills That <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-teal-500">
                  Matter Today
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                Join ZENSkills intensive internship programs. Get hands-on experience, build a stellar portfolio, and launch your dream career in tech.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/programs"
                  className="w-full sm:w-auto px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold text-lg hover:bg-primary-700 transition-all hover:shadow-xl hover:shadow-primary-500/30 flex items-center justify-center gap-2"
                >
                  Explore Programs
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/about"
                  className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all hover:border-gray-300"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-y border-gray-100 relative z-10 -mt-16 mx-4 md:mx-auto md:max-w-6xl rounded-2xl shadow-xl shadow-gray-200/50">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="flex flex-col items-center pt-6 md:pt-0 first:pt-0">
                  <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-4xl font-black text-gray-900 mb-2">{stat.value}</h3>
                  <p className="text-gray-500 font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose ZENSkills?</h2>
            <p className="text-gray-600 text-lg">We bridge the gap between academic learning and industry expectations.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-teal-400 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-primary-500/20">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Domains Highlight */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Learn What Industry Needs</h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {[
              { name: 'Web Dev', icon: Code },
              { name: 'Data Science', icon: MonitorPlay },
              { name: 'Cloud & DevOps', icon: Cloud },
              { name: 'Mobile Apps', icon: Smartphone },
              { name: 'Cybersecurity', icon: Shield },
            ].map((domain, i) => (
              <div key={i} className="flex items-center gap-2 px-6 py-3 bg-gray-50 border border-gray-200 rounded-full text-gray-700 font-medium hover:bg-primary-50 hover:border-primary-200 hover:text-primary-700 transition-colors cursor-pointer">
                <domain.icon className="w-4 h-4" />
                {domain.name}
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link to="/programs" className="text-primary-600 font-semibold hover:text-primary-700 inline-flex items-center gap-2">
              View all 31 tracks <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
