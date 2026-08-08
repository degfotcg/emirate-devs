import React, { useState, useEffect } from 'react';
import { Database, CheckCircle2, Copy, Check, ExternalLink, ShieldAlert, RefreshCw, X, Server, Layers, UploadCloud, AlertTriangle, PlayCircle } from 'lucide-react';
import { isSupabaseConfigured, getSupabaseCredentials, SUPABASE_SQL_SCHEMA, fetchInquiriesFromSupabase, syncLocalInquiriesToSupabase, testSupabaseConnection } from '../lib/supabase';

interface SupabaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupabaseModal: React.FC<SupabaseModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [credentials, setCredentials] = useState({ url: '', key: '' });
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [supabaseErrorMsg, setSupabaseErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'guide' | 'sql' | 'inquiries'>('guide');
  const [inputUrl, setInputUrl] = useState('');
  const [inputKey, setInputKey] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    if (isOpen) {
      const isConfig = isSupabaseConfigured();
      setConfigured(isConfig);
      const creds = getSupabaseCredentials();
      setCredentials(creds);
      setInputUrl(creds.url);
      setInputKey(creds.key);

      if (isConfig) {
        loadInquiries();
      }
    }
  }, [isOpen]);

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);
    const res = await testSupabaseConnection();
    setTestResult(res);
    setTesting(false);
  };

  const handleSaveDirectCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl || !inputKey) return;
    
    localStorage.setItem('SUPABASE_URL', inputUrl.trim());
    localStorage.setItem('SUPABASE_KEY', inputKey.trim());
    
    // Force reload client credentials
    const creds = getSupabaseCredentials();
    setCredentials(creds);
    const isConfig = isSupabaseConfigured();
    setConfigured(isConfig);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);

    if (isConfig) {
      loadInquiries();
    }
  };

  const loadInquiries = async () => {
    setLoading(true);
    setSupabaseErrorMsg(null);
    const res = await fetchInquiriesFromSupabase();
    if (res.success && res.inquiries) {
      setInquiries(res.inquiries);
      if (res.error) {
        setSupabaseErrorMsg(res.error);
      }
    }
    setLoading(false);
  };

  const handleSyncToSupabase = async () => {
    setSyncing(true);
    setSyncResult(null);
    const res = await syncLocalInquiriesToSupabase();
    if (res.syncedCount > 0) {
      setSyncResult({
        type: 'success',
        message: `Successfully synced ${res.syncedCount} local inquiry record(s) to Supabase cloud table!`
      });
      await loadInquiries();
    } else if (res.errors.length > 0) {
      setSyncResult({
        type: 'error',
        message: `Sync failed: ${res.errors[0]}. Make sure you run the SQL Migration script in Supabase SQL Editor.`
      });
    } else {
      setSyncResult({
        type: 'success',
        message: 'All records are already synced with Supabase!'
      });
    }
    setSyncing(false);
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white">Supabase Backend Integration</h3>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold ${
                  configured 
                    ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' 
                    : 'bg-amber-500/10 border border-amber-500/30 text-amber-400'
                }`}>
                  {configured ? 'Connected' : 'Environment Variables Needed'}
                </span>
              </div>
              <p className="text-xs text-slate-400">Connect your Supabase PostgreSQL database for persistent inquiry storage</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-6 pt-3 gap-2 text-xs font-mono">
          <button
            onClick={() => setActiveTab('guide')}
            className={`pb-3 px-3 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'guide'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Server className="w-3.5 h-3.5" />
            Setup Instructions
          </button>
          <button
            onClick={() => setActiveTab('sql')}
            className={`pb-3 px-3 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'sql'
                ? 'border-emerald-500 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            SQL Schema Migration
          </button>
          {configured && (
            <button
              onClick={() => setActiveTab('inquiries')}
              className={`pb-3 px-3 border-b-2 font-semibold transition-colors flex items-center gap-2 ${
                activeTab === 'inquiries'
                  ? 'border-emerald-500 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              Live DB Submissions ({inquiries.length})
            </button>
          )}
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {activeTab === 'guide' && (
            <div className="space-y-6">
              
              {/* Status Banner */}
              {configured ? (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm text-emerald-400">Supabase Configured</h4>
                    <p className="mt-1 text-slate-300 text-xs">
                      Target Project: <code className="bg-slate-950 px-2 py-0.5 rounded text-emerald-400 font-mono">{credentials.url}</code>
                    </p>
                    <p className="mt-1 text-slate-400 text-xs">
                      All new project inquiries will write to your Supabase <code>inquiries</code> table.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleTestConnection}
                    disabled={testing}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold font-mono text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50 shrink-0"
                  >
                    <PlayCircle className={`w-3.5 h-3.5 ${testing ? 'animate-spin' : ''}`} />
                    {testing ? 'Testing...' : 'Test Connection'}
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-amber-400">Environment Variables Required</h4>
                    <p className="mt-1 text-slate-300 text-xs">
                      The code is ready to integrate with Supabase! Add your Supabase credentials below.
                    </p>
                  </div>
                </div>
              )}

              {/* Diagnostic Test Result Box */}
              {testResult && (
                <div className={`p-4 rounded-xl border flex items-start gap-3 font-mono text-xs animate-in fade-in ${
                  testResult.success
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                }`}>
                  {testResult.success ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1 flex-1">
                    <div className="font-bold">{testResult.success ? 'Connection Success!' : 'Connection Diagnostic Warning:'}</div>
                    <div>{testResult.message}</div>
                    {!testResult.success && (
                      <div className="pt-2">
                        <button
                          onClick={() => setActiveTab('sql')}
                          className="px-3 py-1 rounded bg-rose-500/20 border border-rose-500/30 text-rose-200 text-[11px] font-sans font-semibold hover:bg-rose-500/30"
                        >
                          View SQL Migration Script
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Supabase Error Alert Banner if permission denied or table missing */}
              {supabaseErrorMsg && (
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div className="space-y-2 flex-1">
                    <h4 className="font-bold text-sm text-rose-400">Supabase Database Notice</h4>
                    <p className="text-slate-300 text-xs">
                      Supabase returned: <code className="bg-slate-950 px-1.5 py-0.5 rounded text-rose-300 font-mono">{supabaseErrorMsg}</code>
                    </p>
                    <p className="text-slate-400 text-xs">
                      To fix this, go to the <strong>SQL Schema Migration</strong> tab above, copy the SQL script, and run it in your Supabase Dashboard → <strong>SQL Editor</strong>.
                    </p>
                    <button
                      onClick={() => setActiveTab('sql')}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/20 border border-rose-500/30 text-rose-200 font-semibold font-mono text-xs hover:bg-rose-500/30 transition-colors"
                    >
                      View & Copy SQL Migration Script
                    </button>
                  </div>
                </div>
              )}

              {/* Quick Connect Form */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-white flex items-center gap-2">
                    <Database className="w-4 h-4 text-emerald-400" />
                    Set Supabase API Credentials
                  </h4>
                  {saveSuccess && (
                    <span className="text-emerald-400 font-mono text-xs flex items-center gap-1 animate-in fade-in">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Saved & Connected!
                    </span>
                  )}
                </div>
                <p className="text-slate-400 text-xs">
                  Copy your <strong>Project URL</strong> and <strong>anon public API key</strong> from Supabase Dashboard → Project Settings → API:
                </p>

                <form onSubmit={handleSaveDirectCredentials} className="space-y-3 font-mono">
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">SUPABASE_URL</label>
                    <input
                      type="url"
                      placeholder="https://qdewihbyblwqfqvgpvgt.supabase.co"
                      value={inputUrl}
                      onChange={(e) => setInputUrl(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">SUPABASE_ANON_KEY (Public Key starting with eyJ...)</label>
                    <input
                      type="password"
                      placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                      value={inputKey}
                      onChange={(e) => setInputKey(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500 text-xs"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold font-sans text-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <Database className="w-4 h-4" />
                    Save Credentials & Connect DB
                  </button>
                </form>
              </div>

              {/* Step-by-Step Instructions */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-white uppercase tracking-wider text-[11px] font-mono">
                  3-Step Quickstart Guide
                </h4>

                <div className="space-y-3">
                  
                  {/* Step 1 */}
                  <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-emerald-400 font-bold">Step 1: Get Supabase Credentials</span>
                      <a
                        href="https://supabase.com/dashboard"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-mono"
                      >
                        Open Dashboard <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <p className="text-slate-400">
                      Open your project on Supabase, go to <strong>Project Settings → API</strong>, and copy your <code>URL</code> and <code>anon / public key</code>.
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-emerald-400 font-bold">Step 2: Run SQL Schema Migration</span>
                      <button
                        onClick={handleCopySql}
                        className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-mono"
                      >
                        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        {copied ? 'Copied!' : 'Copy SQL'}
                      </button>
                    </div>
                    <p className="text-slate-400">
                      In Supabase Dashboard, go to <strong>SQL Editor</strong>, paste the script from the <strong>SQL Schema Migration</strong> tab, and click <strong>Run</strong>. This enables public insert/select permissions on the <code>inquiries</code> table.
                    </p>
                  </div>

                  {/* Step 3 */}
                  <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 space-y-2">
                    <span className="font-mono text-emerald-400 font-bold">Step 3: Test & Sync Local Data</span>
                    <p className="text-slate-400 mb-2">
                      Click <strong>Sync Local to Supabase</strong> under Live Submissions to push any previously submitted inquiries straight to your cloud table!
                    </p>
                  </div>

                </div>
              </div>

            </div>
          )}

          {activeTab === 'sql' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-white">Database Migration SQL</h4>
                  <p className="text-slate-400 text-xs">Run this SQL script in your Supabase SQL Editor to prepare the table schema and set table access permissions.</p>
                </div>
                <button
                  onClick={handleCopySql}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold font-mono text-xs flex items-center gap-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied to Clipboard!' : 'Copy SQL Script'}
                </button>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300/90 overflow-x-auto">
                <pre>{SUPABASE_SQL_SCHEMA}</pre>
              </div>
            </div>
          )}

          {activeTab === 'inquiries' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-white">Live Inquiries in Supabase</h4>
                  <p className="text-slate-400 text-xs">Showing all records fetched from Supabase <code>inquiries</code> table.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleSyncToSupabase}
                    disabled={syncing}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold font-mono text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50"
                  >
                    <UploadCloud className={`w-3.5 h-3.5 ${syncing ? 'animate-bounce' : ''}`} />
                    {syncing ? 'Syncing...' : 'Sync Local to Supabase'}
                  </button>
                  <button
                    onClick={loadInquiries}
                    disabled={loading}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs flex items-center gap-1 transition-colors"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-emerald-400' : ''}`} />
                    Refresh
                  </button>
                </div>
              </div>

              {syncResult && (
                <div className={`p-3 rounded-xl border font-mono text-xs flex items-center gap-2 ${
                  syncResult.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                }`}>
                  {syncResult.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />}
                  {syncResult.message}
                </div>
              )}

              {supabaseErrorMsg && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs space-y-1 font-mono">
                  <div className="font-bold flex items-center gap-1.5 text-rose-400">
                    <AlertTriangle className="w-4 h-4" /> Supabase Database Notice:
                  </div>
                  <div>{supabaseErrorMsg}</div>
                  <div className="text-slate-400 text-[11px] pt-1">
                    Please copy and run the SQL script under the <strong>SQL Schema Migration</strong> tab in your Supabase SQL Editor to grant table permissions.
                  </div>
                </div>
              )}

              {inquiries.length === 0 ? (
                <div className="text-center py-12 bg-slate-950/50 rounded-xl border border-slate-800/80">
                  <Database className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <p className="text-slate-400 font-medium">No inquiries found yet</p>
                  <p className="text-slate-500 text-xs mt-1">Submit a test inquiry through the contact form to see live synchronization.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq, i) => (
                    <div key={inq.id || inq.submission_id || i} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-sm">{inq.name} ({inq.email})</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px]">
                          {inq.submission_id || 'ID'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-slate-400 font-mono text-[11px]">
                        <div>Project: <span className="text-slate-200">{inq.project_type}</span></div>
                        <div>Budget: <span className="text-emerald-400">{inq.budget}</span></div>
                      </div>
                      <p className="text-slate-300 text-xs line-clamp-2 bg-slate-900 p-2 rounded border border-slate-800">
                        {inq.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between font-mono text-xs">
          <div className="text-slate-500 flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${configured ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
            {configured ? 'Supabase Client Active' : 'Fallback Local Engine Active'}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
