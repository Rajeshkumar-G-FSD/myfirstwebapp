import React from 'react';
import { Smartphone, Monitor, Cpu, ShoppingCart, Database, Layout, Server, Lock } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      id: 1,
      title: "Mobile App Development",
      desc: "Native iOS (Swift) and Android (Kotlin) development, as well as cross-platform solutions using Flutter and React Native. We build apps that users love.",
      icon: <Smartphone size={32} />
    },
    {
      id: 2,
      title: "Web Application Development",
      desc: "Robust, scalable, and secure web applications using React, Next.js, Node.js, and modern cloud architectures. Perfect for SaaS products and internal tools.",
      icon: <Monitor size={32} />
    },
    {
      id: 3,
      title: "AI & Machine Learning",
      desc: "Leverage the power of AI. From chatbots and predictive analytics to computer vision and recommendation engines, we integrate intelligence into your software.",
      icon: <Cpu size={32} />
    },
    {
      id: 4,
      title: "E-commerce Solutions",
      desc: "End-to-end e-commerce platforms with secure payment gateways, inventory management, and customer retention tools. Shopify, WooCommerce, or Custom builds.",
      icon: <ShoppingCart size={32} />
    },
    {
      id: 5,
      title: "Enterprise Software",
      desc: "Custom ERP, CRM, and BPM solutions tailored to your unique business processes to streamline operations and increase productivity.",
      icon: <Database size={32} />
    },
    {
      id: 6,
      title: "UI/UX Design",
      desc: "User-centric design that balances aesthetics with functionality. We conduct user research, prototyping, and testing to ensure an intuitive experience.",
      icon: <Layout size={32} />
    },
    {
      id: 7,
      title: "Cloud & API Integration",
      desc: "Seamless migration to AWS, Azure, or Google Cloud. We build robust REST and GraphQL APIs to connect your disparate systems.",
      icon: <Server size={32} />
    },
    {
      id: 8,
      title: "Cybersecurity & DevOps",
      desc: "Ensuring your infrastructure is secure and your deployment pipelines are automated. CI/CD implementation and security audits.",
      icon: <Lock size={32} />
    }
  ];

  return (
    <div className="animate-fade-in bg-slate-50 min-h-screen">
       <div className="bg-primary py-20 text-white text-center">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-sky-100 max-w-2xl mx-auto px-4">
            Comprehensive technology solutions tailored to drive your business forward.
          </p>
       </div>

       <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 border border-slate-100 group">
                 <div className="w-14 h-14 bg-sky-50 text-primary rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                   {service.icon}
                 </div>
                 <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                 <p className="text-slate-600 leading-relaxed">
                   {service.desc}
                 </p>
              </div>
            ))}
          </div>
       </div>
    </div>
  );
};

export default Services;