import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  Send, 
  Linkedin, 
  Github, 
  MapPin, 
  CheckCircle2, 
  MessageSquare, 
  ExternalLink,
  Copy,
  Check,
  Edit3,
  Save,
  Globe,
  Sparkles
} from 'lucide-react';

export default function ContactSection({ contactInfo, setContactInfo }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Job Opportunity / Tech Consultation');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  // Edit State for Contact Credentials
  const [isEditingCredentials, setIsEditingCredentials] = useState(false);
  const [editForm, setEditForm] = useState(contactInfo || {
    email: 'zemedberhanemeskel@gmail.com',
    phone: '+251 911 234 567',
    github: 'https://github.com/zemedberhanemeskel',
    githubUsername: 'zemedberhanemeskel',
    linkedin: 'https://linkedin.com/in/zemed-brihanemeskel',
    location: 'Addis Ababa, Ethiopia'
  });

  const activeContact = contactInfo || editForm;

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSaveCredentials = (e) => {
    e.preventDefault();
    if (setContactInfo) {
      setContactInfo(editForm);
    }
    setIsEditingCredentials(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-xl border border-purple-800/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-semibold uppercase">
              <MessageSquare className="w-3.5 h-3.5" /> Connected Channels & Credentials
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-100">
              Contact Zemed Brihanemeskel
            </h2>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl">
              Connected directly to Email (<span className="text-purple-300 font-medium">{activeContact.email}</span>), GitHub (<span className="text-purple-300 font-medium">@{activeContact.githubUsername}</span>), and Phone.
            </p>
          </div>

          <button
            onClick={() => setIsEditingCredentials(!isEditingCredentials)}
            className="px-4 py-2 bg-purple-600/30 hover:bg-purple-600/50 border border-purple-500/40 text-purple-200 text-xs font-bold rounded-xl transition flex items-center gap-2 self-start md:self-auto cursor-pointer"
          >
            <Edit3 className="w-4 h-4" /> {isEditingCredentials ? 'Close Editor' : 'Edit Credentials'}
          </button>
        </div>
      </div>

      {submitted && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl flex items-center gap-2 text-sm font-semibold animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Message sent successfully! Thank you for reaching out, Zemed will respond shortly.
        </div>
      )}

      {/* Credential Customizer Modal / Form */}
      {isEditingCredentials && (
        <div className="bg-slate-900 border border-purple-500/30 rounded-2xl p-6 shadow-xl space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" /> Update Connected Contact Channels
            </h3>
            <span className="text-xs text-purple-300 font-mono">Live Sync Across App</span>
          </div>

          <form onSubmit={handleSaveCredentials} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 uppercase font-bold mb-1">Email Address</label>
              <input 
                type="email"
                required
                value={editForm.email}
                onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 uppercase font-bold mb-1">Phone Number</label>
              <input 
                type="text"
                required
                value={editForm.phone}
                onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 uppercase font-bold mb-1">GitHub Profile URL</label>
              <input 
                type="url"
                required
                value={editForm.github}
                onChange={(e) => setEditForm({
                  ...editForm, 
                  github: e.target.value,
                  githubUsername: e.target.value.split('/').filter(Boolean).pop() || editForm.githubUsername
                })}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 uppercase font-bold mb-1">GitHub Username</label>
              <input 
                type="text"
                required
                value={editForm.githubUsername}
                onChange={(e) => setEditForm({...editForm, githubUsername: e.target.value})}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsEditingCredentials(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save Connected Credentials
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Contact Info (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg">
              Verified Contact Channels
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Click any channel to launch email, make a call, or open GitHub.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            {/* Email Card */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-lg">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Email Address</span>
                    <a href={`mailto:${activeContact.email}`} className="font-bold text-slate-800 dark:text-slate-200 hover:text-purple-500 dark:hover:text-purple-400 text-xs break-all">
                      {activeContact.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(activeContact.email, 'email')}
                  title="Copy Email"
                  className="p-2 text-slate-500 hover:text-purple-500 bg-slate-100 dark:bg-slate-800 rounded-lg transition"
                >
                  {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <a
                href={`mailto:${activeContact.email}?subject=Inquiry%20from%20Portfolio&body=Hi%20Zemed,`}
                className="w-full py-1.5 bg-purple-600/10 hover:bg-purple-600/20 text-purple-600 dark:text-purple-300 font-bold text-[11px] rounded-lg transition flex items-center justify-center gap-1.5"
              >
                <Send className="w-3 h-3" /> Draft Email Now
              </a>
            </div>

            {/* Phone Card */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">Phone / WhatsApp</span>
                    <a href={`tel:${activeContact.phone}`} className="font-bold text-slate-800 dark:text-slate-200 hover:text-emerald-500 text-xs">
                      {activeContact.phone}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(activeContact.phone, 'phone')}
                  title="Copy Phone"
                  className="p-2 text-slate-500 hover:text-emerald-500 bg-slate-100 dark:bg-slate-800 rounded-lg transition"
                >
                  {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <a
                href={`tel:${activeContact.phone}`}
                className="w-full py-1.5 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 font-bold text-[11px] rounded-lg transition flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3 h-3" /> Call {activeContact.phone}
              </a>
            </div>

            {/* GitHub Card */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-slate-800 text-slate-100 rounded-lg">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 block font-medium">GitHub Connected Profile</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                      @{activeContact.githubUsername}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(activeContact.github, 'github')}
                  title="Copy GitHub URL"
                  className="p-2 text-slate-500 hover:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-lg transition"
                >
                  {copiedField === 'github' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <a
                href={activeContact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-[11px] rounded-lg transition flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-3 h-3" /> Open GitHub Profile
              </a>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="p-2 bg-sky-500/10 text-sky-600 dark:text-sky-400 rounded-lg">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Location</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{activeContact.location}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <span className="text-xs font-semibold text-slate-500 uppercase block">Connected Accounts & Networks</span>
            <div className="flex items-center gap-3">
              <a 
                href={activeContact.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl text-slate-700 dark:text-slate-300 transition flex items-center gap-2 text-xs font-semibold flex-1 justify-center"
              >
                <Linkedin className="w-4 h-4 text-sky-500" /> LinkedIn
              </a>
              <a 
                href={activeContact.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-900 text-white hover:bg-slate-800 rounded-xl transition flex items-center gap-2 text-xs font-semibold flex-1 justify-center"
              >
                <Github className="w-4 h-4 text-white" /> GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Message Form (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-lg flex items-center gap-2">
            <Send className="w-4 h-4 text-purple-500" /> Send a Direct Portfolio Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hiring Manager / Recruiter"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Your Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="Job Opportunity / Tech Role">Job Opportunity / Front-End Role</option>
                <option value="Sales & Marketing Consulting">Sales & Marketing Consulting</option>
                <option value="Qyas React Demo Review">Qyas React Project Demo Review</option>
                <option value="GetPass Security Credential Request">GetPass Security Credential Request</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Message *
              </label>
              <textarea
                rows="4"
                required
                placeholder="Share project details or meeting proposals..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-purple-600/20 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" /> Send Direct Message to {activeContact.email}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

