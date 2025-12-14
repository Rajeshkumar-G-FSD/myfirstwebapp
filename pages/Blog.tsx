import React from 'react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  const posts = [
    {
      id: 1,
      title: "The Future of AI in Enterprise Software",
      excerpt: "How generative AI is reshaping the way businesses operate, from automated customer support to predictive supply chain management.",
      author: "Alex Ruthiv",
      date: "Oct 12, 2023",
      category: "Artificial Intelligence",
      image: "https://picsum.photos/seed/ai/600/400"
    },
    {
      id: 2,
      title: "Optimizing React Applications for Scale",
      excerpt: "Best practices for state management, code splitting, and rendering performance when building large-scale frontend architectures.",
      author: "David Okafor",
      date: "Sep 28, 2023",
      category: "Engineering",
      image: "https://picsum.photos/seed/react/600/400"
    },
    {
      id: 3,
      title: "Why Mobile-First Design Matters in 2024",
      excerpt: "With mobile traffic surpassing desktop, adopting a mobile-first mindset is no longer optional for success in the digital marketplace.",
      author: "Emily Blunt",
      date: "Sep 15, 2023",
      category: "Design",
      image: "https://picsum.photos/seed/mobile/600/400"
    },
     {
      id: 4,
      title: "Securing Your Cloud Infrastructure",
      excerpt: "A deep dive into zero-trust architecture and how to implement robust security policies in AWS and Azure environments.",
      author: "Sarah Connor",
      date: "Aug 30, 2023",
      category: "Security",
      image: "https://picsum.photos/seed/cloud/600/400"
    }
  ];

  return (
    <div className="animate-fade-in bg-slate-50 min-h-screen">
       <div className="bg-white border-b border-slate-200 py-16 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Insights & News</h1>
          <p className="text-slate-500">Latest updates from the Ruthiv tech.design team.</p>
       </div>

       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
             {posts.map((post) => (
                <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full group">
                   <div className="relative overflow-hidden h-64">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary flex items-center shadow-sm">
                         <Tag size={12} className="mr-1" /> {post.category}
                      </div>
                   </div>
                   <div className="p-8 flex flex-col flex-grow">
                      <div className="flex items-center text-sm text-slate-400 mb-4 space-x-4">
                         <span className="flex items-center"><Calendar size={14} className="mr-1" /> {post.date}</span>
                         <span className="flex items-center"><User size={14} className="mr-1" /> {post.author}</span>
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors cursor-pointer">{post.title}</h2>
                      <p className="text-slate-600 mb-6 flex-grow leading-relaxed">
                         {post.excerpt}
                      </p>
                      <Link to="#" className="text-primary font-semibold inline-flex items-center hover:text-sky-700 mt-auto">
                         Read Full Article <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                      </Link>
                   </div>
                </article>
             ))}
          </div>
          
          <div className="text-center mt-12">
             <button className="px-8 py-3 bg-white border border-slate-300 rounded-full text-slate-700 font-medium hover:bg-slate-50 transition-colors">
               Load More Posts
             </button>
          </div>
       </div>
    </div>
  );
};

export default Blog;