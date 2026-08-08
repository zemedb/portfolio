import React, { useState, useEffect } from 'react';
import { 
  User, 
  ShieldCheck, 
  BarChart3, 
  PlusCircle, 
  ShoppingBag, 
  MessageSquare, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Sparkles, 
  Code2, 
  GraduationCap, 
  Briefcase 
} from 'lucide-react';

import HeroSection from './components/HeroSection.jsx';
import GetPassController from './components/GetPassController.jsx';
import Tracker from './components/Tracker.jsx';
import AddExperience from './components/AddExperience.jsx';
import MerkatoStore from './components/MerkatoStore.jsx';
import ContactSection from './components/ContactSection.jsx';

import { 
  INITIAL_EXPERIENCES, 
  INITIAL_LEADS, 
  INITIAL_PASSES, 
  INITIAL_STORE_ITEMS 
} from './data/initialData.js';

// Image paths generated
import profileAvatarImg from './assets/images/zemed_profile_avatar_1786182898412.jpg';
import merkatoHeroImg from './assets/images/merkato_store_hero_1786182910669.jpg';

export default function App() {
  const [activeTab, setActiveTab] = useState('hero'); // 'hero', 'pass', 'tracker', 'add-exp', 'merkato', 'contact'
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Global Interactive Application States
  const [experiences, setExperiences] = useState(INITIAL_EXPERIENCES);
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [passes, setPasses] = useState(INITIAL_PASSES);
  const [storeItems, setStoreItems] = useState(INITIAL_STORE_ITEMS);

  // Connected Profile & Contact Credentials
  const [contactInfo, setContactInfo] = useState({
    email: 'zemedberhanemeskel@gmail.com',
    phone: '+251 901065093',
    github: 'https://github.com/zemedberhanemeskel',
    githubUsername: 'zemedberhanemeskel',
    linkedin: 'https://linkedin.com/in/zemed-brihanemeskel',
    location: 'Addis Ababa, Ethiopia'
  });

  // Synchronize dark class on HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const navItems = [
    { id: 'hero', label: 'Portfolio Home', icon: User },
    { id: 'pass', label: 'GetPass Controller', icon: ShieldCheck, badge: passes.filter(p => p.status === 'Active').length },
    { id: 'tracker', label: 'KPI Tracker', icon: BarChart3, badge: leads.length },
    { id: 'add-exp', label: 'Add Experience', icon: PlusCircle },
    { id: 'merkato', label: 'Merkato Store', icon: ShoppingBag, highlight: true },
    { id: 'contact', label: 'Contact', icon: MessageSquare }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    } font-sans flex flex-col justify-between`}>
      
      {/* HEADER / NAVIGATION BAR */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Identity */}
          <div 
            onClick={() => setActiveTab('hero')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-md group-hover:scale-105 transition-transform">
              ZB
            </div>
            <div>
              <span className="font-extrabold text-slate-900 dark:text-slate-100 text-base tracking-tight block">
                Zemed Brihanemeskel
              </span>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium block -mt-1">
                Marketing • Sales • React Dev
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${item.highlight ? 'text-amber-500' : ''}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                      isActive 
                        ? 'bg-emerald-500 text-slate-950 font-bold' 
                        : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Dark Mode Toggle & Mobile Menu Trigger */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              title="Toggle Dark / Light Theme"
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 space-y-2 animate-in slide-in-from-top duration-200">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-between transition ${
                    isActive
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {activeTab === 'hero' && (
          <HeroSection 
            experiences={experiences} 
            onNavigate={(tab) => setActiveTab(tab)} 
            profileAvatar={profileAvatarImg}
            contactInfo={contactInfo}
          />
        )}

        {activeTab === 'pass' && (
          <GetPassController 
            passes={passes} 
            setPasses={setPasses} 
          />
        )}

        {activeTab === 'tracker' && (
          <Tracker 
            leads={leads} 
            setLeads={setLeads} 
          />
        )}

        {activeTab === 'add-exp' && (
          <AddExperience 
            experiences={experiences} 
            setExperiences={setExperiences} 
            onExperienceAdded={() => setActiveTab('hero')}
          />
        )}

        {activeTab === 'merkato' && (
          <MerkatoStore 
            items={storeItems} 
            setItems={setStoreItems} 
            heroImage={merkatoHeroImg}
          />
        )}

        {activeTab === 'contact' && (
          <ContactSection 
            contactInfo={contactInfo}
            setContactInfo={setContactInfo}
          />
        )}
      </main>

      {/* FOOTER */}
      <footer className="mt-12 border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-950 py-8 text-xs text-slate-500 dark:text-slate-400 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-slate-800 dark:text-slate-200">Zemed Brihanemeskel Portfolio</span>
            <span>•</span>
            <a href={`mailto:${contactInfo.email}`} className="text-purple-600 dark:text-purple-400 font-semibold hover:underline">
              {contactInfo.email}
            </a>
            <span>•</span>
            <a href={`tel:${contactInfo.phone}`} className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">
              {contactInfo.phone}
            </a>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-mono">
            <a 
              href={contactInfo.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-800 dark:text-slate-200 font-semibold hover:underline flex items-center gap-1"
            >
              GitHub: @{contactInfo.githubUsername}
            </a>
            <span>•</span>
            <span>Sales Exp: 1 Year</span>
            <span>•</span>
            <span className="text-emerald-500 font-semibold">Qyas React Verified</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
