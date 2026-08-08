import React, { useState } from 'react';
import { 
  Plus, 
  Briefcase, 
  Sparkles, 
  CheckCircle2, 
  Eye, 
  Award, 
  MessageSquare, 
  Layers, 
  Tag, 
  Calendar,
  Building,
  RotateCcw
} from 'lucide-react';

export default function AddExperience({ experiences, setExperiences, onExperienceAdded }) {
  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [category, setCategory] = useState('Web Development');
  const [roleType, setRoleType] = useState('Technical');
  const [period, setPeriod] = useState('2024 - Present');
  const [impact, setImpact] = useState('');
  const [skillsInput, setSkillsInput] = useState('React, JavaScript, Tailwind CSS');
  const [communicationSkill, setCommunicationSkill] = useState('Cross-Functional Communication & Technical Presentations');
  const [description, setDescription] = useState('');
  const [successMessage, setSuccessMessage] = useState(false);

  // Preset Template Helper
  const applyPreset = (presetType) => {
    if (presetType === 'sales') {
      setTitle('B2B Account Executive & Sales Lead');
      setOrganization('Commercial Tech Services');
      setCategory('Sales');
      setRoleType('Commercial');
      setPeriod('2023 - 2024');
      setImpact('Closed $150K+ in contracts & conducted 60+ sales presentations');
      setSkillsInput('B2B Negotiation, Lead Prospecting, CRM Analytics, Pitching');
      setCommunicationSkill('Value-Driven Persuasion & Active Listening');
      setDescription('Managed end-to-end sales funnels for commercial clients. Engineered client proposal decks and conducted high-stakes discovery meetings.');
    } else if (presetType === 'marketing') {
      setTitle('Growth Marketing & CRO Specialist');
      setOrganization('Selale Digital Marketing Hub');
      setCategory('Marketing');
      setRoleType('Academic');
      setPeriod('2022 - 2023');
      setImpact('Boosted landing page conversion rates by 32% via A/B copy testing');
      setSkillsInput('Market Research, Brand Strategy, Conversion Rate Optimization, Analytics');
      setCommunicationSkill('Brand Messaging & Public Campaign Presentations');
      setDescription('Designed multi-channel marketing campaigns. Conducted market segmentation research and customer lifetime value optimization.');
    } else if (presetType === 'tech') {
      setTitle('Front-End React Web Engineer');
      setOrganization('Qyas Tech Development Studio');
      setCategory('Web Development');
      setRoleType('Technical');
      setPeriod('2024 - Present');
      setImpact('Engineered 8+ modular React applications with zero syntax defects');
      setSkillsInput('React 19, JavaScript ES6+, Tailwind CSS v4, Motion, Git');
      setCommunicationSkill('Technical Storytelling & UX Requirement Translation');
      setDescription('Developed high-performance single page web applications at Qyas. Integrated clean state architecture, dynamic UI components, and accessible interfaces.');
    }
  };

  const handleReset = () => {
    setTitle('');
    setOrganization('');
    setCategory('Web Development');
    setRoleType('Technical');
    setPeriod('2024 - Present');
    setImpact('');
    setSkillsInput('React, JavaScript, Tailwind CSS');
    setCommunicationSkill('Cross-Functional Communication');
    setDescription('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !organization.trim()) return;

    const skillsArray = skillsInput
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const newExp = {
      id: `exp-${Date.now()}`,
      title,
      organization,
      category,
      roleType,
      period,
      impact: impact || 'Contributed to business growth and team performance',
      skills: skillsArray.length > 0 ? skillsArray : ['React', 'JavaScript', 'Communication'],
      communicationSkill,
      description: description || 'Responsible for planning, executing, and optimizing project deliverables.'
    };

    setExperiences([newExp, ...experiences]);
    setSuccessMessage(true);

    setTimeout(() => setSuccessMessage(false), 3000);

    if (onExperienceAdded) {
      onExperienceAdded(newExp);
    }

    handleReset();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-xl border border-blue-800/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Interactive Portfolio Builder
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-100">
              Add New Experience or Technical Project
            </h2>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              Dynamically expand Zemed Brihanemeskel's work history. Add sales achievements, marketing campaigns, or Qyas React web development projects.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Quick Presets:</span>
            <button
              onClick={() => applyPreset('sales')}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-medium rounded-lg border border-slate-700 transition"
            >
              Sales
            </button>
            <button
              onClick={() => applyPreset('marketing')}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-purple-300 text-xs font-medium rounded-lg border border-slate-700 transition"
            >
              Marketing
            </button>
            <button
              onClick={() => applyPreset('tech')}
              className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-medium rounded-lg border border-slate-700 transition"
            >
              Qyas Tech
            </button>
          </div>
        </div>
      </div>

      {successMessage && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Experience added successfully! View it in the Portfolio timeline.
          </div>
        </div>
      )}

      {/* Main Grid: Form on Left, Live Preview on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* FORM (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-500" /> Experience Entry Form
            </h3>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Reset Fields
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title & Organization */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Job / Project Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Commercial Sales Manager"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Company / Organization *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Qyas Tech / Selale University"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Category, RoleType, Period */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="Sales">Sales</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Role Type
                </label>
                <select
                  value={roleType}
                  onChange={(e) => setRoleType(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Technical">Technical</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Academic">Academic</option>
                  <option value="Strategic">Strategic</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Period / Timeline
                </label>
                <input
                  type="text"
                  placeholder="e.g. 2023 - 2024"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Impact Metric */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Measurable Impact / Key Result
              </label>
              <input
                type="text"
                placeholder="e.g. +35% revenue increase, 120+ active leads managed"
                value={impact}
                onChange={(e) => setImpact(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Skills & Communication */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Tech / Sales Tools (comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="React, JavaScript, Tailwind, CRM"
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Communication Skill Highlight
                </label>
                <input
                  type="text"
                  placeholder="e.g. Active Listening & Client Pitching"
                  value={communicationSkill}
                  onChange={(e) => setCommunicationSkill(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Detailed Description & Responsibilities
              </label>
              <textarea
                rows="4"
                placeholder="Describe key responsibilities, team dynamics, tools used, and business outcomes achieved..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-600/20 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Save & Append to Portfolio State
            </button>
          </form>
        </div>

        {/* LIVE PREVIEW (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-semibold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" /> Real-Time Live Preview
              </span>
              <span className="text-[11px] bg-slate-800 px-2 py-0.5 rounded text-slate-300 font-mono">
                {category}
              </span>
            </div>

            {/* Live Preview Card */}
            <div className="bg-slate-800/80 rounded-xl p-5 border border-slate-700/80 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-slate-100 text-base">
                    {title || 'Job / Project Title Here'}
                  </h4>
                  <p className="text-xs text-sky-300 font-medium flex items-center gap-1 mt-0.5">
                    <Building className="w-3.5 h-3.5" /> {organization || 'Organization Name'}
                  </p>
                </div>
                <span className="text-xs font-mono text-slate-400 bg-slate-900/80 px-2 py-1 rounded">
                  {period || 'Period'}
                </span>
              </div>

              {/* Impact Callout */}
              <div className="bg-blue-950/60 border border-blue-800/50 p-2.5 rounded-lg flex items-center gap-2 text-xs text-blue-200">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-medium">{impact || 'Measurable outcome / metric will appear here.'}</span>
              </div>

              {/* Skills tags */}
              <div className="flex flex-wrap gap-1 pt-1">
                {skillsInput.split(',').map((s, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-slate-700 text-slate-200 text-[11px] rounded font-mono">
                    {s.trim() || 'Skill'}
                  </span>
                ))}
              </div>

              {/* Communication Skill */}
              <div className="text-xs text-slate-300 pt-1 flex items-center gap-1.5 border-t border-slate-700/50">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">Comm: <strong className="text-emerald-300">{communicationSkill}</strong></span>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-400 line-clamp-3 pt-1">
                {description || 'Detailed responsibilities and project highlights will be rendered in this section.'}
              </p>
            </div>

            <div className="text-[11px] text-slate-400 text-center">
              This component demonstrates React controlled inputs and state synchronization.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
