import React from 'react';
import { QrCode, Utensils, ShoppingBag, Check, ArrowRight } from 'lucide-react';

const Products: React.FC = () => {
  return (
    <div className="animate-fade-in">
       <div className="bg-slate-900 py-20 text-white text-center">
          <h1 className="text-4xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto px-4">
            Ready-to-deploy solutions built to solve specific industry challenges.
          </p>
       </div>

       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">

          {/* Product 1: Ticket Validation */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
             <div className="lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                   <img src="https://picsum.photos/seed/ticket/800/600" alt="Ticket Validation System" className="w-full h-auto" />
                   <div className="absolute top-4 right-4 bg-white p-2 rounded-lg shadow-md">
                      <QrCode className="text-slate-900 w-8 h-8" />
                   </div>
                </div>
             </div>
             <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Digital Ticket Validation System</h2>
                <p className="text-lg text-slate-600 mb-6">
                   A comprehensive entry management solution for events, public transport, and secure facilities. Eliminate fraud and speed up queues with millisecond-fast scanning.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> Real-time Sync</div>
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> Offline Capability</div>
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> Admin Analytics</div>
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> Multi-gate Support</div>
                </div>
                <button className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-sky-700 transition-colors inline-flex items-center">
                   Request Demo <ArrowRight size={18} className="ml-2" />
                </button>
             </div>
          </div>

          {/* Product 2: AI Food Menu */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
             <div className="lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                   <img src="https://picsum.photos/seed/food/800/600" alt="AI Food Menu App" className="w-full h-auto" />
                   <div className="absolute top-4 left-4 bg-white p-2 rounded-lg shadow-md">
                      <Utensils className="text-orange-500 w-8 h-8" />
                   </div>
                </div>
             </div>
             <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">AI Food Menu Ordering App</h2>
                <p className="text-lg text-slate-600 mb-6">
                   Smart digital menus for hotels and restaurants. Our AI analyzes customer preferences to recommend dishes, increasing upsells and enhancing the dining experience.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> Smart Recommendations</div>
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> Contactless Ordering</div>
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> Kitchen Display System</div>
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> Multi-language Support</div>
                </div>
                <button className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-sky-700 transition-colors inline-flex items-center">
                   Request Demo <ArrowRight size={18} className="ml-2" />
                </button>
             </div>
          </div>

          {/* Product 3: E-commerce Mobile App */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
             <div className="lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                   <img src="https://picsum.photos/seed/shop/800/600" alt="E-commerce Mobile App" className="w-full h-auto" />
                   <div className="absolute top-4 right-4 bg-white p-2 rounded-lg shadow-md">
                      <ShoppingBag className="text-purple-500 w-8 h-8" />
                   </div>
                </div>
             </div>
             <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">White-label E-commerce App</h2>
                <p className="text-lg text-slate-600 mb-6">
                   Launch your online store in days, not months. A fully customizable mobile application with smooth checkout flows, secure payments, and engaging product discovery.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> Native iOS & Android</div>
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> Push Notifications</div>
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> Loyalty Program</div>
                   <div className="flex items-center text-slate-700"><Check className="text-green-500 mr-2" size={20}/> 1-Click Checkout</div>
                </div>
                <button className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-sky-700 transition-colors inline-flex items-center">
                   Request Demo <ArrowRight size={18} className="ml-2" />
                </button>
             </div>
          </div>

       </div>
    </div>
  );
};

export default Products;