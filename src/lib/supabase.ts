import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { InquiryFormData } from '../types/inquiry';

let supabaseInstance: SupabaseClient | null = null;
let cachedUrl = '';
let cachedKey = '';

export function getSupabaseCredentials() {
  let url = process.env.VITE_SUPABASE_URL || 
            process.env.SUPABASE_URL || 
            'https://qdewihbyblwqfqvgpvgt.supabase.co';
  
  let key = process.env.VITE_SUPABASE_ANON_KEY || 
            process.env.SUPABASE_ANON_KEY || 
            process.env.VITE_SUPABASE_PUBLISHABLE_KEY || 
            process.env.SUPABASE_PUBLISHABLE_KEY || 
            process.env.SUPABASE_SECRET_KEY || 
            process.env.SUPABASE_SERVICE_ROLE_KEY || 
            'sb_publishable_s0q6-NGLWO7l895gsiOHMg_mZIiyjHM';

  // Check window / localStorage in browser context
  if (typeof window !== 'undefined') {
    const win = window as any;
    const localUrl = localStorage.getItem('SUPABASE_URL') || win.SUPABASE_URL || win.VITE_SUPABASE_URL;
    const localKey = localStorage.getItem('SUPABASE_KEY') || 
                     localStorage.getItem('SUPABASE_ANON_KEY') || 
                     win.SUPABASE_KEY || 
                     win.SUPABASE_ANON_KEY || 
                     win.VITE_SUPABASE_ANON_KEY;
    if (localUrl) url = localUrl;
    if (localKey) key = localKey;
  }

  // Check globalThis fallback in Node/SSR context
  const globalObj = globalThis as any;
  if (!url && globalObj.__SUPABASE_URL) {
    url = globalObj.__SUPABASE_URL;
  }
  if (!key && globalObj.__SUPABASE_KEY) {
    key = globalObj.__SUPABASE_KEY;
  }

  // Synchronize process.env and globalThis
  if (url) {
    process.env.VITE_SUPABASE_URL = url;
    process.env.SUPABASE_URL = url;
    globalObj.__SUPABASE_URL = url;
  }
  if (key) {
    process.env.VITE_SUPABASE_ANON_KEY = key;
    process.env.SUPABASE_ANON_KEY = key;
    globalObj.__SUPABASE_KEY = key;
  }

  return { url: url.trim(), key: key.trim() };
}

export function isSupabaseConfigured(): boolean {
  const { url, key } = getSupabaseCredentials();
  return Boolean(url && key && url.startsWith('http'));
}

export function getSupabaseClient(): SupabaseClient | null {
  const { url, key } = getSupabaseCredentials();
  if (!url || !key) {
    supabaseInstance = null;
    return null;
  }

  // Re-initialize client if instance is null or credentials changed
  if (!supabaseInstance || url !== cachedUrl || key !== cachedKey) {
    try {
      supabaseInstance = createClient(url, key);
      cachedUrl = url;
      cachedKey = key;
    } catch (err) {
      console.error('Failed to initialize Supabase client:', err);
      supabaseInstance = null;
    }
  }

  return supabaseInstance;
}

export interface InquiryRecord extends InquiryFormData {
  id?: string;
  created_at?: string;
  status?: string;
  submission_id?: string;
}

export interface SaveInquiryResult {
  success: boolean;
  savedToSupabase: boolean;
  record?: any;
  error?: string;
  notice?: string;
}

/**
 * Tests connection to Supabase database and diagnoses errors.
 */
export async function testSupabaseConnection(): Promise<{ success: boolean; message: string; details?: any }> {
  const { url, key } = getSupabaseCredentials();
  if (!url || !key) {
    return { success: false, message: 'Supabase URL or Key is missing.' };
  }

  const client = getSupabaseClient();
  if (!client) {
    return { success: false, message: 'Could not create Supabase client instance.' };
  }

  try {
    const { data, error } = await client.from('inquiries').select('id').limit(1);
    if (error) {
      if (error.code === 'PGRST116' || error.message.includes('relation "inquiries" does not exist') || error.message.includes('does not exist')) {
        return { 
          success: false, 
          message: 'Table "inquiries" does not exist in your Supabase database. Please run the SQL script in Supabase SQL Editor.' 
        };
      }
      if (error.message.includes('permission denied') || error.code === '42501' || error.message.includes('row-level security') || error.message.includes('policy')) {
        return { 
          success: false, 
          message: 'Row Level Security (RLS) permission denied. Please run the SQL policies script in Supabase SQL Editor.' 
        };
      }
      if (error.message.includes('apikey') || error.message.includes('JWT') || error.message.includes('invalid') || error.code === 'PGRST301') {
        return {
          success: false,
          message: 'Invalid Supabase API Key. Please copy your "anon public" key from Supabase Dashboard → Project Settings → API.'
        };
      }
      return { success: false, message: `Supabase Error: ${error.message}` };
    }

    return { 
      success: true, 
      message: `Successfully connected to Supabase table "inquiries"! (${data?.length ?? 0} existing rows accessible)` 
    };
  } catch (err: any) {
    return { success: false, message: `Connection test failed: ${err?.message || 'Network error'}` };
  }
}

/**
 * Saves a new project inquiry submission to the Supabase 'inquiries' table.
 */
export async function saveInquiryToSupabase(data: InquiryFormData, submissionId: string): Promise<SaveInquiryResult> {
  const client = getSupabaseClient();
  
  const payload = {
    submission_id: submissionId,
    name: data.name,
    email: data.email,
    company: data.company || null,
    role: data.role || null,
    phone: data.phone || null,
    project_type: data.projectType,
    budget: data.budget,
    timeline: data.timeline,
    description: data.description,
    preferred_tech: data.preferredTech || [],
    status: 'new',
    created_at: new Date().toISOString(),
  };

  if (!client) {
    console.log('ℹ️ Supabase not configured. Saving locally.');
    saveToLocalStorage(payload);
    return { 
      success: true, 
      savedToSupabase: false, 
      record: payload, 
      error: 'Supabase credentials not configured.' 
    };
  }

  try {
    // Attempt 1: Standard insert with returning select
    const { data: insertedData, error } = await client
      .from('inquiries')
      .insert([payload])
      .select();

    if (!error && insertedData && insertedData.length > 0) {
      console.log('✅ Inquiry saved to Supabase successfully:', submissionId);
      return { success: true, savedToSupabase: true, record: insertedData[0] };
    }

    // Attempt 2: Plain insert without .select() (in case RLS blocks SELECT on returning)
    const { error: plainError } = await client
      .from('inquiries')
      .insert([payload]);

    if (!plainError) {
      console.log('✅ Inquiry plain insert to Supabase succeeded:', submissionId);
      return { success: true, savedToSupabase: true, record: payload };
    }

    const failureMsg = plainError?.message || error?.message || 'Permission denied or table does not exist';
    console.warn('⚠️ Supabase Cloud insert failed:', failureMsg);
    
    // Fallback: save to LocalStorage
    saveToLocalStorage(payload);

    return { 
      success: true, 
      savedToSupabase: false, 
      record: payload, 
      error: failureMsg,
      notice: `Saved locally. Run SQL schema in Supabase SQL Editor to enable cloud persistence: ${failureMsg}` 
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('Error saving to Supabase:', message);
    saveToLocalStorage(payload);
    return { success: true, savedToSupabase: false, record: payload, error: message };
  }
}

function saveToLocalStorage(payload: any) {
  if (typeof window !== 'undefined') {
    try {
      const existing = JSON.parse(localStorage.getItem('LOCAL_INQUIRIES') || '[]');
      const filtered = existing.filter((i: any) => i.submission_id !== payload.submission_id);
      localStorage.setItem('LOCAL_INQUIRIES', JSON.stringify([payload, ...filtered]));
    } catch (e) {
      console.warn('Failed to write to localStorage:', e);
    }
  }
}

/**
 * Syncs any locally buffered inquiries to Supabase database once table/permissions are setup.
 */
export async function syncLocalInquiriesToSupabase(): Promise<{ syncedCount: number; errors: string[] }> {
  const client = getSupabaseClient();
  if (!client || typeof window === 'undefined') {
    return { syncedCount: 0, errors: ['Supabase client not available'] };
  }

  let localItems: any[] = [];
  try {
    localItems = JSON.parse(localStorage.getItem('LOCAL_INQUIRIES') || '[]');
  } catch {
    return { syncedCount: 0, errors: [] };
  }

  if (localItems.length === 0) {
    return { syncedCount: 0, errors: [] };
  }

  let syncedCount = 0;
  const errors: string[] = [];
  const remaining: any[] = [];

  for (const item of localItems) {
    try {
      const { error } = await client.from('inquiries').insert([item]);
      if (!error) {
        syncedCount++;
      } else {
        errors.push(error.message);
        remaining.push(item);
      }
    } catch (err: any) {
      errors.push(err?.message || 'Error syncing item');
      remaining.push(item);
    }
  }

  localStorage.setItem('LOCAL_INQUIRIES', JSON.stringify(remaining));
  return { syncedCount, errors };
}

/**
 * Retrieves inquiries from Supabase for admin review, with local backup merging.
 */
export async function fetchInquiriesFromSupabase() {
  const client = getSupabaseClient();
  let localItems: any[] = [];
  if (typeof window !== 'undefined') {
    try {
      localItems = JSON.parse(localStorage.getItem('LOCAL_INQUIRIES') || '[]');
    } catch {
      localItems = [];
    }
  }

  if (!client) {
    return { success: true, inquiries: localItems, localOnly: true, error: 'Credentials not configured' };
  }

  try {
    const { data, error } = await client
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Notice fetching inquiries from Supabase:', error.message);
      return { success: true, inquiries: localItems, error: error.message, isSupabaseError: true };
    }

    // Combine remote data and local backup data without duplicates
    const remoteIds = new Set((data || []).map((i: any) => i.submission_id));
    const uniqueLocal = localItems.filter((item: any) => !remoteIds.has(item.submission_id));
    const combined = [...(data || []), ...uniqueLocal];

    return { success: true, inquiries: combined, remoteCount: data?.length || 0, localCount: uniqueLocal.length };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to fetch inquiries';
    return { success: true, inquiries: localItems, error: message };
  }
}

/**
 * Updates status of an inquiry in Supabase & LocalStorage
 */
export async function updateInquiryStatus(submissionId: string, status: string): Promise<{ success: boolean; error?: string }> {
  // Update LocalStorage first
  if (typeof window !== 'undefined') {
    try {
      const local = JSON.parse(localStorage.getItem('LOCAL_INQUIRIES') || '[]');
      const updated = local.map((item: any) => item.submission_id === submissionId ? { ...item, status } : item);
      localStorage.setItem('LOCAL_INQUIRIES', JSON.stringify(updated));
    } catch (e) {
      console.warn('LocalStorage status update error:', e);
    }
  }

  const client = getSupabaseClient();
  if (!client) return { success: true };

  try {
    const { error } = await client
      .from('inquiries')
      .update({ status })
      .eq('submission_id', submissionId);

    if (error) {
      console.warn('Supabase status update error:', error.message);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message };
  }
}

/**
 * Updates internal admin notes of an inquiry in LocalStorage & Supabase
 */
export async function updateInquiryNotes(submissionId: string, adminNotes: string): Promise<{ success: boolean; error?: string }> {
  if (typeof window !== 'undefined') {
    try {
      const local = JSON.parse(localStorage.getItem('LOCAL_INQUIRIES') || '[]');
      const updated = local.map((item: any) => item.submission_id === submissionId ? { ...item, admin_notes: adminNotes } : item);
      localStorage.setItem('LOCAL_INQUIRIES', JSON.stringify(updated));
    } catch (e) {
      console.warn('LocalStorage notes update error:', e);
    }
  }

  const client = getSupabaseClient();
  if (!client) return { success: true };

  try {
    const { error } = await client
      .from('inquiries')
      .update({ admin_notes: adminNotes })
      .eq('submission_id', submissionId);

    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message };
  }
}

/**
 * Deletes or archives an inquiry record
 */
export async function deleteInquiryRecord(submissionId: string): Promise<{ success: boolean; error?: string }> {
  if (typeof window !== 'undefined') {
    try {
      const local = JSON.parse(localStorage.getItem('LOCAL_INQUIRIES') || '[]');
      const updated = local.filter((item: any) => item.submission_id !== submissionId);
      localStorage.setItem('LOCAL_INQUIRIES', JSON.stringify(updated));
    } catch (e) {
      console.warn('LocalStorage delete error:', e);
    }
  }

  const client = getSupabaseClient();
  if (!client) return { success: true };

  try {
    const { error } = await client
      .from('inquiries')
      .delete()
      .eq('submission_id', submissionId);

    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message };
  }
}

/**
 * Supabase Auth Helper Functions
 */

export async function signInWithSupabase(email: string, password: string): Promise<{ success: boolean; user?: any; session?: any; error?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { success: false, error: 'Supabase client is not configured. Please check API credentials.' };
  }

  try {
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem('EMIRATE_ADMIN_AUTH', 'true');
      localStorage.setItem('EMIRATE_ADMIN_EMAIL', data.user?.email || email);
    }

    return { success: true, user: data.user, session: data.session };
  } catch (err: any) {
    return { success: false, error: err?.message || 'An unexpected error occurred during login.' };
  }
}

export async function signUpWithSupabase(email: string, password: string): Promise<{ success: boolean; user?: any; session?: any; error?: string; notice?: string }> {
  const client = getSupabaseClient();
  if (!client) {
    return { success: false, error: 'Supabase client is not configured. Please check API credentials.' };
  }

  try {
    const { data, error } = await client.auth.signUp({
      email,
      password,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    if (typeof window !== 'undefined' && data.session) {
      localStorage.setItem('EMIRATE_ADMIN_AUTH', 'true');
      localStorage.setItem('EMIRATE_ADMIN_EMAIL', data.user?.email || email);
    }

    const notice = data.session 
      ? 'Admin account created and logged in!' 
      : 'Admin account created! If email confirmation is enabled in your Supabase project, check your inbox or log in.';

    return { success: true, user: data.user, session: data.session, notice };
  } catch (err: any) {
    return { success: false, error: err?.message || 'An unexpected error occurred during sign up.' };
  }
}

export async function signOutSupabase(): Promise<{ success: boolean; error?: string }> {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('EMIRATE_ADMIN_AUTH');
    localStorage.removeItem('EMIRATE_ADMIN_EMAIL');
  }

  const client = getSupabaseClient();
  if (!client) return { success: true };

  try {
    const { error } = await client.auth.signOut();
    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message };
  }
}

export async function getSupabaseAuthSession(): Promise<{ user: any | null; session: any | null }> {
  const client = getSupabaseClient();
  if (!client) return { user: null, session: null };

  try {
    const { data } = await client.auth.getSession();
    return { user: data.session?.user || null, session: data.session || null };
  } catch (err) {
    return { user: null, session: null };
  }
}

/**
 * SQL Schema migration setup code to display to developers
 */
export const SUPABASE_SQL_SCHEMA = `-- 1. Create inquiries table if not exists
CREATE TABLE IF NOT EXISTS inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  submission_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  role TEXT,
  phone TEXT,
  project_type TEXT NOT NULL,
  budget TEXT NOT NULL,
  timeline TEXT NOT NULL,
  description TEXT NOT NULL,
  preferred_tech TEXT[],
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Grant table permissions to public, anon, authenticated & service_role
GRANT ALL ON TABLE inquiries TO anon, authenticated, service_role, public;

-- 3. Enable Row Level Security (RLS)
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- 4. Drop existing policies to avoid duplicate name conflicts
DROP POLICY IF EXISTS "Allow public inserts for inquiries" ON inquiries;
DROP POLICY IF EXISTS "Allow public selects for inquiries" ON inquiries;
DROP POLICY IF EXISTS "Allow anon inserts" ON inquiries;
DROP POLICY IF EXISTS "Allow anon selects" ON inquiries;

-- 5. Create public policies for anon & public users
CREATE POLICY "Allow public inserts for inquiries" 
  ON inquiries 
  FOR INSERT 
  TO public 
  WITH CHECK (true);

CREATE POLICY "Allow public selects for inquiries" 
  ON inquiries 
  FOR SELECT 
  TO public 
  USING (true);

-- Optional: If RLS is still causing issues in Supabase, you can temporarily disable RLS:
-- ALTER TABLE inquiries DISABLE ROW LEVEL SECURITY;
`;
