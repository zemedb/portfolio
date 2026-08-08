import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Target, 
  Briefcase, 
  DollarSign, 
  Plus, 
  Filter, 
  ArrowRight, 
  CheckCircle, 
  Clock, 
  Award,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export default function Tracker({ leads, setLeads }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStage, setSelectedStage] = useState('All');
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);

  // New Lead state
  const [newClientName, setNewClientName] = useState('');
  const [newContactPerson, setNewContactPerson] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newValue, setNewValue] = useState(75000);
  const [newCategory, setNewCategory] = useState('Web Development');
  const [newStage, setNewStage] = useState('Qualified');
  const [newNotes, setNewNotes] = useState('');

  const PIPELINE_STAGES = [
    'Initial Contact',
    'Qualified',
    'Proposal Sent',
    'Closed-Won'
  ];

  // Calculate Metrics
  const totalPipelineValue = leads.reduce((acc, l) => acc + l.value, 0);
  const closedWonValue = leads.filter(l => l.stage === 'Closed-Won').reduce((acc, l) => acc + l.value, 0);
  const totalLeads = leads.length;
  const closedWonCount = leads.filter(l => l.stage === 'Closed-Won').length;
  const conversionRate = totalLeads > 0 ? ((closedWonCount / totalLeads) * 100).toFixed(1) : 0;

  const handleStageAdvance = (id, currentStage) => {
    const stageIndex = PIPELINE_STAGES.indexOf(currentStage);
    if (stageIndex < PIPELINE_STAGES.length - 1) {
      const nextStage = PIPELINE_STAGES[stageIndex + 1];
      setLeads(leads.map(l => l.id === id ? { ...l, stage: nextStage } : l));
    }
  };

  const handleAddLeadSubmit = (e) => {
    e.preventDefault();
    if (!newClientName.trim()) return;

    const newLead = {
      id: `lead-${Date.now()}`,
      clientName: newClientName,
      contactPerson: newContactPerson || 'Main Contact',
      email: newEmail || 'contact@client.com',
      value: Number(newValue),
      stage: newStage,
      category: newCategory,
      probability: newStage === 'Closed-Won' ? 100 : newStage === 'Proposal Sent' ? 75 : 50,
      notes: newNotes
    };

    setLeads([newLead, ...leads]);
    setNewClientName('');
    setNewContactPerson('');
    setNewNotes('');
    setShowAddLeadModal(false);
  };

  const filteredLeads = leads.filter(lead => {
    const matchesCat = selectedCategory === 'All' || lead.category === selectedCategory;
    const matchesStage = selectedStage === 'All' || lead.stage === selectedStage;
    return matchesCat && matchesStage;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-xl border border-indigo-800/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold tracking-wide uppercase">
              <BarChart3 className="w-3.5 h-3.5" /> Growth & Sales Analytics
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-100">
              Marketing & Tech KPI Tracker
            </h2>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              Track project leads, conversion funnels, and revenue metrics. Combines Selale University marketing analytics with Qyas front-end execution.
            </p>
          </div>

          <button
            onClick={() => setShowAddLeadModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold text-sm transition shadow-lg shadow-indigo-500/20 cursor-pointer self-start md:self-auto"
          >
            <Plus className="w-4 h-4" /> Log New Lead / Project
          </button>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80">
          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-4 border border-slate-700/50">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-1">
              <span>Pipeline Value</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-xl md:text-2xl font-bold text-slate-100">
              ETB {totalPipelineValue.toLocaleString()}
            </p>
            <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1 font-medium">
              <TrendingUp className="w-3 h-3" /> Active opportunities
            </p>
          </div>

          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-4 border border-slate-700/50">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-1">
              <span>Closed-Won Revenue</span>
              <Award className="w-4 h-4 text-amber-400" />
            </div>
            <p className="text-xl md:text-2xl font-bold text-amber-300">
              ETB {closedWonValue.toLocaleString()}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              {closedWonCount} deals closed
            </p>
          </div>

          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-4 border border-slate-700/50">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-1">
              <span>Conversion Rate</span>
              <Target className="w-4 h-4 text-sky-400" />
            </div>
            <p className="text-xl md:text-2xl font-bold text-sky-300">
              {conversionRate}%
            </p>
            <p className="text-[11px] text-sky-400 mt-1 font-medium">
              Lead-to-client ratio
            </p>
          </div>

          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-4 border border-slate-700/50">
            <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-1">
              <span>Active Leads</span>
              <Users className="w-4 h-4 text-indigo-400" />
            </div>
            <p className="text-xl md:text-2xl font-bold text-indigo-200">
              {totalLeads}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              In active pipeline
            </p>
          </div>
        </div>
      </div>

      {/* Visual Chart Section: Pipeline Conversion Funnel */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" /> Pipeline Stage Breakdown
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Visualizing marketing lead progression from initial sales contact to project closing.
            </p>
          </div>
          <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-1 rounded-full font-semibold">
            Sales Funnel Optimization
          </span>
        </div>

        {/* Funnel Bar Chart */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
          {PIPELINE_STAGES.map((stageName, index) => {
            const stageLeads = leads.filter(l => l.stage === stageName);
            const stageVal = stageLeads.reduce((a, b) => a + b.value, 0);
            const percentage = totalPipelineValue > 0 ? Math.round((stageVal / totalPipelineValue) * 100) : 0;

            const bgColors = [
              'from-sky-500 to-sky-600',
              'from-indigo-500 to-indigo-600',
              'from-purple-500 to-purple-600',
              'from-emerald-500 to-emerald-600'
            ];

            return (
              <div 
                key={stageName}
                className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{stageName}</span>
                  <span className="font-mono text-slate-500 dark:text-slate-400">{stageLeads.length} leads</span>
                </div>

                <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-3 overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${bgColors[index]} transition-all duration-500`} 
                    style={{ width: `${Math.max(percentage, 10)}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900 dark:text-slate-100">ETB {stageVal.toLocaleString()}</span>
                  <span className="text-[11px] text-slate-500">{percentage}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls & Lead Table */}
      <div className="space-y-4">
        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-semibold text-slate-500 uppercase">Category:</span>
            {['All', 'Web Development', 'Marketing Campaign', 'Sales Outreach', 'Hybrid'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-xs font-medium rounded-lg transition ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase">Stage:</span>
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              className="px-3 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-800 dark:text-slate-200"
            >
              <option value="All">All Stages</option>
              {PIPELINE_STAGES.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Lead List Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLeads.length === 0 ? (
            <div className="col-span-full py-12 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500">
              No leads found matching your criteria.
            </div>
          ) : (
            filteredLeads.map(lead => {
              const isClosed = lead.stage === 'Closed-Won';
              return (
                <div 
                  key={lead.id}
                  className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition space-y-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                          {lead.category}
                        </span>
                        <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base">
                          {lead.clientName}
                        </h4>
                      </div>

                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        isClosed
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                      }`}>
                        {lead.stage}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Contact: <span className="text-slate-700 dark:text-slate-300 font-medium">{lead.contactPerson}</span> ({lead.email})
                    </p>

                    {lead.notes && (
                      <p className="text-xs italic bg-slate-50 dark:bg-slate-950 p-2 rounded-lg border border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 mt-2">
                        "{lead.notes}"
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block">Est. Deal Value</span>
                      <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">
                        ETB {lead.value.toLocaleString()}
                      </span>
                    </div>

                    {!isClosed && (
                      <button
                        onClick={() => handleStageAdvance(lead.id, lead.stage)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 font-semibold text-xs rounded-lg transition"
                      >
                        Advance Stage <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {isClosed && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle className="w-4 h-4" /> Deal Secured
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ADD LEAD MODAL */}
      {showAddLeadModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-indigo-500" /> Log New Sales Lead or Project
              </h3>
              <button onClick={() => setShowAddLeadModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleAddLeadSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Client / Organization Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sheba Digital PLC"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Contact Person
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Solomon Desta"
                    value={newContactPerson}
                    onChange={(e) => setNewContactPerson(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="solomon@client.com"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Value (ETB)
                  </label>
                  <input
                    type="number"
                    value={newValue}
                    onChange={(e) => setNewValue(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Category
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm"
                  >
                    <option value="Web Development">Web Development</option>
                    <option value="Marketing Campaign">Marketing Campaign</option>
                    <option value="Sales Outreach">Sales Outreach</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Lead Notes & Requirements
                </label>
                <textarea
                  rows="3"
                  placeholder="Key project goals, communication history..."
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm"
                ></textarea>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddLeadModal(false)}
                  className="px-4 py-2 text-sm text-slate-600 dark:text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-indigo-600/20"
                >
                  Save Lead to Tracker
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
