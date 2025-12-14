import React, { useState } from 'react';
import { Briefcase, Upload, CheckCircle, AlertCircle } from 'lucide-react';

const Careers: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => setSubmitted(true), 1000);
  };

  const jobs = [
    { title: "Senior Android Developer", type: "Full-time", loc: "Remote / Hybrid" },
    { title: "Frontend React Developer", type: "Full-time", loc: "On-site" },
    { title: "UI/UX Designer", type: "Contract", loc: "Remote" },
    { title: "QA Engineer (Automation)", type: "Full-time", loc: "Hybrid" }
  ];

  return (
    <div className="animate-fade-in bg-slate-50 min-h-screen pb-20">
       <div className="bg-slate-900 py-20 text-white text-center">
          <h1 className="text-4xl font-bold mb-4">Join Our Team</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto px-4">
             Build the future with us. We are always looking for talented individuals.
          </p>
       </div>

       <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
          <div className="bg-white rounded-xl shadow-xl p-8 mb-16">
             <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                <Briefcase className="mr-2 text-primary" /> Open Positions
             </h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {jobs.map((job, idx) => (
                   <div key={idx} className="border border-slate-200 rounded-lg p-6 hover:border-primary transition-colors cursor-pointer group">
                      <h3 className="text-lg font-bold text-slate-800 group-hover:text-primary transition-colors">{job.title}</h3>
                      <div className="flex space-x-4 mt-2 text-sm text-slate-500">
                         <span className="bg-slate-100 px-2 py-1 rounded">{job.type}</span>
                         <span className="bg-slate-100 px-2 py-1 rounded">{job.loc}</span>
                      </div>
                   </div>
                ))}
             </div>
          </div>

          <div className="bg-white rounded-xl shadow-xl overflow-hidden max-w-3xl mx-auto">
             <div className="p-8 md:p-12">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Apply Now</h2>
                <p className="text-slate-600 mb-8">Don't see a perfect fit? Send us your resume anyway.</p>

                {submitted ? (
                   <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center animate-fade-in">
                      <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4" />
                      <h3 className="text-xl font-semibold text-green-800 mb-2">Application Received!</h3>
                      <p className="text-green-700">Thank you for your interest. We will review your application and get back to you shortly.</p>
                      <button onClick={() => setSubmitted(false)} className="mt-6 text-primary hover:underline">Submit another application</button>
                   </div>
                ) : (
                   <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                            <input required type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                         </div>
                         <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                            <input required type="email" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                         </div>
                      </div>

                      <div>
                         <label className="block text-sm font-medium text-slate-700 mb-2">Position Interested In</label>
                         <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white">
                            <option>General Application</option>
                            <option>Android Developer</option>
                            <option>Web Developer</option>
                            <option>UI/UX Designer</option>
                            <option>QA Engineer</option>
                         </select>
                      </div>

                      <div>
                         <label className="block text-sm font-medium text-slate-700 mb-2">Resume / CV</label>
                         <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-lg hover:bg-slate-50 transition-colors">
                            <div className="space-y-1 text-center">
                               <Upload className="mx-auto h-12 w-12 text-slate-400" />
                               <div className="flex text-sm text-slate-600">
                                  <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-sky-500 focus-within:outline-none">
                                     <span>Upload a file</span>
                                     <input id="file-upload" name="file-upload" type="file" className="sr-only" required />
                                  </label>
                                  <p className="pl-1">or drag and drop</p>
                               </div>
                               <p className="text-xs text-slate-500">PDF, DOC, DOCX up to 10MB</p>
                            </div>
                         </div>
                      </div>

                      <button type="submit" className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-sky-700 transition-colors shadow-lg shadow-primary/30">
                         Submit Application
                      </button>
                   </form>
                )}
             </div>
          </div>
       </div>
    </div>
  );
};

export default Careers;