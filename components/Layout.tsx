import React, { useState } from 'react';
import { Outlet, NavLink, Link } from 'react-router-dom';
import { Menu, X, ChevronRight, ChevronDown, Twitter, Linkedin, Facebook, Instagram } from 'lucide-react';

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { 
      name: 'About Us', 
      path: '/about',
      dropdown: [
        { title: 'Who We Are', desc: 'Our journey & mission' },
        { title: 'Vision', desc: 'Global technology goals' },
        { title: 'Team', desc: 'Meet our experts' }
      ]
    },
    { 
      name: 'Services', 
      path: '/services',
      dropdown: [
        { title: 'Mobile Apps', desc: 'iOS & Android Solutions' },
        { title: 'Web Development', desc: 'React & Next.js Platforms' },
        { title: 'AI Solutions', desc: 'Machine Learning Models' },
        { title: 'Enterprise Software', desc: 'Scalable CRM & ERP' }
      ]
    },
    { 
      name: 'Products', 
      path: '/products',
      dropdown: [
        { title: 'Ticket Validator', desc: 'QR Event Entry System' },
        { title: 'AI Food Menu', desc: 'Smart Restaurant Ordering' },
        { title: 'Shop App', desc: 'White-label E-commerce' }
      ]
    },
    { name: 'Team', path: '/team' },
    { name: 'Careers', path: '/careers' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100 transition-all duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2" onClick={closeMenu}>
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/30">R</div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                Ruthiv <span className="text-primary">Tech</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1 h-full">
              {navLinks.map((link) => (
                <div 
                  key={link.name} 
                  className="relative h-full flex items-center px-4 group"
                  onMouseEnter={() => setHoveredNav(link.name)}
                  onMouseLeave={() => setHoveredNav(null)}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `text-sm font-medium transition-all duration-200 flex items-center gap-1 ${
                        isActive ? 'text-primary' : 'text-slate-600 hover:text-primary'
                      }`
                    }
                  >
                    {link.name}
                    {link.dropdown && <ChevronDown size={14} className={`transition-transform duration-200 ${hoveredNav === link.name ? 'rotate-180' : ''}`} />}
                  </NavLink>
                  
                  {/* Active Indicator Line */}
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-primary transform origin-center transition-transform duration-300 scale-x-0 ${hoveredNav === link.name ? 'scale-x-100' : ''}`}></span>

                  {/* Dropdown Menu */}
                  {link.dropdown && hoveredNav === link.name && (
                    <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-slate-100 p-2 animate-fade-in-up transform origin-top mt-1">
                      <div className="absolute -top-2 left-8 w-4 h-4 bg-white border-t border-l border-slate-100 transform rotate-45"></div>
                      <div className="relative bg-white rounded-lg overflow-hidden">
                        {link.dropdown.map((item, idx) => (
                          <Link 
                            key={idx} 
                            to={link.path} 
                            className="block px-4 py-3 hover:bg-slate-50 transition-colors rounded-lg group/item"
                          >
                            <div className="text-sm font-semibold text-slate-800 group-hover/item:text-primary mb-0.5">
                              {item.title}
                            </div>
                            <div className="text-xs text-slate-500 font-medium">
                              {item.desc}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex">
              <Link
                to="/contact"
                className="bg-primary hover:bg-sky-700 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 transform hover:-translate-y-0.5"
              >
                Get Quote
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="lg:hidden p-2 rounded-md text-slate-600 hover:text-primary hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-100 shadow-lg animate-fade-in-down h-[calc(100vh-80px)] overflow-y-auto">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <NavLink
                    to={link.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `block px-3 py-3 rounded-md text-base font-bold transition-colors ${
                        isActive ? 'bg-slate-50 text-primary' : 'text-slate-700 hover:bg-slate-50 hover:text-primary'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                  {/* Mobile Submenu (Always visible or toggled) */}
                  {link.dropdown && (
                    <div className="pl-6 space-y-1 mb-2 border-l-2 border-slate-100 ml-3">
                      {link.dropdown.map((item, idx) => (
                        <Link 
                          key={idx} 
                          to={link.path} 
                          onClick={closeMenu}
                          className="block px-3 py-2 text-sm text-slate-500 hover:text-primary"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 mt-4 border-t border-slate-100">
                <Link
                  to="/contact"
                  onClick={closeMenu}
                  className="block w-full text-center bg-primary hover:bg-sky-700 text-white px-4 py-3 rounded-lg font-bold shadow-md"
                >
                  Get Quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div className="space-y-4">
              <Link to="/" className="flex items-center space-x-2">
                 <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white font-bold text-xl">R</div>
                <span className="text-xl font-bold text-white">
                  Ruthiv <span className="text-sky-400">Tech</span>
                </span>
              </Link>
              <p className="text-slate-400 text-sm leading-relaxed">
                Empowering businesses worldwide with cutting-edge software solutions, AI integration, and transformative digital experiences.
              </p>
              <div className="flex space-x-4 pt-2">
                <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-sky-500 hover:text-white transition-colors"><Linkedin size={18} /></a>
                <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-sky-500 hover:text-white transition-colors"><Twitter size={18} /></a>
                <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-sky-500 hover:text-white transition-colors"><Instagram size={18} /></a>
                <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-sky-500 hover:text-white transition-colors"><Facebook size={18} /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-3">
                <li><Link to="/about" className="hover:text-sky-400 transition-colors flex items-center"><ChevronRight size={14} className="mr-2" /> About Us</Link></li>
                <li><Link to="/team" className="hover:text-sky-400 transition-colors flex items-center"><ChevronRight size={14} className="mr-2" /> Our Team</Link></li>
                <li><Link to="/careers" className="hover:text-sky-400 transition-colors flex items-center"><ChevronRight size={14} className="mr-2" /> Careers</Link></li>
                <li><Link to="/blog" className="hover:text-sky-400 transition-colors flex items-center"><ChevronRight size={14} className="mr-2" /> Insights</Link></li>
                <li><Link to="/contact" className="hover:text-sky-400 transition-colors flex items-center"><ChevronRight size={14} className="mr-2" /> Contact</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
              <ul className="space-y-3">
                <li><Link to="/services" className="hover:text-sky-400 transition-colors flex items-center"><ChevronRight size={14} className="mr-2" /> Web Development</Link></li>
                <li><Link to="/services" className="hover:text-sky-400 transition-colors flex items-center"><ChevronRight size={14} className="mr-2" /> Mobile Apps</Link></li>
                <li><Link to="/services" className="hover:text-sky-400 transition-colors flex items-center"><ChevronRight size={14} className="mr-2" /> AI Solutions</Link></li>
                <li><Link to="/services" className="hover:text-sky-400 transition-colors flex items-center"><ChevronRight size={14} className="mr-2" /> UI/UX Design</Link></li>
                <li><Link to="/services" className="hover:text-sky-400 transition-colors flex items-center"><ChevronRight size={14} className="mr-2" /> Cloud Integration</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-white font-semibold text-lg mb-4">Get in Touch</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start">
                  <span className="font-medium text-slate-400 mr-2">Email:</span>
                  <a href="mailto:contactus@ruthivtech.com" className="hover:text-sky-400">hello@ruthivtech</a>
                </li>
                <li className="flex items-start">
                  <span className="font-medium text-slate-400 mr-2">Phone:</span>
                  <a href="tel:+15551234567" className="hover:text-sky-400">+1 (555) 123-4567</a>
                </li>
                <li className="flex items-start">
                  <span className="font-medium text-slate-400 mr-2">HQ:</span>
                  <span>101 Tech Avenue, Silicon Valley,<br />San Francisco, CA, USA</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} Ruthiv tech All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;