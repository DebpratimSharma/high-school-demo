"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, BookOpen, Users, Trophy, Calendar, 
  MapPin, Phone, Mail, ArrowRight, Bell, GraduationCap, 
  Clock, ChevronRight, Star, ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

// --- Types & Interfaces ---

interface Branding {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    background: string;
  };
  logo: string; // Using an icon for this demo
}

interface Faculty {
  id: number;
  name: string;
  role: string;
  image: string; // URL
  qualifications: string;
}

interface Notice {
  id: string;
  title: string;
  date: string;
  priority: 'High' | 'Medium' | 'Low';
  category: 'Exam' | 'Event' | 'Admin';
}

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface SchoolData {
  name: string;
  tagline: string;
  est: number;
  location: string;
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  branding: Branding;
  stats:Array<{ label: string; value: string }>;
  faculty: Faculty[];
  notices: Notice[];
  features: Feature[];
}

// --- MOCK DATA ENGINE ---

const SCHOOL_DATA: SchoolData = {
  name: "Halisahar High School (H. S)",
  tagline: "Excellence in Education, Character, and Community.",
  est: 1948,
  location: "Halisahar, North 24 Parganas, West Bengal",
  contact: {
    phone: "+91 33 2585 1234",
    email: "info@halisaharhigh.edu.in",
    address: "Station Road, Halisahar, West Bengal 743134",
  },
  branding: {
    colors: {
      primary: "#1e3a8a", // Deep Blue
      secondary: "#1e293b", // Slate 800
      accent: "#fbbf24", // Amber 400
      text: "#334155", // Slate 700
      background: "#f8fafc", // Slate 50
    },
    logo: "HHS",
  },
  stats: [
    { label: "Students", value: "2,500+" },
    { label: "Faculty", value: "120+" },
    { label: "Years of Excellence", value: "75+" },
    { label: "Pass Percentage", value: "98.5%" },
  ],
  faculty: [
    {
      id: 1,
      name: "Dr. A. K. Ganguly",
      role: "Principal",
      qualifications: "Ph.D. in Physics, M.Ed",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      name: "Mrs. S. Banerjee",
      role: "Head of Science Dept.",
      qualifications: "M.Sc. Chemistry, B.Ed",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 3,
      name: "Mr. R. Sharma",
      role: "Sports Director",
      qualifications: "M.P.Ed, National Coach",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 4,
      name: "Ms. P. Das",
      role: "Senior Literature Teacher",
      qualifications: "M.A. English, Ph.D. Scholar",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
  ],
  notices: [
    { id: 'n1', title: "Annual Sports Meet Registration Open", date: "Oct 24, 2024", priority: 'High', category: 'Event' },
    { id: 'n2', title: "Mid-Term Examination Schedule Released", date: "Oct 22, 2024", priority: 'High', category: 'Exam' },
    { id: 'n3', title: "Parent-Teacher Meeting for Class X", date: "Oct 20, 2024", priority: 'Medium', category: 'Admin' },
    { id: 'n4', title: "Science Exhibition Winners Announced", date: "Oct 18, 2024", priority: 'Low', category: 'Event' },
    { id: 'n5', title: "Winter Vacation Dates Confirmed", date: "Oct 15, 2024", priority: 'Medium', category: 'Admin' },
  ],
  features: [
    {
      id: 1,
      title: "Digital Classrooms",
      description: "State-of-the-art smart classrooms equipped with interactive boards and digital learning resources.",
      icon: <Users className="w-6 h-6" />
    },
    {
      id: 2,
      title: "Advanced Labs",
      description: "Fully equipped Physics, Chemistry, Biology, and Computer laboratories for hands-on learning.",
      icon: <BookOpen className="w-6 h-6" />
    },
    {
      id: 3,
      title: "Holistic Development",
      description: "Focus on extracurriculars including sports, music, drama, and debate clubs.",
      icon: <Trophy className="w-6 h-6" />
    },
  ]
};

// --- SUB-COMPONENTS ---

const SectionHeading = ({ title, subtitle, align = 'center' }: { title: string, subtitle?: string, align?: 'left' | 'center' }) => (
  <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{title}</h2>
    {subtitle && (
      <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
        {subtitle}
      </p>
    )}
    <div className={`h-1.5 w-24 bg-amber-400 rounded-full mt-4 ${align === 'center' ? 'mx-auto' : ''}`} />
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Academics', 'Admissions', 'Gallery', 'Contact'];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Area */}
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${scrolled ? 'bg-blue-900' : 'bg-white'}`}>
              <GraduationCap className={`w-8 h-8 ${scrolled ? 'text-white' : 'text-blue-900'}`} />
            </div>
            <div>
              <h1 className={`font-bold text-xl leading-none ${scrolled ? 'text-slate-900' : 'text-white'}`}>
                {SCHOOL_DATA.branding.logo}
              </h1>
              <p className={`text-xs font-medium tracking-wide ${scrolled ? 'text-slate-500' : 'text-blue-100'}`}>
                EST. {SCHOOL_DATA.est}
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`} 
                className={`text-sm font-semibold transition-colors hover:text-amber-400 ${
                  scrolled ? 'text-slate-700' : 'text-white/90'
                }`}
              >
                {link}
              </a>
            ))}
            <button className="bg-amber-400 text-blue-900 px-5 py-2 rounded-full font-bold text-sm hover:bg-amber-300 transition-all shadow-md">
              Student Portal
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className={`p-2 rounded-md ${scrolled ? 'text-slate-800' : 'text-white'}`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a 
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-blue-900 hover:bg-blue-50 rounded-lg"
                  onClick={() => setIsOpen(false)}
                >
                  {link}
                </a>
              ))}
              <div className="mt-4 px-3">
                 <button className="w-full bg-blue-900 text-white px-5 py-3 rounded-lg font-bold text-sm shadow-md">
                  Student Portal Login
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1685415749119-a0a9b3f1385e?q=80&w=591&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
          alt="School Campus" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-blue-900/50 to-blue-800/50 mix-blend-multiply" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
            <span className="text-amber-300 font-semibold tracking-wider text-sm uppercase">Admissions Open 2024-25</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight">
            {SCHOOL_DATA.name}
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto font-light">
            {SCHOOL_DATA.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-amber-400 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-300 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
              Apply Now <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm">
              Virtual Tour
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white rounded-full" />
        </div>
      </motion.div>
    </div>
  );
};

const FeatureCard = ({ feature, index }: { feature: Feature, index: number }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1"
    >
      <div className="w-14 h-14 bg-blue-50 text-blue-900 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-900 group-hover:text-white transition-colors duration-300">
        {feature.icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
      <p className="text-slate-600 leading-relaxed">{feature.description}</p>
    </motion.div>
  );
};

// --- KILLER FEATURE: LIVE NOTICE BOARD ---
const LiveNoticeBoard = () => {
  const [notices, setNotices] = useState(SCHOOL_DATA.notices);
  const [activeNoticeIndex, setActiveNoticeIndex] = useState(0);

  // Effect to simulate live updates (auto-scroll)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveNoticeIndex((prev) => (prev + 1) % notices.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [notices.length]);

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden h-full flex flex-col">
      <div className="bg-blue-900 p-6 flex justify-between items-center text-white">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Bell className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-blue-900" />
          </div>
          <h3 className="font-bold text-lg">Live Notice Board</h3>
        </div>
        <span className="text-xs bg-white/10 px-3 py-1 rounded-full text-blue-100 flex items-center gap-1">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" /> Live Feed
        </span>
      </div>
      
      <div className="p-0 flex-1 relative bg-slate-50">
        <div className="absolute inset-0 overflow-y-auto custom-scrollbar">
           {notices.map((notice, idx) => (
             <div 
                key={notice.id}
                className={`p-6 border-b border-slate-200 transition-colors duration-300 flex gap-4 ${
                  idx === activeNoticeIndex ? 'bg-blue-50/80' : 'bg-white hover:bg-slate-50'
                }`}
             >
                <div className="flex-shrink-0 text-center w-16 pt-1">
                  <div className="text-xs font-bold uppercase text-slate-500 tracking-wider">
                    {notice.date.split(' ')[0]}
                  </div>
                  <div className="text-2xl font-bold text-blue-900 leading-none">
                    {notice.date.split(' ')[1].replace(',', '')}
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {notice.priority === 'High' && (
                      <span className="text-[10px] font-bold uppercase bg-red-100 text-red-700 px-2 py-0.5 rounded-sm">
                        Urgent
                      </span>
                    )}
                    <span className="text-[10px] font-bold uppercase bg-slate-100 text-slate-600 px-2 py-0.5 rounded-sm">
                      {notice.category}
                    </span>
                  </div>
                  <h4 className={`text-base font-semibold mb-1 ${idx === activeNoticeIndex ? 'text-blue-800' : 'text-slate-800'}`}>
                    {notice.title}
                  </h4>
                  <a href="#" className="text-xs text-blue-600 font-medium hover:underline flex items-center gap-1">
                    Download PDF <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
             </div>
           ))}
        </div>
      </div>
      
      <div className="p-4 bg-white border-t border-slate-200 text-center">
        <button className="text-sm font-bold text-blue-900 hover:text-blue-700 flex items-center justify-center gap-2 w-full">
          View All Notices <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const FacultyCard = ({ member }: { member: Faculty }) => (
  <div className="group relative overflow-hidden rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300">
    <div className="aspect-[3/4] overflow-hidden bg-slate-100">
      <img 
        src={member.image} 
        alt={member.name} 
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
        <p className="text-white/90 text-sm mb-2">{member.qualifications}</p>
        <div className="flex gap-3">
          <button className="bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm transition-colors">
            <Mail className="w-4 h-4" />
          </button>
          <button className="bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-sm transition-colors">
            <Phone className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
    <div className="p-5 border-t border-slate-100 relative bg-white z-10">
      <h4 className="font-bold text-lg text-slate-900">{member.name}</h4>
      <p className="text-blue-600 font-medium text-sm">{member.role}</p>
    </div>
  </div>
);

const StatsSection = () => (
  <div className="bg-blue-900 py-20 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {SCHOOL_DATA.stats.map((stat, idx) => (
          <div key={idx} className="p-4">
            <div className="text-4xl md:text-5xl font-bold text-amber-400 mb-2">{stat.value}</div>
            <div className="text-blue-100 font-medium text-lg">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="bg-slate-900 text-slate-300 py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
      <div>
        <div className="flex items-center space-x-2 mb-6 text-white">
          <GraduationCap className="w-8 h-8" />
          <span className="font-bold text-xl">{SCHOOL_DATA.branding.logo}</span>
        </div>
        <p className="mb-6 text-sm leading-relaxed text-slate-400">
          {SCHOOL_DATA.tagline} Empowering students to become leaders of tomorrow through holistic education and moral values.
        </p>
        <div className="flex space-x-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center hover:bg-amber-400 hover:text-slate-900 transition-colors cursor-pointer">
              <Star className="w-4 h-4" />
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
        <ul className="space-y-3 text-sm">
          {['Admissions Policy', 'Academic Calendar', 'School Uniform', 'Transportation', 'Fee Structure'].map(item => (
            <li key={item}>
              <a href="#" className="hover:text-amber-400 transition-colors flex items-center gap-2">
                <ChevronRight className="w-3 h-3" /> {item}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
        <ul className="space-y-4 text-sm">
          <li className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <span>{SCHOOL_DATA.contact.address}</span>
          </li>
          <li className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <span>{SCHOOL_DATA.contact.phone}</span>
          </li>
          <li className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <span>{SCHOOL_DATA.contact.email}</span>
          </li>
          <li className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <span>Mon - Fri: 8:00 AM - 4:00 PM</span>
          </li>
        </ul>
      </div>

      <div>
        <h4 className="text-white font-bold text-lg mb-6">Newsletter</h4>
        <p className="text-xs mb-4 text-slate-400">Subscribe to get updates on school events and news.</p>
        <form className="flex flex-col gap-2">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="bg-slate-800 border border-slate-700 text-white px-4 py-2 rounded focus:outline-none focus:border-amber-400 text-sm"
          />
          <button className="bg-amber-400 text-slate-900 font-bold py-2 rounded hover:bg-amber-300 transition-colors text-sm">
            Subscribe
          </button>
        </form>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
      <p>&copy; {new Date().getFullYear()} {SCHOOL_DATA.name}. All Rights Reserved.</p>
    </div>
  </footer>
);

// --- MAIN APP COMPONENT ---

export default function App() {
  return (
    <div className="font-sans text-slate-900 bg-slate-50 min-h-screen">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Features Section */}
        <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <SectionHeading 
            title="Why Choose Halisahar High" 
            subtitle="Fostering a nurturing environment where academic excellence meets character building." 
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SCHOOL_DATA.features.map((feature, idx) => (
              <FeatureCard key={feature.id} feature={feature} index={idx} />
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <StatsSection />

        {/* Dynamic Content Grid: Notices & Events */}
        <section id="notices" className="py-24 bg-white relative">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-50 z-0" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              
              {/* Left Column: Principal's Message & Info */}
              <div className="space-y-8">
                <div>
                  <h4 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-2">From the Desk</h4>
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">Principal's Message</h2>
                  <div className="flex gap-6 items-start bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <img 
                      src={SCHOOL_DATA.faculty[0].image} 
                      alt="Principal" 
                      className="w-24 h-24 rounded-full object-cover shadow-md border-4 border-white"
                    />
                    <div>
                      <blockquote className="text-slate-600 italic mb-4 text-sm leading-relaxed">
                        "Education is not merely the accumulation of facts, but the training of the mind to think. At Halisahar High, we strive to build character alongside intellect."
                      </blockquote>
                      <div className="font-bold text-slate-900">{SCHOOL_DATA.faculty[0].name}</div>
                      <div className="text-xs text-slate-500">{SCHOOL_DATA.faculty[0].role}</div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                     <Calendar className="w-8 h-8 text-blue-600 mb-3" />
                     <h4 className="font-bold text-lg mb-1">Events</h4>
                     <p className="text-sm text-slate-600">Upcoming cultural and sports events.</p>
                  </div>
                  <div className="bg-amber-50 p-6 rounded-xl border border-amber-100">
                     <BookOpen className="w-8 h-8 text-amber-600 mb-3" />
                     <h4 className="font-bold text-lg mb-1">Syllabus</h4>
                     <p className="text-sm text-slate-600">Download curriculum for 2024-25.</p>
                  </div>
                </div>
              </div>

              {/* Right Column: The "Killer" Live Notice Board */}
              <div className="h-[500px]">
                <LiveNoticeBoard />
              </div>

            </div>
          </div>
        </section>

        {/* Faculty Section */}
        <section id="faculty" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <SectionHeading 
            title="Our Mentors" 
            subtitle="Guided by experienced educators committed to student success." 
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SCHOOL_DATA.faculty.map((member) => (
              <FacultyCard key={member.id} member={member} />
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-to-r from-blue-900 to-slate-900 text-white text-center px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join Our Community?</h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Admissions for the upcoming academic year are now open. Secure your child's future with Halisahar High School.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-amber-400 hover:text-slate-900 transition-all duration-300">
                Download Prospectus
              </button>
              <button className="bg-transparent border-2 border-white/30 text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-all">
                Contact Admissions
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}