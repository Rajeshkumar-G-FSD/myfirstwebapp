import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    // Logic to send data would go here
  };

  return (
    <div className="animate-fade-in bg-white min-h-screen">
      <div className="bg-slate-900 py-20 text-white text-center">
         <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
         <p className="text-xl text-slate-400 max-w-2xl mx-auto px-4">
            Have a project in mind? We'd love to hear from you.
         </p>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
           
           {/* Contact Info */}
           <div className="lg:w-1/3 space-y-8">
              <div>
                 <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h2>
                 <p className="text-slate-600 mb-8">
                    Fill out the form and our team will get back to you within 24 hours.
                 </p>
              </div>

              <div className="space-y-6">
                 <div className="flex items-start">
                    <div className="bg-sky-100 p-3 rounded-lg text-primary mr-4">
                       <MapPin size={24} />
                    </div>
                    <div>
                       <h3 className="font-bold text-slate-900">Our Office</h3>
                       <p className="text-slate-600">101 Tech Avenue<br/>Silicon Valley, San Francisco<br/>CA 94025, USA</p>
                    </div>
                 </div>

                 <div className="flex items-start">
                    <div className="bg-sky-100 p-3 rounded-lg text-primary mr-4">
                       <Mail size={24} />
                    </div>
                    <div>
                       <h3 className="font-bold text-slate-900">Email Us</h3>
                       <p className="text-slate-600">hello@ruthivtech.design</p>
                       <p className="text-slate-600">support@ruthivtech.design</p>
                    </div>
                 </div>

                 <div className="flex items-start">
                    <div className="bg-sky-100 p-3 rounded-lg text-primary mr-4">
                       <Phone size={24} />
                    </div>
                    <div>
                       <h3 className="font-bold text-slate-900">Call Us</h3>
                       <p className="text-slate-600">+1 (555) 123-4567</p>
                       <p className="text-slate-600">Mon-Fri from 8am to 5pm</p>
                    </div>
                 </div>
              </div>

              {/* Map Placeholder */}
              <div className="w-full h-64 bg-slate-200 rounded-xl overflow-hidden shadow-inner relative">
                 <img src="https://picsum.photos/seed/map/400/300" alt="Map Location" className="w-full h-full object-cover opacity-60" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-white/80 px-4 py-2 rounded-lg font-bold text-slate-600 backdrop-blur-sm shadow-sm">Google Map Integration</span>
                 </div>
              </div>
           </div>

           {/* Form */}
           <div className="lg:w-2/3 bg-slate-50 p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100">
              {isSent ? (
                 <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
                       <Send size={40} />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Message Sent!</h2>
                    <p className="text-slate-600 max-w-md">Thank you for contacting us. We have received your message and will respond as soon as possible.</p>
                    <button onClick={() => setIsSent(false)} className="mt-8 text-primary font-medium hover:underline">Send another message</button>
                 </div>
              ) : (
                 <form onSubmit={handleSubmit} className="space-y-6">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Your Name</label>
                          <input 
                             type="text" 
                             required 
                             className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white transition-all"
                             value={formState.name}
                             onChange={(e) => setFormState({...formState, name: e.target.value})}
                          />
                       </div>
                       <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">Your Email</label>
                          <input 
                             type="email" 
                             required 
                             className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white transition-all"
                             value={formState.email}
                             onChange={(e) => setFormState({...formState, email: e.target.value})}
                          />
                       </div>
                    </div>
                    
                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-2">Subject</label>
                       <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white transition-all">
                          <option>General Inquiry</option>
                          <option>Project Proposal</option>
                          <option>Partnership</option>
                          <option>Career Opportunity</option>
                       </select>
                    </div>

                    <div>
                       <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                       <textarea 
                          rows={6} 
                          required 
                          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white transition-all resize-none"
                          value={formState.message}
                          onChange={(e) => setFormState({...formState, message: e.target.value})}
                       ></textarea>
                    </div>

                    <button type="submit" className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-sky-700 transition-colors shadow-lg shadow-primary/30 flex justify-center items-center">
                       <Send size={20} className="mr-2" /> Send Message
                    </button>
                 </form>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;