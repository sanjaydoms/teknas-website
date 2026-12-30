import React, { useCallback, useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import TeknasLogo from '../components/TeknasLogo';
import { SUPABASE_KEY, SUPABASE_URL } from '../supabaseConfig';
import LeadPanel from './LeadPanel';
import { FIELD, PRIMARY, SECONDARY, STATUSES, formatDate, isDue } from './shared';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
const MAX_LEADS = 1000;

export default function CrmApp() {
  const [session, setSession] = useState(undefined); // undefined until checked

  useEffect(() => {
    document.title = 'Leads | TEKNAS CRM';
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F4F1] text-[#050505]">
      {session === undefined ? null : session ? (
        <Leads key={session.user.id} userId={session.user.id} email={session.user.email} />
      ) : (
        <SignIn />
      )}
    </div>
  );
}

function SignIn() {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError('');
    const result = await supabase.auth.signInWithPassword({
      email: form.get('email'),
      password: form.get('password'),
    });
    if (result.error) {
      setBusy(false);
      setError(
        result.error.code === 'invalid_credentials'
          ? 'That email and password do not match.'
          : 'Could not sign in. Check your connection and try again.'
      );
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-5">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <TeknasLogo />
        <h1 className="font-heading text-2xl font-bold">Sign in to leads</h1>
        <label className="block text-sm font-medium">
          Email
          <input name="email" type="email" required autoComplete="username" className={FIELD} />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className={FIELD}
          />
        </label>
        {error && <p role="alert" className="text-sm font-semibold text-[#C00712]">{error}</p>}
        <button type="submit" disabled={busy} className={`${PRIMARY} w-full`}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </main>
  );
}

function Leads({ userId, email }) {
  const [leads, setLeads] = useState(null);
  const [state, setState] = useState('loading'); // loading | ready | error | denied
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [openLead, setOpenLead] = useState(null); // a lead, or {} for a new one

  const load = useCallback(async () => {
    const member = await supabase.from('crm_members').select('user_id').eq('user_id', userId);
    if (member.error) return setState('error');
    if (member.data.length === 0) return setState('denied');
    const result = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(MAX_LEADS);
    if (result.error) return setState('error');
    setLeads(result.data);
    setState('ready');
  }, [userId]);

  // Refresh when coming back to the tab, so new enquiries show up.
  useEffect(() => {
    load();
    window.addEventListener('focus', load);
    return () => window.removeEventListener('focus', load);
  }, [load]);

  const all = leads ?? [];
  const filters = [
    { id: 'all', label: 'All', test: () => true },
    { id: 'due', label: 'Follow-up due', test: isDue },
    ...STATUSES.map((s) => ({ ...s, test: (lead) => lead.status === s.id })),
  ];
  const query = search.trim().toLowerCase();
  const visible = all.filter(
    (lead) =>
      filters.find((f) => f.id === filter).test(lead) &&
      [lead.name, lead.contact, lead.requirement, lead.message].some((v) =>
        v.toLowerCase().includes(query)
      )
  );

  return (
    <>
      <header className="bg-white border-b border-black/10">
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
          <TeknasLogo />
          <div className="flex items-center gap-4 text-sm min-w-0">
            <span className="hidden sm:block truncate text-black/65">{email}</span>
            <button type="button" onClick={() => supabase.auth.signOut()} className={SECONDARY}>
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-8 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h1 className="font-heading text-3xl font-bold">Leads</h1>
          {state !== 'denied' && (
            <button type="button" onClick={() => setOpenLead({})} className={PRIMARY}>
              Add lead
            </button>
          )}
        </div>

        {state === 'denied' && (
          <p>This login does not have access to leads. Ask the administrator to add you.</p>
        )}
        {state === 'loading' && <p className="text-black/65">Loading leads…</p>}
        {state === 'error' && (
          <p role="alert">
            Could not load leads.{' '}
            <button type="button" onClick={load} className="underline cursor-pointer">
              Try again
            </button>
          </p>
        )}

        {leads && state !== 'denied' && (
          <>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium border cursor-pointer ${
                    filter === f.id
                      ? 'bg-[#050505] border-[#050505] text-white'
                      : 'bg-white border-black/15 hover:border-black/40'
                  }`}
                >
                  {f.label} <span className="tabular-nums">{all.filter(f.test).length}</span>
                </button>
              ))}
            </div>
            <input
              type="search"
              aria-label="Search leads"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, email or product"
              className={FIELD}
            />
            {leads.length === MAX_LEADS && (
              <p className="text-sm">Showing the latest {MAX_LEADS} leads only.</p>
            )}

            {visible.length === 0 ? (
              <p className="py-10 text-center text-black/65">
                {all.length === 0
                  ? 'No leads yet. Website enquiries will appear here.'
                  : 'No leads match.'}
              </p>
            ) : (
              <ul className="bg-white border border-black/10 rounded-lg divide-y divide-black/10">
                {visible.map((lead) => (
                  <li key={lead.id}>
                    <button
                      type="button"
                      onClick={() => setOpenLead(lead)}
                      className="w-full text-left px-4 py-3.5 grid gap-x-5 gap-y-1 md:grid-cols-[1.3fr_1.5fr_7rem_10rem] md:items-center hover:bg-black/[0.03] cursor-pointer"
                    >
                      <span className="min-w-0">
                        <span className="block font-semibold truncate">{lead.name}</span>
                        <span className="block text-sm text-black/65 truncate">{lead.contact}</span>
                      </span>
                      <span className="text-sm line-clamp-2 break-words">
                        {lead.requirement || lead.message}
                      </span>
                      <span className="text-sm font-semibold">
                        {STATUSES.find((s) => s.id === lead.status).label}
                      </span>
                      <span className="text-sm text-black/65">
                        {formatDate(lead.created_at)}
                        {lead.follow_up_on && (
                          <span
                            className={`block ${isDue(lead) ? 'font-semibold text-[#C00712]' : ''}`}
                          >
                            Follow up {formatDate(`${lead.follow_up_on}T00:00`)}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </main>

      {openLead && (
        <LeadPanel
          supabase={supabase}
          lead={openLead}
          onClose={() => setOpenLead(null)}
          onChanged={() => {
            setOpenLead(null);
            load();
          }}
        />
      )}
    </>
  );
}
