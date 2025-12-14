import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Smartphone, Brain, Globe, CheckCircle, Monitor } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-primary text-white pt-24 pb-32 overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sky-200 text-sm font-semibold tracking-wide uppercase">
              Innovating Tomorrow
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8 leading-tight">
              Global Software & <br />
              <span className="bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent">
                AI Solutions Partner
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              We engineer scalable digital products for ambitious startups and global enterprises. From AI-driven analytics to intuitive mobile applications.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-sky-600 rounded-full font-semibold text-lg transition-all shadow-lg shadow-primary/25 flex items-center justify-center">
                Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/services" className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full font-semibold text-lg transition-all flex items-center justify-center">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges / Clients */}
      <section className="py-10 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm font-medium text-slate-400 uppercase tracking-widest mb-6">Trusted by innovators globally</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Placeholders for logos */}
             {['TechCorp', 'Innova', 'GlobalSys', 'FutureAI', 'DevOps Inc'].map((logo, i) => (
                <span key={i} className="text-xl md:text-2xl font-bold text-slate-600">{logo}</span>
             ))}
          </div>
        </div>
      </section>

      {/* Key Services Highlight */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Expertise</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We combine design thinking with technical excellence to deliver robust solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Brain size={40} />, title: "AI & ML Solutions", desc: "Predictive analytics, NLP chatbots, and intelligent automation integration." },
              { icon: <Smartphone size={40} />, title: "Mobile Development", desc: "Native iOS & Android apps built for performance and user retention." },
              { icon: <Monitor size={40} />, title: "Web Applications", desc: "Scalable, secure, and fast React/Next.js enterprise web platforms." },
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 group">
                <div className="w-16 h-16 bg-sky-50 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.desc}
                </p>
                <Link to="/services" className="text-primary font-medium inline-flex items-center hover:text-sky-700">
                  Learn more <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Product Teaser */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row items-center gap-16">
             <div className="lg:w-1/2">
                <div className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-6">Flagship Product</div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                  Digital Ticket Validation System
                </h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Revolutionize event management with our QR-based real-time validation ecosystem. Perfect for concerts, transit, and secure facility access.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Instant QR Code Scanning",
                    "Real-time Analytics Dashboard",
                    "Fraud Prevention Mechanisms",
                    "Offline Mode Support"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center text-slate-700">
                      <CheckCircle className="text-primary mr-3 h-5 w-5" /> {item}
                    </li>
                  ))}
                </ul>
                <Link to="/products" className="bg-slate-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors">
                  View Product Details
                </Link>
             </div>
             <div className="lg:w-1/2">
               <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-100 group">
                 <img
                   src="https://picsum.photos/800/600"
                   alt="Digital Ticket App Dashboard"
                   className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                   <div className="text-white">
                     <p className="font-semibold text-lg">Admin Dashboard View</p>
                     <p className="text-sm opacity-80">Real-time entry monitoring</p>
                   </div>
                 </div>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: "Ruthiv tech.design transformed our legacy system into a modern, cloud-native masterpiece. Their AI insights doubled our efficiency.", author: "Sarah Jenkins", role: "CTO, RetailFlow" },
              { quote: "The team's attention to UI/UX detail is unmatched. Our app engagement rates skyrocketed after the redesign.", author: "Michael Chen", role: "Product Manager, FoodFast" },
              { quote: "Reliable, scalable, and professional. They delivered our enterprise platform ahead of schedule with zero critical bugs.", author: "David Ross", role: "CEO, SecurePass" },
            ].map((t, i) => (
              <div key={i} className="bg-slate-800 p-8 rounded-xl border border-slate-700 relative">
                <div className="text-sky-500 text-6xl font-serif absolute top-4 left-4 opacity-20">"</div>
                <p className="text-slate-300 italic mb-6 relative z-10">{t.quote}</p>
                <div>
                  <h4 className="font-bold text-white">{t.author}</h4>
                  <p className="text-sky-400 text-sm">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-20 bg-primary">
         <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Scale Your Business?</h2>
            <p className="text-sky-100 text-lg mb-8 max-w-2xl mx-auto">Let's discuss how our technology can solve your challenges and drive growth.</p>
            <Link to="/contact" className="inline-block bg-white text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors shadow-lg">
              Contact Us Today
            </Link>
         </div>
      </section>
    </div>
  );
};

export default Home;