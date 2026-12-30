export const STATUSES = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'quoted', label: 'Quoted' },
  { id: 'won', label: 'Won' },
  { id: 'lost', label: 'Lost' },
];

const BUTTON =
  'px-4 py-2.5 rounded-lg text-sm font-semibold cursor-pointer disabled:opacity-60 disabled:cursor-wait';
export const PRIMARY = `${BUTTON} bg-[#D10813] hover:bg-[#A8060F] text-white`;
export const SECONDARY = `${BUTTON} bg-white border border-black/20 hover:border-black/50`;
export const FIELD =
  'mt-1 block w-full px-3.5 py-2.5 bg-white border border-black/25 rounded-lg text-base font-normal';

export const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

// Local date as YYYY-MM-DD, the same shape as follow_up_on.
const today = () => new Date().toLocaleDateString('en-CA');

export const isDue = (lead) =>
  Boolean(lead.follow_up_on) &&
  lead.follow_up_on <= today() &&
  !['won', 'lost'].includes(lead.status);
