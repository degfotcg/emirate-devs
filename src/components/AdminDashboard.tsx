import React, { useState, useEffect, useMemo } from 'react';
import { 
  Database, RefreshCw, Search, Download, Trash2, Mail, Phone, 
  Building, Calendar, DollarSign, Clock, ShieldCheck, CheckCircle2, 
  AlertCircle, ChevronRight, Layers, FileText, ArrowLeft, Plus, X, 
  ExternalLink, Copy, Check, Filter, Sparkles, UserCheck, MessageSquare, 
  Lock, Unlock, ShieldAlert, BarChart3, TrendingUp, Zap, Server
} from 'lucide-react';
import { 
  fetchInquiriesFromSupabase, 
  updateInquiryStatus, 
  updateInquiryNotes, 
  deleteInquiryRecord, 
  isSupabaseConfigured,
  getSupabaseCredentials,
  syncLocalInquiriesToSupabase,
  signInWithSupabase,
  signUpWithSupabase,
  signOutSupabase,
  getSupabaseAuthSession
} from '../lib/supabase';

interface AdminDashboardProps {
  onBackToSite: () => void;
  onOpenSupabaseModal: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBackToSite, onOpenSupabaseModal }) => {
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [projectTypeFilter, setProjectTypeFilter] = useState<string>('all');
  const [selectedInquiry, setSelectedInquiry] = useState<any | null>(null);
  
  // Note editing state
  const [editingNotes, setEditingNotes] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);
  const [notesSuccess, setNotesSuccess] = useState(false);

  // Email copy state
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('EMIRATE_ADMIN_AUTH') === 'true';
  });
  const [adminEmail, setAdminEmail] = useState<string>(() => {
    return localStorage.getItem('EMIRATE_ADMIN_EMAIL') || 'admin@emiratedevs.com';
  });
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'pin'>('signin');
  const [emailInput, setEmailInput] = useState('admin@emiratedevs.com');
  const [passwordInput, setPasswordInput] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<any | null>(null);

  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Sync state
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const isConfigured = isSupabaseConfigured();

  // Check Supabase session on component mount
  useEffect(() => {
    async function checkAuthSession() {
      const { user, session } = await getSupabaseAuthSession();
      if (session && user) {
        setIsAuthenticated(true);
        setCurrentUser(user);
        const email = user.email || 'admin@emiratedevs.com';
        setAdminEmail(email);
        localStorage.setItem('EMIRATE_ADMIN_AUTH', 'true');
        localStorage.setItem('EMIRATE_ADMIN_EMAIL', email);
      }
    }
    checkAuthSession();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadInquiriesData();
    }
  }, [isAuthenticated]);

  const loadInquiriesData = async () => {
    setLoading(true);
    const res = await fetchInquiriesFromSupabase();
    if (res.success && res.inquiries) {
      setInquiries(res.inquiries);
    }
    setLoading(false);
  };

  const handleSupabaseSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthNotice(null);

    if (!emailInput.trim() || !passwordInput) {
      setAuthError('Please enter both email and password.');
      return;
    }

    setAuthLoading(true);
    const res = await signInWithSupabase(emailInput.trim(), passwordInput);
    setAuthLoading(false);

    if (res.success) {
      setIsAuthenticated(true);
      setCurrentUser(res.user);
      const email = res.user?.email || emailInput.trim();
      setAdminEmail(email);
      setAuthNotice('Supabase Authentication successful!');
    } else {
      setAuthError(res.error || 'Invalid email or password. Please verify your credentials or create a new admin account.');
    }
  };

  const handleSupabaseSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthNotice(null);

    if (!emailInput.trim() || !passwordInput) {
      setAuthError('Please provide email and password.');
      return;
    }

    if (passwordInput.length < 6) {
      setAuthError('Password must be at least 6 characters long.');
      return;
    }

    setAuthLoading(true);
    const res = await signUpWithSupabase(emailInput.trim(), passwordInput);
    setAuthLoading(false);

    if (res.success) {
      if (res.session) {
        setIsAuthenticated(true);
        setCurrentUser(res.user);
        const email = res.user?.email || emailInput.trim();
        setAdminEmail(email);
      }
      setAuthNotice(res.notice || 'Admin account registered successfully!');
    } else {
      setAuthError(res.error || 'Failed to create Supabase admin user.');
    }
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === '1234' || pinInput.toLowerCase() === 'emirate' || pinInput === 'admin') {
      setIsAuthenticated(true);
      setAdminEmail('admin@emiratedevs.com');
      localStorage.setItem('EMIRATE_ADMIN_AUTH', 'true');
      localStorage.setItem('EMIRATE_ADMIN_EMAIL', 'admin@emiratedevs.com');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleDemoUnlock = () => {
    setIsAuthenticated(true);
    setAdminEmail('demo.admin@emiratedevs.com');
    localStorage.setItem('EMIRATE_ADMIN_AUTH', 'true');
    localStorage.setItem('EMIRATE_ADMIN_EMAIL', 'demo.admin@emiratedevs.com');
    setPinError(false);
  };

  const handleLogout = async () => {
    await signOutSupabase();
    setIsAuthenticated(false);
    setCurrentUser(null);
    setAdminEmail('');
    localStorage.removeItem('EMIRATE_ADMIN_AUTH');
    localStorage.removeItem('EMIRATE_ADMIN_EMAIL');
  };

  const handleStatusChange = async (submissionId: string, newStatus: string) => {
    // Optimistic UI update
    setInquiries(prev => prev.map(item => 
      item.submission_id === submissionId ? { ...item, status: newStatus } : item
    ));

    if (selectedInquiry && selectedInquiry.submission_id === submissionId) {
      setSelectedInquiry((prev: any) => ({ ...prev, status: newStatus }));
    }

    await updateInquiryStatus(submissionId, newStatus);
  };

  const handleSaveNotes = async () => {
    if (!selectedInquiry) return;
    setSavingNotes(true);
    
    await updateInquiryNotes(selectedInquiry.submission_id, editingNotes);
    
    setInquiries(prev => prev.map(item => 
      item.submission_id === selectedInquiry.submission_id ? { ...item, admin_notes: editingNotes } : item
    ));
    setSelectedInquiry((prev: any) => ({ ...prev, admin_notes: editingNotes }));
    
    setSavingNotes(false);
    setNotesSuccess(true);
    setTimeout(() => setNotesSuccess(false), 2500);
  };

  const handleDeleteInquiry = async (submissionId: string) => {
    if (!window.confirm('Are you sure you want to delete this inquiry record?')) return;
    
    setInquiries(prev => prev.filter(item => item.submission_id !== submissionId));
    if (selectedInquiry?.submission_id === submissionId) {
      setSelectedInquiry(null);
    }
    await deleteInquiryRecord(submissionId);
  };

  const handleSyncLocal = async () => {
    setSyncing(true);
    setSyncMessage(null);
    const res = await syncLocalInquiriesToSupabase();
    if (res.syncedCount > 0) {
      setSyncMessage(`Successfully synced ${res.syncedCount} offline record(s) to Supabase Cloud!`);
      await loadInquiriesData();
    } else if (res.errors.length > 0) {
      setSyncMessage(`Sync Warning: ${res.errors[0]}`);
    } else {
      setSyncMessage('All offline buffer records are already in Supabase DB.');
    }
    setSyncing(false);
    setTimeout(() => setSyncMessage(null), 4000);
  };

  const handleGenerateSampleData = () => {
    const samples = [
      {
        submission_id: `INQ-SAMPLE-${Math.floor(1000 + Math.random() * 9000)}`,
        name: 'Tariq Al-Mansoor',
        email: 'tariq@vertexcap.ae',
        company: 'Vertex Capital Partners',
        role: 'Managing Director & Head of Tech',
        phone: '+971 50 892 1430',
        project_type: 'Full-Stack Web App & Dashboard',
        budget: '$25,000 - $50,000',
        timeline: '1-2 Months (Rush Delivery)',
        description: 'We require an enterprise portfolio telemetry & asset management dashboard with real-time websocket metrics, PDF report generation, and role-based access for 40+ investment managers.',
        preferred_tech: ['Next.js 14', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Recharts'],
        status: 'new',
        admin_notes: 'Priority high-value client based in Dubai Financial Center. Requested intro call on Tuesday.',
        created_at: new Date(Date.now() - 1000 * 60 * 45).toISOString()
      },
      {
        submission_id: `INQ-SAMPLE-${Math.floor(1000 + Math.random() * 9000)}`,
        name: 'Sarah Jenkins',
        email: 's.jenkins@pulsehealth.co',
        company: 'PulseHealth AI',
        role: 'VP of Product',
        phone: '+1 (415) 890-3321',
        project_type: 'Cross-Platform Mobile App (iOS + Android)',
        budget: '$15,000 - $25,000',
        timeline: '2-3 Months',
        description: 'Looking to build a patient vitals tracking app with Bluetooth HealthKit integration, offline SQLite syncing, and custom animated charts using React Native & Expo.',
        preferred_tech: ['React Native & Expo', 'SQLite', 'Node.js & Express', 'Tailwind CSS'],
        status: 'contacted',
        admin_notes: 'Sent initial scope proposal and scheduling link.',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString()
      },
      {
        submission_id: `INQ-SAMPLE-${Math.floor(1000 + Math.random() * 9000)}`,
        name: 'Marcus Brody',
        email: 'marcus@vaultpay.io',
        company: 'VaultPay Technologies',
        role: 'Lead Architect',
        phone: '+44 20 7946 0912',
        project_type: 'API Backend & Cloud Microservice',
        budget: '$50,000+',
        timeline: 'Flexible',
        description: 'Need a dedicated Go / Node.js payment gateway microservice with Redis distributed locks, webhook retry queues, and PCI-DSS Level 1 compliance documentation.',
        preferred_tech: ['Node.js & Express', 'Go (Golang)', 'PostgreSQL', 'Docker', 'Redis'],
        status: 'quoted',
        admin_notes: 'Formal statement of work sent. Review meeting scheduled for Friday.',
        created_at: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString()
      }
    ];

    const existingLocal = JSON.parse(localStorage.getItem('LOCAL_INQUIRIES') || '[]');
    const merged = [...samples, ...existingLocal];
    localStorage.setItem('LOCAL_INQUIRIES', JSON.stringify(merged));
    loadInquiriesData();
  };

  const handleExportCSV = () => {
    if (inquiries.length === 0) return;
    
    const headers = ['Submission ID', 'Name', 'Email', 'Company', 'Role', 'Phone', 'Project Type', 'Budget', 'Timeline', 'Status', 'Created At', 'Description'];
    const rows = inquiries.map(item => [
      `"${item.submission_id || ''}"`,
      `"${(item.name || '').replace(/"/g, '""')}"`,
      `"${item.email || ''}"`,
      `"${(item.company || '').replace(/"/g, '""')}"`,
      `"${(item.role || '').replace(/"/g, '""')}"`,
      `"${item.phone || ''}"`,
      `"${item.project_type || ''}"`,
      `"${item.budget || ''}"`,
      `"${item.timeline || ''}"`,
      `"${item.status || 'new'}"`,
      `"${item.created_at || ''}"`,
      `"${(item.description || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Emirate_Devs_Inquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyEmailReply = (inquiry: any) => {
    const template = `Hi ${inquiry.name.split(' ')[0]},\n\nThank you for reaching out to Emirate Devs regarding your ${inquiry.project_type} project (${inquiry.submission_id}).\n\nWe have reviewed your requirements and budget bracket (${inquiry.budget}). Our engineering leads would love to schedule a brief 15-minute alignment call to dive deeper into your technical architecture and scope.\n\nYou can book a direct time with our lead architects here:\nhttps://emiratedevs.com/book\n\nBest regards,\nEmirate Devs Engineering Team\nhttps://emiratedevs.com`;
    navigator.clipboard.writeText(template);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Filter & Search Logic
  const filteredInquiries = useMemo(() => {
    return inquiries.filter(item => {
      const matchSearch = 
        !searchTerm || 
        (item.name && item.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.email && item.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.company && item.company.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.submission_id && item.submission_id.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchStatus = statusFilter === 'all' || (item.status || 'new') === statusFilter;
      const matchType = projectTypeFilter === 'all' || item.project_type === projectTypeFilter;

      return matchSearch && matchStatus && matchType;
    });
  }, [inquiries, searchTerm, statusFilter, projectTypeFilter]);

  // Metric Computations
  const stats = useMemo(() => {
    const total = inquiries.length;
    const newCount = inquiries.filter(i => (!i.status || i.status === 'new')).length;
    const contactedCount = inquiries.filter(i => i.status === 'contacted').length;
    const quotedCount = inquiries.filter(i => i.status === 'quoted' || i.status === 'closed').length;

    // Estimate total potential pipeline budget value
    let totalEstValue = 0;
    inquiries.forEach(i => {
      const b = i.budget || '';
      if (b.includes('50,000+')) totalEstValue += 50000;
      else if (b.includes('25,000 - $50,000')) totalEstValue += 37500;
      else if (b.includes('15,000 - $25,000')) totalEstValue += 20000;
      else if (b.includes('5,000 - $15,000')) totalEstValue += 10000;
      else if (b.includes('< $5,000')) totalEstValue += 3500;
      else totalEstValue += 15000;
    });

    return { total, newCount, contactedCount, quotedCount, totalEstValue };
  }, [inquiries]);

  // LOGIN / SUPABASE AUTH LOCK SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 font-sans relative overflow-hidden">
        {/* Background glow graphics */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative z-10 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-[1px] mx-auto shadow-xl shadow-blue-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[15px] flex items-center justify-center text-cyan-400">
                <ShieldCheck className="w-7 h-7" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Emirate Devs Admin</h2>
            <p className="text-slate-400 text-xs font-mono">Supabase Protected Admin Portal</p>
          </div>

          {/* Auth Mode Toggle Tabs */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800/80">
            <button
              type="button"
              onClick={() => { setAuthMode('signin'); setAuthError(null); setAuthNotice(null); }}
              className={`py-2 text-xs font-mono font-semibold rounded-lg transition-all ${
                authMode === 'signin' 
                  ? 'bg-blue-600 text-white shadow' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setAuthMode('signup'); setAuthError(null); setAuthNotice(null); }}
              className={`py-2 text-xs font-mono font-semibold rounded-lg transition-all ${
                authMode === 'signup' 
                  ? 'bg-blue-600 text-white shadow' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Error & Notice Banners */}
          {authError && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-start gap-2.5 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {authNotice && (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-start gap-2.5 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{authNotice}</span>
            </div>
          )}

          {/* SIGN IN FORM */}
          {authMode === 'signin' && (
            <form onSubmit={handleSupabaseSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">Admin Email</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="admin@emiratedevs.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono placeholder:text-slate-600 focus:outline-none focus:border-blue-500 text-xs"
                  />
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono placeholder:text-slate-600 focus:outline-none focus:border-blue-500 text-xs"
                  />
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {authLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Unlock className="w-4 h-4" />
                )}
                <span>{authLoading ? 'Verifying with Supabase Auth...' : 'Sign In with Supabase'}</span>
              </button>
            </form>
          )}

          {/* SIGN UP FORM */}
          {authMode === 'signup' && (
            <form onSubmit={handleSupabaseSignUp} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">New Admin Email</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="your.email@company.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono placeholder:text-slate-600 focus:outline-none focus:border-blue-500 text-xs"
                  />
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5">Set Password (min 6 chars)</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="••••••••••••"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono placeholder:text-slate-600 focus:outline-none focus:border-blue-500 text-xs"
                  />
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {authLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
                <span>{authLoading ? 'Creating User in Supabase...' : 'Register Supabase Admin User'}</span>
              </button>
            </form>
          )}

          {/* Return to website footer link */}
          <div className="pt-4 border-t border-slate-800/80">
            <button
              onClick={onBackToSite}
              className="w-full py-2 rounded-xl text-slate-400 hover:text-white text-xs font-mono transition-colors flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to Agency Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  // MAIN ADMIN DASHBOARD UI
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-16">
      
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            {/* Left Brand Badge */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-[1px] shadow-lg shadow-blue-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center text-blue-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-bold text-white tracking-tight">Emirate Devs</h1>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/30">
                    Admin Portal
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono">Inquiry Pipeline & Client Telemetry</p>
              </div>
            </div>

            {/* Right Quick Controls */}
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={onOpenSupabaseModal}
                className={`px-3 py-1.5 rounded-xl border text-xs font-mono flex items-center gap-1.5 transition-colors ${
                  isConfigured 
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20' 
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                <span>{isConfigured ? 'Supabase Connected' : 'Config Supabase DB'}</span>
              </button>

              <button
                onClick={handleSyncLocal}
                disabled={syncing}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors disabled:opacity-50"
                title="Sync offline local inquiries to Supabase cloud"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin text-cyan-400' : ''}`} />
                <span className="hidden md:inline">Sync Buffer</span>
              </button>

              <button
                onClick={handleExportCSV}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors"
                title="Export inquiries to CSV"
              >
                <Download className="w-3.5 h-3.5 text-blue-400" />
                <span className="hidden md:inline">Export CSV</span>
              </button>

              <button
                onClick={onBackToSite}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md transition-all flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Agency Website
              </button>

              {/* Active Admin Session Badge */}
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                <span className="truncate max-w-[160px]" title={adminEmail}>{adminEmail}</span>
              </div>

              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-400 hover:text-rose-300 text-xs font-mono font-semibold transition-colors flex items-center gap-1.5"
                title="Sign out of Supabase Admin Session"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Main Admin Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Sync Toast Notification */}
        {syncMessage && (
          <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{syncMessage}</span>
          </div>
        )}

        {/* 1. Metric Overview Widgets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Widget 1: Total Submissions */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
              <span>Total Client Inquiries</span>
              <FileText className="w-4 h-4 text-blue-400" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-white">{stats.total}</span>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Live Data
              </span>
            </div>
            <p className="text-[11px] text-slate-400">All submissions ingested across web & mobile forms</p>
          </div>

          {/* Widget 2: Action Needed (New) */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
              <span>Pending Review (New)</span>
              <AlertCircle className="w-4 h-4 text-amber-400" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-amber-400">{stats.newCount}</span>
              <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                Action Required
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Awaiting initial engineering lead response</p>
          </div>

          {/* Widget 3: Est. Pipeline Value */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
              <span>Est. Pipeline Budget</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-emerald-400">
                ${(stats.totalEstValue / 1000).toFixed(0)}k+
              </span>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                Est. Value
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Aggregated client budget range potential</p>
          </div>

          {/* Widget 4: Quoted / Closed */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono">
              <span>Proposals & Quoted</span>
              <TrendingUp className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-3xl font-black text-indigo-400">{stats.quotedCount}</span>
              <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                In Scope
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Formal statements of work delivered</p>
          </div>

        </div>

        {/* 2. Search & Filter Controls */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search by client name, email, company, submission ID, keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs font-mono placeholder:text-slate-600 focus:outline-none focus:border-blue-500"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filter Dropdowns */}
            <div className="flex items-center gap-2 flex-wrap text-xs font-mono">
              
              {/* Status Filter */}
              <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-slate-400">Status:</span>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-transparent text-slate-200 focus:outline-none cursor-pointer"
                >
                  <option value="all" className="bg-slate-900 text-slate-200">All Statuses ({inquiries.length})</option>
                  <option value="new" className="bg-slate-900 text-amber-400">New / Unread</option>
                  <option value="contacted" className="bg-slate-900 text-blue-400">Contacted</option>
                  <option value="quoted" className="bg-slate-900 text-indigo-400">Quoted / SOW</option>
                  <option value="closed" className="bg-slate-900 text-emerald-400">Closed Won</option>
                  <option value="archived" className="bg-slate-900 text-slate-400">Archived</option>
                </select>
              </div>

              {/* Project Type Filter */}
              <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-slate-400">Type:</span>
                <select
                  value={projectTypeFilter}
                  onChange={(e) => setProjectTypeFilter(e.target.value)}
                  className="bg-transparent text-slate-200 focus:outline-none cursor-pointer"
                >
                  <option value="all" className="bg-slate-900">All Categories</option>
                  <option value="Full-Stack Web App & Dashboard" className="bg-slate-900">Full-Stack Web</option>
                  <option value="Cross-Platform Mobile App (iOS + Android)" className="bg-slate-900">Mobile Apps</option>
                  <option value="API Backend & Cloud Microservice" className="bg-slate-900">APIs & Backend</option>
                  <option value="Gemini AI & Multimodal Intelligence" className="bg-slate-900">AI Integration</option>
                  <option value="Architecture Audit & Advisory" className="bg-slate-900">Audit / Advisory</option>
                </select>
              </div>

              {/* Reload Button */}
              <button
                onClick={loadInquiriesData}
                disabled={loading}
                className="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                title="Refresh table data"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-blue-400' : ''}`} />
              </button>

            </div>

          </div>

          {/* Active Filter Info */}
          <div className="flex items-center justify-between text-slate-400 text-xs font-mono pt-1">
            <span>Showing <strong>{filteredInquiries.length}</strong> of <strong>{inquiries.length}</strong> inquiries</span>
            {inquiries.length === 0 && (
              <button
                onClick={handleGenerateSampleData}
                className="text-cyan-400 hover:underline flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Populate Sample Test Leads
              </button>
            )}
          </div>
        </div>

        {/* 3. Main Data Table or Cards View */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Table Container (2 cols on large screens) */}
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
            
            {loading ? (
              <div className="text-center py-20 font-mono text-slate-400 space-y-3">
                <RefreshCw className="w-8 h-8 text-blue-400 animate-spin mx-auto" />
                <p>Loading inquiries from database...</p>
              </div>
            ) : filteredInquiries.length === 0 ? (
              <div className="text-center py-20 px-4 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-500 mx-auto">
                  <Search className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-white text-base">No Inquiries Found</h3>
                  <p className="text-slate-400 text-xs max-w-sm mx-auto">
                    No client inquiry matches your active filters or search queries.
                  </p>
                </div>
                {inquiries.length === 0 && (
                  <button
                    onClick={handleGenerateSampleData}
                    className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono text-xs transition-colors inline-flex items-center gap-1.5 shadow-lg shadow-cyan-500/20"
                  >
                    <Plus className="w-4 h-4" />
                    Generate Sample Agency Leads
                  </button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-sans text-xs">
                  
                  {/* Table Header */}
                  <thead>
                    <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                      <th className="py-3 px-4">Ref ID / Client</th>
                      <th className="py-3 px-4">Project & Budget</th>
                      <th className="py-3 px-4">Timeline</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>

                  {/* Table Rows */}
                  <tbody className="divide-y divide-slate-800/80">
                    {filteredInquiries.map((inquiry) => {
                      const isSelected = selectedInquiry?.submission_id === inquiry.submission_id;
                      const status = inquiry.status || 'new';

                      return (
                        <tr
                          key={inquiry.submission_id || inquiry.id}
                          onClick={() => {
                            setSelectedInquiry(inquiry);
                            setEditingNotes(inquiry.admin_notes || '');
                          }}
                          className={`cursor-pointer transition-colors ${
                            isSelected 
                              ? 'bg-blue-600/10 border-l-2 border-l-blue-500' 
                              : 'hover:bg-slate-800/40'
                          }`}
                        >
                          {/* Client Info */}
                          <td className="py-3.5 px-4 space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                                {inquiry.submission_id || 'INQ'}
                              </span>
                              <span className="font-bold text-white text-sm">{inquiry.name}</span>
                            </div>
                            <div className="text-slate-400 text-[11px] flex items-center gap-2">
                              <span>{inquiry.email}</span>
                              {inquiry.company && (
                                <span className="text-slate-500">• {inquiry.company}</span>
                              )}
                            </div>
                          </td>

                          {/* Project & Budget */}
                          <td className="py-3.5 px-4 space-y-1">
                            <div className="text-slate-200 font-medium line-clamp-1">{inquiry.project_type}</div>
                            <div className="text-emerald-400 font-mono text-[11px] font-semibold">{inquiry.budget}</div>
                          </td>

                          {/* Timeline & Date */}
                          <td className="py-3.5 px-4 space-y-1 font-mono text-[11px]">
                            <div className="text-slate-300">{inquiry.timeline}</div>
                            <div className="text-slate-500 text-[10px]">
                              {inquiry.created_at ? new Date(inquiry.created_at).toLocaleDateString() : 'Recent'}
                            </div>
                          </td>

                          {/* Status Badge */}
                          <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                            <select
                              value={status}
                              onChange={(e) => handleStatusChange(inquiry.submission_id, e.target.value)}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border focus:outline-none cursor-pointer ${
                                status === 'new'
                                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                  : status === 'contacted'
                                  ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                                  : status === 'quoted'
                                  ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30'
                                  : status === 'closed'
                                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                  : 'bg-slate-800 text-slate-400 border-slate-700'
                              }`}
                            >
                              <option value="new" className="bg-slate-900 text-amber-400">New</option>
                              <option value="contacted" className="bg-slate-900 text-blue-400">Contacted</option>
                              <option value="quoted" className="bg-slate-900 text-indigo-400">Quoted</option>
                              <option value="closed" className="bg-slate-900 text-emerald-400">Closed</option>
                              <option value="archived" className="bg-slate-900 text-slate-400">Archived</option>
                            </select>
                          </td>

                          {/* Action Buttons */}
                          <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => {
                                  setSelectedInquiry(inquiry);
                                  setEditingNotes(inquiry.admin_notes || '');
                                }}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                                title="View full details"
                              >
                                <ChevronRight className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteInquiry(inquiry.submission_id)}
                                className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                                title="Delete record"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Inquiry Detail Drawer / Panel (1 col on large screens) */}
          <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6 sticky top-24">
            {selectedInquiry ? (
              <div className="space-y-6">
                
                {/* Header */}
                <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-slate-950 font-mono text-[10px] text-blue-400 border border-slate-800">
                        {selectedInquiry.submission_id}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full font-mono text-[10px] font-semibold ${
                        selectedInquiry.status === 'new'
                          ? 'bg-amber-500/10 text-amber-400'
                          : 'bg-emerald-500/10 text-emerald-400'
                      }`}>
                        {selectedInquiry.status || 'new'}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mt-1">{selectedInquiry.name}</h3>
                    <p className="text-xs text-slate-400 font-mono">{selectedInquiry.role || 'Client'} {selectedInquiry.company ? `at ${selectedInquiry.company}` : ''}</p>
                  </div>

                  <button
                    onClick={() => setSelectedInquiry(null)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Contact Coordinates */}
                <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="flex items-center gap-2 text-slate-400">
                      <Mail className="w-3.5 h-3.5 text-blue-400" /> Email:
                    </span>
                    <a href={`mailto:${selectedInquiry.email}`} className="text-blue-400 hover:underline">{selectedInquiry.email}</a>
                  </div>
                  {selectedInquiry.phone && (
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="flex items-center gap-2 text-slate-400">
                        <Phone className="w-3.5 h-3.5 text-emerald-400" /> Phone:
                      </span>
                      <span>{selectedInquiry.phone}</span>
                    </div>
                  )}
                  {selectedInquiry.company && (
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="flex items-center gap-2 text-slate-400">
                        <Building className="w-3.5 h-3.5 text-cyan-400" /> Company:
                      </span>
                      <span>{selectedInquiry.company}</span>
                    </div>
                  )}
                </div>

                {/* Project Requirements Breakdown */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                    Project Requirements
                  </h4>

                  <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                      <div className="text-[10px] text-slate-500">Budget Range</div>
                      <div className="text-emerald-400 font-bold">{selectedInquiry.budget}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                      <div className="text-[10px] text-slate-500">Target Timeline</div>
                      <div className="text-slate-200 font-bold">{selectedInquiry.timeline}</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                    <div className="text-[10px] text-slate-500 font-mono">Category / Scope Type</div>
                    <div className="text-slate-200 font-semibold text-xs">{selectedInquiry.project_type}</div>
                  </div>
                </div>

                {/* Requested Tech Badges */}
                {selectedInquiry.preferred_tech && selectedInquiry.preferred_tech.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                      Preferred Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedInquiry.preferred_tech.map((t: string, i: number) => (
                        <span key={i} className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[11px] font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Project Description Text */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                    Project Description
                  </h4>
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs leading-relaxed max-h-48 overflow-y-auto">
                    {selectedInquiry.description}
                  </div>
                </div>

                {/* Internal Admin Notes */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                      Internal Team Notes
                    </h4>
                    {notesSuccess && (
                      <span className="text-emerald-400 font-mono text-[11px] flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Saved!
                      </span>
                    )}
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Add private internal notes (e.g. SOW terms, call summary, key stakeholders)..."
                    value={editingNotes}
                    onChange={(e) => setEditingNotes(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs focus:outline-none focus:border-cyan-500 placeholder:text-slate-600"
                  />
                  <button
                    onClick={handleSaveNotes}
                    disabled={savingNotes}
                    className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs transition-colors flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    {savingNotes ? 'Saving Notes...' : 'Save Internal Notes'}
                  </button>
                </div>

                {/* Quick Client Email Reply Action */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <button
                    onClick={() => copyEmailReply(selectedInquiry)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                    {copiedEmail ? 'Response Email Copied!' : 'Copy Quick Response Email'}
                  </button>
                </div>

              </div>
            ) : (
              <div className="text-center py-16 space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
                  <FileText className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-white text-sm">Select an Inquiry</h4>
                <p className="text-slate-400 text-xs max-w-xs mx-auto">
                  Click any client row in the table to view full project specifications, update status, or add internal notes.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
