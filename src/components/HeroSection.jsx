import React, { useState } from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Code2, 
  MessageCircle, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  BarChart3, 
  ShoppingBag, 
  Plus, 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  ExternalLink,
  Award,
  BookOpen
} from 'lucide-react';

export default function HeroSection({ experiences, onNavigate, profileAvatar, contactInfo }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const activeContact = contactInfo || {
    email: 'zemedberhanemeskel@gmail.com',
    phone: '+251 911 234 567',
    github: 'https://github.com/zemedberhanemeskel',
    githubUsername: 'zemedberhanemeskel'
  };

  const filteredExperiences = experiences.filter(exp => 
    selectedCategory === 'All' || exp.category === selectedCategory
  );

  return (
    <div className="space-y-10">
      {/* HERO BANNER SECTION */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl border border-slate-700/60 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Text (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Hybrid Tech & Business Professional
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-100 leading-tight">
                Zemed Brihanemeskel
              </h1>
              <p className="text-lg md:text-xl font-medium text-emerald-400">
                Marketing Specialist • Sales Strategist • Front-End React Developer
              </p>
            </div>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl">
              I bridge commercial strategy and front-end engineering. With a Marketing Management degree from <strong>Selale University (2023)</strong>, <strong>1 year of hands-on sales experience</strong>, and <strong>React coding expertise learned at Qyas</strong>, I build applications designed to drive user engagement and revenue.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800/80 border border-slate-700 text-slate-200 text-xs font-medium rounded-full">
                <GraduationCap className="w-3.5 h-3.5 text-amber-400" /> Selale University Graduate (2023)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800/80 border border-slate-700 text-slate-200 text-xs font-medium rounded-full">
                <Briefcase className="w-3.5 h-3.5 text-emerald-400" /> 1 Year Professional Sales Experience
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800/80 border border-slate-700 text-slate-200 text-xs font-medium rounded-full">
                <Code2 className="w-3.5 h-3.5 text-sky-400" /> Qyas React & JS Stack
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800/80 border border-slate-700 text-slate-200 text-xs font-medium rounded-full">
                <MessageCircle className="w-3.5 h-3.5 text-purple-400" /> Strong Communication Skills
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                onClick={() => onNavigate('pass')}
                className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition shadow-lg shadow-emerald-500/20 flex items-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" /> GetPass Controller
              </button>

              <button
                onClick={() => onNavigate('tracker')}
                className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition shadow-lg shadow-indigo-600/20 flex items-center gap-2 cursor-pointer"
              >
                <BarChart3 className="w-4 h-4" /> KPI Tracker
              </button>

              <button
                onClick={() => onNavigate('merkato')}
                className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm transition flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-amber-400" /> Merkato Store
              </button>
            </div>
          </div>

          {/* Right Profile Card (4 cols) */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="bg-slate-800/90 backdrop-blur border border-slate-700/80 rounded-2xl p-6 shadow-xl w-full max-w-sm text-center space-y-4">
              <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-emerald-500/80 shadow-inner">
                {profileAvatar ? (
                  <img 
                    src={profileAvatar} 
                    alt="Zemed Brihanemeskel" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-700 flex items-center justify-center text-slate-300 font-bold text-2xl">
                    ZB
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-100">Zemed Brihanemeskel</h3>
                <p className="text-xs text-slate-400 mt-0.5">Addis Ababa, Ethiopia</p>
              </div>

              <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-left space-y-2 text-xs">
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">Email:</span>
                  <a href={`mailto:${activeContact.email}`} className="font-semibold text-purple-300 hover:underline truncate max-w-[150px]">
                    {activeContact.email}
                  </a>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">Phone:</span>
                  <a href={`tel:${activeContact.phone}`} className="font-semibold text-emerald-400 hover:underline">
                    {activeContact.phone}
                  </a>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">GitHub:</span>
                  <a 
                    href={activeContact.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="font-semibold text-sky-400 hover:underline flex items-center gap-1"
                  >
                    @{activeContact.githubUsername} <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`mailto:${activeContact.email}`}
                  className="py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs rounded-xl transition flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Mail className="w-3.5 h-3.5" /> Email
                </a>
                <a
                  href={activeContact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-semibold text-xs rounded-xl transition flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Github className="w-3.5 h-3.5" /> GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE COMPETENCIES & HYBRID VALUE GRID */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Marketing Management */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-amber-400/50 transition">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
            <GraduationCap className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg">
            Marketing Management
          </h3>
          <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            Selale University Graduate (2023)
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Formally trained in strategic brand positioning, consumer psychology, market research, and conversion funnel optimization. Applies marketing theories directly to web application design.
          </p>
        </div>

        {/* Card 2: 1 Year Sales Experience */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-emerald-400/50 transition">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            <Briefcase className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg">
            1 Year Professional Sales
          </h3>
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            B2B Negotiations & Lead Generation
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            One full year of hands-on sales experience closing accounts, delivering product pitches, managing CRM pipelines, and identifying customer pain points to deliver measurable business results.
          </p>
        </div>

        {/* Card 3: React & Qyas Coding Stack */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 hover:border-sky-400/50 transition">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
            <Code2 className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg">
            React Web Development
          </h3>
          <p className="text-xs font-semibold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            Learned from Qyas Academy
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Proficient in React, JavaScript (ES6+), CSS3, HTML5, and Tailwind CSS. Builds clean, production-ready, component-based UIs with responsive execution and smooth interactions.
          </p>
        </div>
      </section>

      {/* CORE SOFT SKILLS: COMMUNICATION SHOWCASE */}
      <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 md:p-8 border border-indigo-800/40 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase mb-1">
              <MessageCircle className="w-3.5 h-3.5" /> Core Soft Skill Highlight
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-100">
              Strong Communication Skills
            </h3>
          </div>
          <span className="text-xs font-mono text-purple-300 bg-purple-950/80 px-3 py-1 rounded-full border border-purple-800/50">
            Translating Code into Business Value
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-1">
            <h4 className="font-bold text-slate-100 text-sm">Active Listening</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Uncovering exact client & stakeholder needs before writing a single line of code.
            </p>
          </div>
          <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-1">
            <h4 className="font-bold text-slate-100 text-sm">Technical Storytelling</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Explaining complex React component architectures to non-technical business leaders clearly.
            </p>
          </div>
          <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60 space-y-1">
            <h4 className="font-bold text-slate-100 text-sm">Persuasive Pitching</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Honed by 1 year of sales presentations to convert initial leads into closed-won clients.
            </p>
          </div>
        </div>
      </section>

      {/* INTERACTIVE WORK & ACADEMIC TIMELINE */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-500" /> Interactive Career & Project Timeline
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Dynamically displays entries added via the AddExperience component.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('add-exp')}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl transition flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Add New Experience
            </button>
          </div>
        </div>

        {/* Experience Cards List */}
        <div className="space-y-4">
          {filteredExperiences.map(exp => (
            <div 
              key={exp.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {exp.category} • {exp.roleType}
                  </span>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">
                    {exp.title}
                  </h4>
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                    {exp.organization}
                  </p>
                </div>

                <span className="text-xs font-mono px-3 py-1 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 rounded-lg border border-slate-200 dark:border-slate-800 self-start sm:self-auto">
                  {exp.period}
                </span>
              </div>

              <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3 rounded-xl flex items-center gap-2 text-xs text-emerald-900 dark:text-emerald-300 font-medium">
                <Award className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Impact: {exp.impact}</span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {exp.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex flex-wrap gap-1.5">
                  {exp.skills.map((sk, idx) => (
                    <span key={idx} className="px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-[11px] rounded">
                      {sk}
                    </span>
                  ))}
                </div>

                {exp.communicationSkill && (
                  <span className="text-[11px] text-purple-600 dark:text-purple-400 font-medium italic">
                    💬 {exp.communicationSkill}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
