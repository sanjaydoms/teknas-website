import { SUPABASE_KEY, SUPABASE_URL } from './supabaseConfig';

// Resolves only once the enquiry is saved in the CRM.
export async function submitLead({ name, contact, requirement, message }) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ name, contact, requirement, message }),
    signal: AbortSignal.timeout(20000),
  });
  if (res.status !== 201) throw new Error(`Enquiry not saved (${res.status})`);
}
