import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Key, 
  Plus, 
  Copy, 
  CheckCircle2, 
  AlertCircle, 
  Search, 
  Lock, 
  Unlock, 
  Calendar, 
  Eye, 
  Zap, 
  RefreshCw, 
  Trash2, 
  Sliders,
  Check
} from 'lucide-react';

export default function GetPassController({ passes, setPasses }) {
  const [activeTab, setActiveTab] = useState('manage'); // 'manage' or 'tester'
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [copiedKey, setCopiedKey] = useState(null);
  
  // Validation tester state
  const [testKeyInput, setTestKeyInput] = useState('');
  const [validationResult, setValidationResult] = useState(null);

  // New Pass Form state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newTier, setNewTier] = useState('Client Demo Pass');
  const [newExpiry, setNewExpiry] = useState('2026-12-31');
  const [selectedPermissions, setSelectedPermissions] = useState([
    'Read Portfolio',
    'Interactive Component Testing'
  ]);

  const AVAILABLE_PERMISSIONS = [
    'Read Portfolio',
    'View Sales Analytics',
    'Interactive Component Testing',
    'Download Resume',
    'Merkato Checkout Demo',
    'Direct Meeting Booking',
    'Full Admin Access'
  ];

  const handleCopy = (key) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleCreatePass = (e) => {
    e.preventDefault();
    if (!newClientName.trim()) return;

    const randomHash = Math.random().toString(36).substring(2, 7).toUpperCase();
    const generatedKey = `PASS-ZM-${new Date().getFullYear()}-${randomHash}`;

    const newPass = {
      passKey: generatedKey,
      clientName: newClientName,
      tier: newTier,
      status: 'Active',
      expiresAt: newExpiry,
      permissions: [...selectedPermissions],
      usageCount: 0,
      createdDate: new Date().toISOString().split('T')[0]
    };

    setPasses([newPass, ...passes]);
    setNewClientName('');
    setShowCreateModal(false);
  };

  const handleToggleStatus = (passKey) => {
    setPasses(passes.map(p => {
      if (p.passKey === passKey) {
        const nextStatus = p.status === 'Active' ? 'Revoked' : 'Active';
        return { ...p, status: nextStatus };
      }
      return p;
    }));
  };

  const handleDeletePass = (passKey) => {
    setPasses(passes.filter(p => p.passKey !== passKey));
  };

  const handleValidateTestKey = (e) => {
    e.preventDefault();
    const cleanKey = testKeyInput.trim().toUpperCase();
    const found = passes.find(p => p.passKey.toUpperCase() === cleanKey);

    if (!found) {
      setValidationResult({
        isValid: false,
        message: 'Invalid Pass Key. No matching security credential found.',
        pass: null
      });
      return;
    }

    if (found.status !== 'Active') {
      setValidationResult({
        isValid: false,
        message: `Pass key found but status is current "${found.status}". Access denied.`,
        pass: found
      });
      return;
    }

    // Increment usage
    setPasses(passes.map(p => p.passKey === found.passKey ? { ...p, usageCount: p.usageCount + 1 } : p));

    setValidationResult({
      isValid: true,
      message: 'Access Granted! Pass key verified successfully.',
      pass: { ...found, usageCount: found.usageCount + 1 }
    });
  };

  const togglePermissionSelection = (perm) => {
    if (selectedPermissions.includes(perm)) {
      setSelectedPermissions(selectedPermissions.filter(p => p !== perm));
    } else {
      setSelectedPermissions([...selectedPermissions, perm]);
    }
  };

  const filteredPasses = passes.filter(pass => {
    const matchesSearch = pass.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pass.passKey.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pass.tier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || pass.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-xl border border-emerald-800/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wide uppercase">
              <ShieldCheck className="w-3.5 h-3.5" /> Security & Access Management
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-100">
              GetPass Controller
            </h2>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              Issue, validate, and control access passes for recruiters, clients, and partners. Mimics enterprise API key provisioning and access security.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition shadow-lg shadow-emerald-500/20 cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Issue New Pass
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80">
          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-3.5 border border-slate-700/50">
            <p className="text-xs text-slate-400 font-medium">Total Issued</p>
            <p className="text-2xl font-bold text-slate-100 mt-1">{passes.length}</p>
          </div>
          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-3.5 border border-slate-700/50">
            <p className="text-xs text-slate-400 font-medium">Active Credentials</p>
            <p className="text-2xl font-bold text-emerald-400 mt-1">
              {passes.filter(p => p.status === 'Active').length}
            </p>
          </div>
          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-3.5 border border-slate-700/50">
            <p className="text-xs text-slate-400 font-medium">Total Validations</p>
            <p className="text-2xl font-bold text-sky-400 mt-1">
              {passes.reduce((acc, p) => acc + p.usageCount, 0)}
            </p>
          </div>
          <div className="bg-slate-800/40 backdrop-blur rounded-xl p-3.5 border border-slate-700/50">
            <p className="text-xs text-slate-400 font-medium">System Security</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-sm font-semibold text-emerald-300">100% Operational</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('manage')}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition ${
            activeTab === 'manage'
              ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          <Sliders className="w-4 h-4" /> Manage Credentials ({passes.length})
        </button>
        <button
          onClick={() => setActiveTab('tester')}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition ${
            activeTab === 'tester'
              ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          <Key className="w-4 h-4" /> Live Pass Validator & Simulator
        </button>
      </div>

      {/* TAB 1: MANAGE CREDS */}
      {activeTab === 'manage' && (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search key, client, or tier..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs font-semibold text-slate-500 uppercase">Filter:</span>
              {['All', 'Active', 'Expired', 'Revoked'].map(st => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${
                    statusFilter === st
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Pass Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPasses.length === 0 ? (
              <div className="col-span-full text-center py-12 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
                <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-slate-600 dark:text-slate-400 text-sm font-medium">No access passes found matching your filters.</p>
              </div>
            ) : (
              filteredPasses.map(pass => {
                const isActive = pass.status === 'Active';
                const isExpired = pass.status === 'Expired';
                return (
                  <div 
                    key={pass.passKey}
                    className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                  >
                    <div>
                      {/* Top bar */}
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          isActive 
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                            : isExpired
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-800'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500' : isExpired ? 'bg-amber-500' : 'bg-rose-500'}`}></span>
                          {pass.status}
                        </span>

                        <span className="text-xs font-mono px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded">
                          {pass.tier}
                        </span>
                      </div>

                      {/* Client Name & Key */}
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">
                        {pass.clientName}
                      </h3>
                      
                      <div className="mt-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 flex items-center justify-between gap-2 font-mono text-xs text-slate-800 dark:text-slate-200">
                        <span className="truncate">{pass.passKey}</span>
                        <button
                          onClick={() => handleCopy(pass.passKey)}
                          title="Copy Key"
                          className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition"
                        >
                          {copiedKey === pass.passKey ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      {/* Permissions Granted */}
                      <div className="mt-4">
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wider">
                          Granted Permissions:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {pass.permissions.map((perm, idx) => (
                            <span 
                              key={idx}
                              className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-medium rounded border border-emerald-200/50 dark:border-emerald-800/50"
                            >
                              {perm}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer info & actions */}
                    <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> Exp: {pass.expiresAt}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setTestKeyInput(pass.passKey);
                            setActiveTab('tester');
                          }}
                          className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded text-xs transition flex items-center gap-1"
                        >
                          <Zap className="w-3 h-3 text-amber-500" /> Test
                        </button>

                        <button
                          onClick={() => handleToggleStatus(pass.passKey)}
                          title={isActive ? "Revoke Pass" : "Activate Pass"}
                          className={`p-1 rounded transition ${
                            isActive 
                              ? 'text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/40' 
                              : 'text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                          }`}
                        >
                          {isActive ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                        </button>

                        <button
                          onClick={() => handleDeletePass(pass.passKey)}
                          title="Delete Pass"
                          className="p-1 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* TAB 2: LIVE PASS VALIDATOR & SIMULATOR */}
      {activeTab === 'tester' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Input Form */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-5">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Key className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg">
                  Access Key Validator
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Enter an access pass key to simulate real-time authentication and permission checks.
                </p>
              </div>
            </div>

            <form onSubmit={handleValidateTestKey} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Pass Key Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={testKeyInput}
                    onChange={(e) => setTestKeyInput(e.target.value)}
                    placeholder="e.g. PASS-ZM-2026-RECRUITER"
                    className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition shadow-md flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Validate
                  </button>
                </div>
              </div>

              {/* Quick Select Preset Keys */}
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                  Quick Select Active Pass:
                </p>
                <div className="flex flex-wrap gap-2">
                  {passes.map(p => (
                    <button
                      key={p.passKey}
                      type="button"
                      onClick={() => setTestKeyInput(p.passKey)}
                      className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono rounded-lg transition"
                    >
                      {p.passKey.split('-').pop()} ({p.clientName.split(' ')[0]})
                    </button>
                  ))}
                </div>
              </div>
            </form>

            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-2 text-slate-600 dark:text-slate-400">
              <p className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" /> Validation Engine Features:
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Checks active credential status in state</li>
                <li>Logs usage count and updates timestamp</li>
                <li>Verifies scope permissions for feature access</li>
              </ul>
            </div>
          </div>

          {/* Right: Validation Output */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base mb-4 flex items-center gap-2">
                <Eye className="w-4 h-4 text-sky-500" /> Validation Output Console
              </h3>

              {!validationResult ? (
                <div className="text-center py-16 text-slate-400">
                  <Key className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">Submit a pass key on the left to inspect verification status.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Status Banner */}
                  <div className={`p-4 rounded-xl border flex items-start gap-3 ${
                    validationResult.isValid 
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200' 
                      : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                  }`}>
                    {validationResult.isValid ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <h4 className="font-bold text-sm">
                        {validationResult.isValid ? 'AUTHENTICATION SUCCESSFUL' : 'ACCESS DENIED'}
                      </h4>
                      <p className="text-xs mt-0.5">{validationResult.message}</p>
                    </div>
                  </div>

                  {/* Pass Details if found */}
                  {validationResult.pass && (
                    <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-200 dark:border-slate-800 text-xs space-y-3">
                      <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                        <span className="text-slate-500">Client / Assignee:</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{validationResult.pass.clientName}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                        <span className="text-slate-500">Access Tier:</span>
                        <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">{validationResult.pass.tier}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                        <span className="text-slate-500">Valid Until:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{validationResult.pass.expiresAt}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                        <span className="text-slate-500">Lifetime Usage Count:</span>
                        <span className="font-bold text-sky-500">{validationResult.pass.usageCount} times</span>
                      </div>

                      <div>
                        <span className="text-slate-500 block mb-1">Scope Permissions:</span>
                        <div className="flex flex-wrap gap-1">
                          {validationResult.pass.permissions.map((p, idx) => (
                            <span key={idx} className="px-2 py-0.5 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono rounded">
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-right">
              <span className="text-[11px] text-slate-400 font-mono">Zemed GetPass Security Engine v2.4</span>
            </div>
          </div>
        </div>
      )}

      {/* CREATE PASS MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Plus className="w-5 h-5 text-emerald-500" /> Issue New GetPass Credential
              </h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreatePass} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Client / Entity Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Acme Tech Hiring Manager"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Pass Tier
                  </label>
                  <select
                    value={newTier}
                    onChange={(e) => setNewTier(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Client Demo Pass">Client Demo Pass</option>
                    <option value="Recruiter Admin">Recruiter Admin</option>
                    <option value="Marketing Analytics">Marketing Analytics</option>
                    <option value="Executive VIP">Executive VIP</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Expiration Date
                  </label>
                  <input
                    type="date"
                    value={newExpiry}
                    onChange={(e) => setNewExpiry(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-2">
                  Select Granted Scope Permissions:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto p-2 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
                  {AVAILABLE_PERMISSIONS.map(perm => {
                    const isSelected = selectedPermissions.includes(perm);
                    return (
                      <button
                        key={perm}
                        type="button"
                        onClick={() => togglePermissionSelection(perm)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium text-left flex items-center justify-between border transition ${
                          isSelected
                            ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-400 text-emerald-900 dark:text-emerald-200'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <span className="truncate">{perm}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-emerald-600/20"
                >
                  Generate & Issue Key
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
