import React from 'react';
import { Linkedin, Twitter } from 'lucide-react';

const Team: React.FC = () => {
  const team = [
    { name: "Alex Ruthiv", role: "CEO & Founder", image: "https://picsum.photos/seed/alex/300/300" },
    { name: "Sarah Connor", role: "CTO", image: "https://picsum.photos/seed/sarah/300/300" },
    { name: "James Wei", role: "Head of AI", image: "https://picsum.photos/seed/james/300/300" },
    { name: "Emily Blunt", role: "Lead UI/UX Designer", image: "https://picsum.photos/seed/emily/300/300" },
    { name: "Michael Ross", role: "Senior Mobile Dev", image: "https://picsum.photos/seed/mike/300/300" },
    { name: "Linda Kim", role: "Project Manager", image: "https://picsum.photos/seed/linda/300/300" },
    { name: "David Okafor", role: "Backend Architect", image: "https://picsum.photos/seed/david/300/300" },
    { name: "Sophie Marceau", role: "Marketing Director", image: "https://picsum.photos/seed/sophie/300/300" },
  ];

  return (
    <div className="animate-fade-in bg-white min-h-screen">
       <div className="bg-slate-50 py-20 text-center">
          <div className="container mx-auto px-4">
             <h1 className="text-4xl font-bold text-slate-900 mb-4">Meet the Team</h1>
             <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                The brilliant minds behind our innovative solutions.
             </p>
          </div>
       </div>

       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {team.map((member, idx) => (
                <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-lg border border-slate-100 group hover:shadow-2xl transition-all duration-300">
                   <div className="relative overflow-hidden">
                      <img src={member.image} alt={member.name} className="w-full h-64 object-cover object-center group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                         <a href="#" className="p-2 bg-white rounded-full text-slate-900 hover:text-blue-600"><Linkedin size={20} /></a>
                         <a href="#" className="p-2 bg-white rounded-full text-slate-900 hover:text-blue-400"><Twitter size={20} /></a>
                      </div>
                   </div>
                   <div className="p-6 text-center">
                      <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                      <p className="text-primary font-medium text-sm">{member.role}</p>
                   </div>
                </div>
             ))}
          </div>
       </div>
    </div>
  );
};

export default Team;