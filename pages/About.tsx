import React from 'react';
import { Target, Eye, Globe } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Ruthiv tech.design</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            We are architects of the digital future, bridging the gap between complex technology and human-centric design.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div>
               <h2 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h2>
               <p className="text-slate-600 mb-4 leading-relaxed">
                 Founded by a team of passionate engineers and designers, Ruthiv tech.design has grown into a premier international software development firm. We specialize in building robust digital ecosystems that empower businesses to thrive in a competitive global market.
               </p>
               <p className="text-slate-600 mb-6 leading-relaxed">
                 Our approach is simple: we listen, we strategize, and we execute with precision. Whether it's a startup looking for an MVP or an enterprise seeking digital transformation, we bring the same level of dedication and technical expertise to every project.
               </p>
               <div className="grid grid-cols-2 gap-6 mt-8">
                 <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-primary">
                   <span className="block text-3xl font-bold text-slate-900 mb-1">50+</span>
                   <span className="text-sm text-slate-500">Global Projects</span>
                 </div>
                 <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-primary">
                   <span className="block text-3xl font-bold text-slate-900 mb-1">98%</span>
                   <span className="text-sm text-slate-500">Client Retention</span>
                 </div>
               </div>
             </div>
             <div className="relative">
               <img
                 src="https://picsum.photos/600/600?random=1"
                 alt="Our Office Team"
                 className="rounded-2xl shadow-2xl w-full object-cover h-[500px]"
               />
               <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
                 <p className="font-semibold text-slate-800">"Innovation distinguishes between a leader and a follower."</p>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
               <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6">
                 <Target size={32} />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">Our Mission</h3>
               <p className="text-slate-600">
                 To deliver high-quality, scalable, and secure software solutions that solve real-world problems and drive business value for our clients globally.
               </p>
             </div>
             <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
               <div className="w-14 h-14 bg-sky-100 text-sky-600 rounded-lg flex items-center justify-center mb-6">
                 <Eye size={32} />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">Our Vision</h3>
               <p className="text-slate-600">
                 To be the most trusted global partner for digital innovation, setting new standards in software engineering and user experience design.
               </p>
             </div>
             <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
               <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mb-6">
                 <Globe size={32} />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">Global Reach</h3>
               <p className="text-slate-600">
                 We operate without borders. Our diverse team collaborates across time zones to bring the best diverse perspectives to your product.
               </p>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;