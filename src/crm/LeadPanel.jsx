import React, { useEffect, useState } from 'react';
import { useOverlay } from '../useOverlay';
import { FIELD, PRIMARY, SECONDARY, STATUSES, formatDate } from './shared';

const BLANK = {
  name: '',
  contact: '',
  requirement: '',
  message: '',
  status: 'new',
  follow_up_on: null,
};

export default function LeadPanel({ supabase, lead, onClose, onChanged }) {
  const isNew = !lead.id;
  const [saved] = useState(() =>
    Object.fromEntries(Object.keys(BLANK).map((key) => [key, lead[key] ?? BLANK[key]]))
  );
  const [form, setForm] = useState(saved);
  const [notes, setNotes] = useState([]);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const isDirty = JSON.stringify(form) !== JSON.stringify(saved) || note.trim() !== '';
  const close = () => {
    if (!isDirty || window.confirm('Close without saving your changes?')) onClose();
  };
  const panelRef = useOverlay(true, close);

  useEffect(() => {
    if (isNew) return;
    supabase
      .from('lead_notes')
      .select('*')
      .eq('lead_id', lead.id)
      .order('created_at', { ascending: false })
      .then((result) => {
        if (result.error) setError('Could not load notes.');
        else setNotes(result.data);
      });
  }, [supabase, lead.id, isNew]);

  const field = (key) => ({
    value: form[key] ?? '',
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
    className: FIELD,
  });

  // Saves the lead and any note typed in the box together.
  const handleSave = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const values = { ...form, follow_up_on: form.follow_up_on || null };
    const result = isNew
      ? await supabase.from('leads').insert({ ...values, source: 'manual' }).select().single()
      : await supabase.from('leads').update(values).eq('id', lead.id).select().single();
    if (result.error) {
      setBusy(false);
      setError('Could not save. Check your connection and try again.');
      return;
    }
    if (note.trim()) {
      const added = await supabase
        .from('lead_notes')
        .insert({ lead_id: result.data.id, body: note.trim() });
      if (added.error && !isNew) {
        setBusy(false);
        setError('The lead was saved, but the note was not. Try again.');
        return;
      }
      if (added.error) window.alert('The lead was saved, but the note was not. Open it to add the note.');
    }
    onChanged();
  };

  const handleDelete = async () => {
    if (!window.confirm(`Permanently delete ${lead.name} and all notes? This cannot be undone.`)) return;
    setBusy(true);
    const result = await supabase.from('leads').delete().eq('id', lead.id);
    if (result.error) {
      setBusy(false);
      setError('Could not delete. Try again.');
      return;
    }
    onChanged();
  };

  const contactLink = saved.contact.includes('@')
    ? { href: `mailto:${saved.contact.trim()}`, label: 'Email' }
    : { href: `tel:${saved.contact.replace(/[^+\d]/g, '')}`, label: 'Call' };

  return (
    <div onClick={close} className="fixed inset-0 z-50 bg-black/50 flex justify-end">
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={isNew ? 'Add lead' : lead.name}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg h-full overflow-y-auto bg-[#F5F4F1] p-5 sm:p-7 outline-none"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="min-w-0">
            <h2 className="font-heading text-2xl font-bold break-words">
              {isNew ? 'Add lead' : lead.name}
            </h2>
            {!isNew && (
              <p className="text-sm text-black/65">
                {lead.source === 'website' ? 'Website enquiry' : 'Added by hand'},{' '}
                {formatDate(lead.created_at)}
              </p>
            )}
          </div>
          <button type="button" onClick={close} className={SECONDARY}>
            Close
          </button>
        </div>

        {!isNew && (
          <a href={contactLink.href} className={`${SECONDARY} inline-block mb-5`}>
            {contactLink.label} {saved.contact}
          </a>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <label className="block text-sm font-medium">
              Status
              <select {...field('status')}>
                {STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-medium">
              Follow up on
              <input type="date" {...field('follow_up_on')} />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Name or business
            <input required pattern=".*\S.*" maxLength={200} {...field('name')} />
          </label>
          <label className="block text-sm font-medium">
            Phone or email
            <input required pattern=".*\S.*" maxLength={200} {...field('contact')} />
          </label>
          <label className="block text-sm font-medium">
            Requirement
            <input maxLength={500} placeholder="For example 12 x 5L" {...field('requirement')} />
          </label>
          <label className="block text-sm font-medium">
            Customer message
            <textarea rows={3} maxLength={4000} {...field('message')} />
          </label>
          <label className="block text-sm font-medium">
            Add a note
            <textarea
              rows={3}
              maxLength={4000}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="What was discussed?"
              className={FIELD}
            />
          </label>
          {error && <p role="alert" className="text-sm font-semibold text-[#C00712]">{error}</p>}
          <div className="flex items-center justify-between gap-3">
            <button type="submit" disabled={busy} className={PRIMARY}>
              {busy ? 'Saving…' : 'Save'}
            </button>
            {!isNew && (
              <button type="button" disabled={busy} onClick={handleDelete} className={SECONDARY}>
                Delete lead
              </button>
            )}
          </div>
        </form>

        {notes.length > 0 && (
          <section className="mt-8">
            <h3 className="font-heading text-lg font-bold mb-3">Notes</h3>
            <ul className="space-y-3">
              {notes.map((n) => (
                <li key={n.id} className="bg-white border border-black/10 rounded-lg p-3.5">
                  <p className="text-sm whitespace-pre-wrap break-words">{n.body}</p>
                  <p className="mt-2 text-xs text-black/65">
                    {n.author_email}, {formatDate(n.created_at)}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
