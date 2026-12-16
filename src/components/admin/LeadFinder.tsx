import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Plus, X, ExternalLink, Search, Copy, Trash2, Edit3, Send, Check } from 'lucide-react';
import {
  Lead, LeadSettings, DEFAULT_SETTINGS, EMPTY_LEAD, STATUSES, TYPES, SOURCES, MODES,
  analyse, Analysis, Priority, Track, todayStr, daysAgo, shortDate,
  PLATFORMS, COMPANY_PLATFORMS, KEYWORDS, COMPANY_QUERIES, buildUrl, buildMessages,
} from '../../lib/leads';

interface Props {
  getToken: () => string | null;
  onUnauthorized: () => void;
}

type View = 'overview' | 'leads' | 'find' | 'outreach' | 'setup';
const VIEWS: { id: View; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'leads', label: 'All Leads' },
  { id: 'find', label: 'Find Leads' },
  { id: 'outreach', label: 'Outreach' },
  { id: 'setup', label: 'Setup' },
];

const SETTINGS_KEY = 'lead_settings_v1';

const card = 'bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none backdrop-blur-md border border-gray-200 dark:border-white/10 rounded-3xl';
const label = 'text-[10px] font-mono uppercase tracking-widest text-gray-500 dark:text-silver-400 mb-2 block';
const input = 'w-full p-3 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:border-blush-500 outline-none text-sm';
const btnGhost = 'inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/[0.08] text-gray-700 dark:text-white text-[10px] font-bold uppercase tracking-wider transition-colors';
const btnPrimary = 'inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blush-500 to-rose-500 text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink hover:-translate-y-0.5 transition-all';
const h2 = 'font-display font-bold text-gray-900 dark:text-white text-lg';
const muted = 'text-gray-500 dark:text-silver-400';

const PRI: Record<Priority, { text: string; cls: string }> = {
  hi: { text: 'High', cls: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' },
  med: { text: 'Medium', cls: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30' },
  lo: { text: 'Low', cls: 'bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-silver-400 border-gray-200 dark:border-white/10' },
  na: { text: 'Unscored', cls: 'bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-silver-400 border-gray-200 dark:border-white/10' },
};
const TRACK_DOT: Record<Track, string> = { Flutter: 'bg-sky-400', Laravel: 'bg-orange-500', MERN: 'bg-emerald-500', Other: 'bg-gray-400' };

const PriorityPill: React.FC<{ p: Priority }> = ({ p }) => (
  <span className={`inline-block px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase tracking-wider ${PRI[p].cls}`}>{PRI[p].text}</span>
);
const TrackTag: React.FC<{ t: Track }> = ({ t }) => (
  <span className={`inline-flex items-center gap-1.5 text-xs ${muted}`}><i className={`w-2 h-2 rounded-full ${TRACK_DOT[t]}`} />{t}</span>
);

interface Row { l: Lead; a: Analysis }

export const LeadFinder: React.FC<Props> = ({ getToken, onUnauthorized }) => {
  const [view, setView] = useState<View>('overview');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [settings, setSettings] = useState<LeadSettings>(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
    } catch { return DEFAULT_SETTINGS; }
  });
  const [modal, setModal] = useState<Lead | null>(null);
  const [filter, setFilter] = useState({ status: 'All', track: 'All', q: '' });
  const [findTrack, setFindTrack] = useState<string>('Flutter');
  const [outId, setOutId] = useState('');
  const [toast, setToast] = useState('');

  const tokenRef = useRef(getToken);
  const unauthRef = useRef(onUnauthorized);
  tokenRef.current = getToken;
  unauthRef.current = onUnauthorized;

  const say = (msg: string) => { setToast(msg); window.setTimeout(() => setToast(''), 2200); };

  const api = useCallback(async (method: string, body?: unknown) => {
    setError('');
    const res = await fetch('/api/admin/leads', {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tokenRef.current()}` },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 401) { unauthRef.current(); throw new Error('Unauthorized'); }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api('GET');
      setLeads(data.leads || []);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'Failed to load leads');
    } finally {
      setLoading(false);
    }
  }, [api]);

  useEffect(() => { load(); }, [load]);

  const patchSettings = (p: Partial<LeadSettings>) => {
    const next = { ...settings, ...p };
    setSettings(next);
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  };

  const saveLead = async (l: Lead, silent = false) => {
    try {
      const patch = l.status === 'Applied' && !l.applied ? { ...l, applied: todayStr() } : l;
      if (patch._id) {
        await api('PUT', { ...patch, id: patch._id });
      } else {
        await api('POST', patch);
      }
      await load();
      if (!silent) say('Lead saved');
    } catch (e) {
      say(e instanceof Error ? e.message : 'Could not save');
    }
  };

  const quick = (l: Lead, patch: Partial<Lead>, msg: string) => {
    // Update UI immediately, then persist once.
    setLeads((prev) => prev.map((x) => (x._id === l._id ? { ...x, ...patch } : x)));
    saveLead({ ...l, ...patch }, true).then(() => say(msg));
  };

  const removeLead = async (id: string) => {
    if (!confirm('Delete this lead?')) return;
    setLeads((prev) => prev.filter((x) => x._id !== id));
    try { await api('DELETE', { id }); say('Lead deleted'); }
    catch { load(); }
  };

  const rows: Row[] = useMemo(() => leads.map((l) => ({ l, a: analyse(l, settings) })), [leads, settings]);

  const today = todayStr();
  const appliedToday = rows.filter((r) => r.l.applied === today).length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex gap-1 bg-gray-100 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 p-1.5 rounded-full overflow-x-auto max-w-full">
          {VIEWS.map((v) => (
            <button key={v.id} onClick={() => setView(v.id)} className={`px-4 py-2 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${view === v.id ? 'bg-gray-900 dark:bg-white text-white dark:text-dark-900' : 'text-gray-500 dark:text-silver-400 hover:text-black dark:hover:text-white'}`}>
              {v.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={load} className={btnGhost} title="Refresh">↻</button>
          <button onClick={() => setModal(EMPTY_LEAD(settings.location))} className={btnPrimary}><Plus className="w-4 h-4" /> Add Lead</button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-sm">
          {error}
        </div>
      )}

      {loading && <p className={`text-sm ${muted}`}>Loading leads…</p>}

      {!loading && view === 'overview' && (
        <Overview
          rows={rows}
          settings={settings}
          appliedToday={appliedToday}
          quick={quick}
          goOutreach={(id) => { setOutId(id); setView('outreach'); }}
          goFind={() => setView('find')}
        />
      )}
      {!loading && view === 'leads' && (
        <LeadTable
          rows={rows}
          filter={filter}
          setFilter={setFilter}
          onEdit={setModal}
          onDelete={removeLead}
          onStatus={(l, status) => quick(l, status === 'Applied' && !l.applied ? { status, applied: todayStr() } : { status }, 'Status updated')}
          goOutreach={(id) => { setOutId(id); setView('outreach'); }}
        />
      )}
      {view === 'find' && <Find settings={settings} track={findTrack} setTrack={setFindTrack} setLocation={(location) => patchSettings({ location })} />}
      {!loading && view === 'outreach' && <Outreach leads={leads} settings={settings} outId={outId} setOutId={setOutId} say={say} />}
      {view === 'setup' && <Setup settings={settings} patch={patchSettings} />}

      {modal && (
        <LeadModal
          lead={modal}
          settings={settings}
          existingLeads={leads}
          onClose={() => setModal(null)}
          onSave={(l) => { setModal(null); saveLead(l); }}
        />
      )}

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[120] px-4 py-2 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-dark-900 text-xs font-bold tracking-wide shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
};

/* ---------------- Overview ---------------- */
const Overview: React.FC<{
  rows: Row[]; settings: LeadSettings; appliedToday: number;
  quick: (l: Lead, p: Partial<Lead>, msg: string) => void;
  goOutreach: (id: string) => void; goFind: () => void;
}> = ({ rows, settings, appliedToday, quick, goOutreach, goFind }) => {
  const waiting = rows.filter((r) => r.l.status === 'New' || r.l.status === 'Saved' || !r.l.status);
  const due = rows.filter((r) => r.a.action === 'Send follow-up').sort((a, b) => (a.a.due < b.a.due ? -1 : 1));
  const weekApplied = rows.filter((r) => { const d = daysAgo(r.l.applied); return d != null && d >= 0 && d <= 6; }).length;
  const top = [...waiting].sort((a, b) => b.a.score - a.a.score).slice(0, 5);

  const weeks = Array.from({ length: 8 }, () => 0);
  rows.forEach((r) => { const d = daysAgo(r.l.applied); if (d != null && d >= 0 && d < 56) weeks[7 - Math.floor(d / 7)]++; });
  const maxW = Math.max(settings.goal, ...weeks, 1);

  const stats: { label: string; value: string | number; alert?: boolean }[] = [
    { label: 'Total leads', value: rows.length },
    { label: 'Waiting to apply', value: waiting.length },
    { label: 'Applied today', value: appliedToday },
    { label: 'Applied this week', value: `${weekApplied} / ${settings.goal}` },
    { label: 'Follow-ups due', value: due.length, alert: due.length > 0 },
    { label: 'Interviews + Offers', value: rows.filter((r) => r.l.status === 'Interview' || r.l.status === 'Offer').length },
  ];

  if (!rows.length) {
    return (
      <div className={`${card} text-center py-20 px-6`}>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">No leads yet</h3>
        <p className={`text-sm mb-5 ${muted}`}>Open Find Leads, search a platform, then add what you find. Each lead is scored against your skills.</p>
        <button onClick={goFind} className={btnPrimary}>Find Leads</button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((s) => (
          <div key={s.label} className={`${card} p-5 !rounded-2xl`}>
            <p className={`text-3xl font-display font-black ${s.alert ? 'text-blush-500' : 'text-gray-900 dark:text-white'}`}>{s.value}</p>
            <p className="text-[10px] font-mono uppercase tracking-widest text-gray-500 dark:text-silver-400 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <section className={`${card} p-6`}>
            <h2 className={`${h2} mb-4`}>Apply to these next</h2>
            {top.length === 0 && <p className={`text-sm ${muted}`}>Nothing waiting.</p>}
            {top.map((r) => (
              <div key={r.l._id} className="flex items-center gap-4 py-3 border-t border-gray-100 dark:border-white/[0.06] first:border-t-0">
                <span className="font-mono font-bold text-xl w-10 text-right text-gray-900 dark:text-white">{r.a.scored ? r.a.score : '-'}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white truncate">{r.l.role || 'Untitled role'}</p>
                  <p className={`text-xs truncate ${muted}`}>{r.l.company} · {r.l.source} · <TrackTag t={r.a.track} /></p>
                </div>
                <div className="flex gap-2 shrink-0">
                  {r.l.link && <a href={r.l.link} target="_blank" rel="noreferrer" className={btnGhost}><ExternalLink className="w-3.5 h-3.5" /> Open</a>}
                  <button onClick={() => quick(r.l, { status: 'Applied', applied: todayStr() }, `Applied. Follow-up in ${settings.followDays} days`)} className={btnGhost}><Check className="w-3.5 h-3.5" /> Applied</button>
                </div>
              </div>
            ))}
          </section>

          <section className={`${card} p-6`}>
            <h2 className={`${h2} mb-4`}>Follow-ups due</h2>
            {due.length === 0 && <p className={`text-sm ${muted}`}>No follow-ups due today.</p>}
            {due.map((r) => (
              <div key={r.l._id} className="flex items-center gap-4 py-3 border-t border-gray-100 dark:border-white/[0.06] first:border-t-0">
                <span className="font-mono font-bold text-xl w-10 text-right text-blush-500">{shortDate(r.a.due)}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white truncate">{r.l.company}</p>
                  <p className={`text-xs truncate ${muted}`}>{r.l.role}{r.l.contact ? ` · ${r.l.contact}` : ''}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => goOutreach(r.l._id || '')} className={btnGhost}><Send className="w-3.5 h-3.5" /> Message</button>
                  <button onClick={() => quick(r.l, { status: 'Follow-up Sent' }, 'Follow-up logged')} className={btnGhost}><Check className="w-3.5 h-3.5" /> Sent</button>
                </div>
              </div>
            ))}
          </section>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <section className={`${card} p-6`}>
            <h2 className={`${h2} mb-4`}>Pipeline</h2>
            <div className="space-y-2.5">
              {STATUSES.map((s) => {
                const n = rows.filter((r) => (r.l.status || 'New') === s).length;
                return (
                  <div key={s} className="grid grid-cols-[110px_1fr_28px] items-center gap-3 text-xs">
                    <span className={muted}>{s}</span>
                    <div className="h-2 rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden"><div className="h-full bg-blush-500" style={{ width: `${rows.length ? (n / rows.length) * 100 : 0}%` }} /></div>
                    <span className="font-mono text-right text-gray-900 dark:text-white">{n}</span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className={`${card} p-6`}>
            <div className="flex justify-between items-baseline mb-4"><h2 className={h2}>Applications per week</h2><span className={`text-xs ${muted}`}>goal {settings.goal}</span></div>
            <div className="flex items-end gap-2 h-28">
              {weeks.map((c, i) => (
                <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                  <span className="text-[10px] font-mono text-gray-900 dark:text-white">{c}</span>
                  <div className={`w-full rounded-t ${c ? 'bg-blush-500' : 'bg-gray-100 dark:bg-white/5'}`} style={{ height: `${Math.max(4, (c / maxW) * 80)}px` }} />
                  <span className={`text-[9px] font-mono ${muted}`}>{i === 7 ? 'now' : `-${7 - i}w`}</span>
                </div>
              ))}
            </div>
          </section>

          <section className={`${card} p-6`}>
            <h2 className={`${h2} mb-4`}>Leads by stack</h2>
            <div className="space-y-2.5">
              {(['Flutter', 'Laravel', 'MERN', 'Other'] as Track[]).map((t) => {
                const n = rows.filter((r) => r.a.track === t).length;
                return (
                  <div key={t} className="grid grid-cols-[110px_1fr_28px] items-center gap-3 text-xs">
                    <TrackTag t={t} />
                    <div className="h-2 rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden"><div className={`h-full ${TRACK_DOT[t]}`} style={{ width: `${rows.length ? (n / rows.length) * 100 : 0}%` }} /></div>
                    <span className="font-mono text-right text-gray-900 dark:text-white">{n}</span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

/* ---------------- All leads ---------------- */
const LeadTable: React.FC<{
  rows: Row[]; filter: { status: string; track: string; q: string };
  setFilter: (f: { status: string; track: string; q: string }) => void;
  onEdit: (l: Lead) => void; onDelete: (id: string) => void; onStatus: (l: Lead, s: string) => void; goOutreach: (id: string) => void;
}> = ({ rows, filter, setFilter, onEdit, onDelete, onStatus, goOutreach }) => {
  const q = filter.q.trim().toLowerCase();
  const list = rows
    .filter((r) => (filter.status === 'All' || (r.l.status || 'New') === filter.status)
      && (filter.track === 'All' || r.a.track === filter.track)
      && (!q || `${r.l.company} ${r.l.role} ${r.l.skills} ${r.l.contact}`.toLowerCase().includes(q)))
    .sort((a, b) => {
      // Sort: due first, then priority by score
      const aDue = a.a.action === 'Send follow-up' ? 1 : 0;
      const bDue = b.a.action === 'Send follow-up' ? 1 : 0;
      if (aDue !== bDue) return bDue - aDue;
      return b.a.score - a.a.score;
    });
  const chip = (active: boolean) => `px-3 py-1.5 rounded-full border text-[11px] font-semibold transition-colors ${active ? 'bg-gray-900 dark:bg-white text-white dark:text-dark-900 border-transparent' : 'bg-white dark:bg-white/[0.03] border-gray-200 dark:border-white/10 text-gray-600 dark:text-silver-300 hover:bg-gray-100 dark:hover:bg-white/[0.08]'}`;

  return (
    <div>
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-silver-500" />
        <input type="text" placeholder="Search company, role, skill or contact" value={filter.q} onChange={(e) => setFilter({ ...filter, q: e.target.value })} className={`${input} pl-11`} />
      </div>
      <div className="flex flex-wrap gap-2 mb-5">
        {['All', 'Flutter', 'Laravel', 'MERN'].map((t) => <button key={t} onClick={() => setFilter({ ...filter, track: t })} className={chip(filter.track === t)}>{t}</button>)}
        <span className={`self-center ${muted}`}>|</span>
        {['All', ...STATUSES].map((s) => <button key={s} onClick={() => setFilter({ ...filter, status: s })} className={chip(filter.status === s)}>{s}</button>)}
      </div>
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="text-left text-[10px] font-mono uppercase tracking-widest text-gray-500 dark:text-silver-400 border-b border-gray-200 dark:border-white/10">
              {['Priority', 'Role', 'Stack', 'Match', 'Score', 'Status', 'Next action', ''].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {list.length === 0 && <tr><td colSpan={8} className={`px-4 py-10 text-center ${muted}`}>No leads match.</td></tr>}
            {list.map((r) => (
              <tr key={r.l._id} className="border-b border-gray-100 dark:border-white/[0.06] last:border-0">
                <td className="px-4 py-3"><PriorityPill p={r.a.priority} /></td>
                <td className="px-4 py-3"><p className="font-semibold text-gray-900 dark:text-white">{r.l.role || 'Untitled'}</p><p className={`text-xs ${muted}`}>{r.l.company} · {r.l.source}</p></td>
                <td className="px-4 py-3"><TrackTag t={r.a.track} /></td>
                <td className="px-4 py-3 font-mono">{r.a.scored ? `${Math.round(r.a.pct * 100)}%` : '-'}</td>
                <td className="px-4 py-3 font-mono font-bold text-gray-900 dark:text-white">{r.a.scored ? r.a.score : '-'}</td>
                <td className="px-4 py-3">
                  <select value={r.l.status || 'New'} onChange={(e) => onStatus(r.l, e.target.value)} className="p-1.5 rounded-lg text-xs bg-gray-50 dark:bg-dark-950 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white outline-none">
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td className={`px-4 py-3 text-xs ${r.a.action === 'Send follow-up' ? 'text-blush-500 font-bold' : muted}`}>
                  {r.a.action}
                  {r.a.due && r.l.status === 'Applied' ? <span className="block">due {shortDate(r.a.due)}</span> : null}
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1.5 justify-end">
                    {r.l.link && <a href={r.l.link} target="_blank" rel="noreferrer" className={btnGhost} title="Open posting"><ExternalLink className="w-3.5 h-3.5" /></a>}
                    <button onClick={() => goOutreach(r.l._id || '')} className={btnGhost} title="Write message"><Send className="w-3.5 h-3.5" /></button>
                    <button onClick={() => onEdit(r.l)} className={btnGhost} title="Edit"><Edit3 className="w-3.5 h-3.5" /></button>
                    <button onClick={() => onDelete(r.l._id || '')} className={`${btnGhost} !text-rose-500`} title="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ---------------- Find ---------------- */
const Find: React.FC<{ settings: LeadSettings; track: string; setTrack: (t: string) => void; setLocation: (l: string) => void }> = ({ settings, track, setTrack, setLocation }) => {
  const link = 'px-2.5 py-1 rounded-lg border border-gray-200 dark:border-white/10 text-[11px] font-semibold text-blush-600 dark:text-blush-400 hover:bg-blush-500/10 transition-colors';
  const tabs = [...Object.keys(KEYWORDS), 'Companies'];
  const rowsFor: [string, [string, string][]][] = track === 'Companies'
    ? COMPANY_QUERIES.map((q) => [q, COMPANY_PLATFORMS])
    : (KEYWORDS[track] || []).map((k) => [k, PLATFORMS]);
  return (
    <section className={`${card} p-6`}>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <h2 className={h2}>Search every platform in one click</h2>
          <p className={`text-sm ${muted}`}>Past-week filters are built in. Links open in a new tab.</p>
        </div>
        <label className="w-full sm:w-56"><span className={label}>Location</span>
          <input type="text" value={settings.location} onChange={(e) => setLocation(e.target.value)} className={input} />
        </label>
      </div>
      <div className="flex flex-wrap gap-2 mb-5">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTrack(t)} className={`px-4 py-2 rounded-full border text-[11px] font-mono font-semibold uppercase tracking-wider transition-colors ${track === t ? 'bg-blush-500 border-blush-500 text-white shadow-glow-pink' : 'bg-white dark:bg-white/[0.03] border-gray-200 dark:border-white/10 text-gray-600 dark:text-silver-300'}`}>{t}</button>
        ))}
      </div>
      {track === 'Companies' && <p className={`text-sm mb-3 ${muted}`}>Find companies to message directly, even with no opening posted.</p>}
      {rowsFor.map(([kw, plats]) => (
        <div key={kw} className="flex flex-wrap items-center gap-2 py-3 border-t border-gray-100 dark:border-white/[0.06] first:border-t-0">
          <span className="w-full sm:w-52 font-semibold text-sm text-gray-900 dark:text-white">{kw}</span>
          {plats.map(([name, tpl]) => <a key={name} href={buildUrl(tpl, kw, settings.location)} target="_blank" rel="noreferrer" className={link}>{name}</a>)}
        </div>
      ))}
      <p className={`text-xs mt-4 ${muted}`}>Found something? Press Add Lead, paste its skills, and it is scored against your stack.</p>
    </section>
  );
};

/* ---------------- Outreach ---------------- */
const Outreach: React.FC<{ leads: Lead[]; settings: LeadSettings; outId: string; setOutId: (id: string) => void; say: (m: string) => void }> = ({ leads, settings, outId, setOutId, say }) => {
  if (!leads.length) return <div className={`${card} p-10 text-center ${muted}`}>Add a lead first. Messages are written from its company, role and contact.</div>;
  const sorted = [...leads].sort((a, b) => (a.company || '').localeCompare(b.company || ''));
  const cur = sorted.find((l) => l._id === outId) || sorted[0];
  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); say('Copied'); } catch { say('Select the text and copy it'); }
  };
  return (
    <section className={`${card} p-6`}>
      <label className="block max-w-md mb-2"><span className={label}>Lead</span>
        <select value={cur._id} onChange={(e) => setOutId(e.target.value)} className={`${input} dark:bg-dark-950`}>
          {sorted.map((l) => <option key={l._id} value={l._id}>{l.company} - {l.role}</option>)}
        </select>
      </label>
      <p className={`text-xs mb-6 ${muted}`}>Messages only claim what is on your resume. Add portfolio, GitHub and LinkedIn links under Setup.</p>
      <div className="space-y-6">
        {buildMessages(cur, settings).map((m) => (
          <div key={m.title}>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-bold text-gray-900 dark:text-white">{m.title}</h3>
              <button onClick={() => copy(m.body)} className={btnGhost}><Copy className="w-3.5 h-3.5" /> Copy</button>
            </div>
            <textarea readOnly value={m.body} rows={m.title.startsWith('LinkedIn') ? 4 : 10} className={`${input} resize-y leading-relaxed`} />
            {m.title.startsWith('LinkedIn') && <p className={`text-xs mt-1 ${muted}`}>{m.body.length} / 300 characters (LinkedIn limit)</p>}
          </div>
        ))}
      </div>
    </section>
  );
};

/* ---------------- Setup ---------------- */
const Setup: React.FC<{ settings: LeadSettings; patch: (p: Partial<LeadSettings>) => void }> = ({ settings, patch }) => {
  const parsedSkills = settings.skills
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => l.split(':')[0].trim())
    .filter(Boolean);

  const text = (k: 'name' | 'phone' | 'portfolio' | 'github' | 'linkedin' | 'location', title: string) => (
    <label key={k}><span className={label}>{title}</span><input type="text" value={settings[k]} onChange={(e) => patch({ [k]: e.target.value })} className={input} /></label>
  );
  const num = (k: 'followDays' | 'goal' | 'threshold' | 'hi' | 'med', title: string) => (
    <label key={k}><span className={label}>{title}</span><input type="number" min={1} value={settings[k]} onChange={(e) => patch({ [k]: Math.max(1, parseFloat(e.target.value) || 1) })} className={input} /></label>
  );
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <section className={`${card} p-6`}>
          <h2 className={`${h2} mb-1`}>Your details</h2><p className={`text-xs mb-4 ${muted}`}>Used in outreach messages. Saved in this browser.</p>
          <div className="grid sm:grid-cols-2 gap-4">{text('name', 'Name')}{text('phone', 'Phone')}{text('portfolio', 'Portfolio URL')}{text('github', 'GitHub URL')}{text('linkedin', 'LinkedIn URL')}{text('location', 'Default location')}</div>
        </section>
        <section className={`${card} p-6`}>
          <h2 className={`${h2} mb-4`}>Targets</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {num('followDays', 'Follow up after (days)')}{num('goal', 'Applications per week')}{num('threshold', 'Skill weight for 100% match')}{num('hi', 'High priority from score')}{num('med', 'Medium priority from score')}
          </div>
          <p className={`text-xs mt-4 ${muted}`}>Score = match % x 60, plus work mode (remote 25, hybrid 20, onsite 15), plus freshness (15 within 7 days, 8 within 14).</p>
        </section>
      </div>
      <section className={`${card} p-6`}>
        <h2 className={`${h2} mb-1`}>Skills and weights</h2><p className={`text-xs mb-4 ${muted}`}>name:weight, one per line. Matched against each lead's role and skills text.</p>
        <textarea value={settings.skills} onChange={(e) => patch({ skills: e.target.value })} spellCheck={false} className={`${input} min-h-[380px] font-mono`} />
        <p className={`text-xs mt-2 ${muted}`}>Parsed skills: <b className="font-mono">{parsedSkills.length}</b></p>
      </section>
    </div>
  );
};

/* ---------------- Add / edit modal ---------------- */
const SENT_STATUSES = ['Applied', 'Follow-up Sent', 'Interview', 'Offer'];

const normalizeLink = (v: string) => {
  const t = v.trim();
  return t && !/^https?:\/\//i.test(t) ? `https://${t}` : t;
};

const FormSection: React.FC<{ title: string; hint?: string; children: React.ReactNode }> = ({ title, hint, children }) => (
  <section>
    <div className="mb-3">
      <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-900 dark:text-white">{title}</h3>
      {hint && <p className={`text-xs mt-1 ${muted}`}>{hint}</p>}
    </div>
    <div className="grid sm:grid-cols-2 gap-4">{children}</div>
  </section>
);

const LeadModal: React.FC<{
  lead: Lead; settings: LeadSettings; existingLeads: Lead[];
  onClose: () => void; onSave: (l: Lead) => void;
}> = ({ lead, settings, existingLeads, onClose, onSave }) => {
  const [f, setF] = useState<Lead>(lead);
  const [error, setError] = useState('');
  const downOnBackdrop = useRef(false);
  const dirty = JSON.stringify(f) !== JSON.stringify(lead);
  const a = analyse(f, settings);
  const notSentYet = !f.status || f.status === 'New' || f.status === 'Saved';

  // Duplicate check
  const dup = existingLeads.find((l) => {
    if (l._id && l._id === f._id) return false; // editing itself
    const sameCompany = (l.company || '').toLowerCase().trim() === (f.company || '').toLowerCase().trim();
    const sameRole = (l.role || '').toLowerCase().trim() === (f.role || '').toLowerCase().trim();
    return sameCompany && sameRole && sameCompany;
  });

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const tryClose = useCallback(() => {
    if (dirty && !window.confirm('Discard your changes?')) return;
    onClose();
  }, [dirty, onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') tryClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tryClose]);

  const set = (k: keyof Lead, v: string) => {
    setError('');
    setF((p) => {
      const next = { ...p, [k]: v };
      if (k === 'status') {
        if (SENT_STATUSES.includes(v) && !next.applied) next.applied = todayStr();
        if (v === 'New' || v === 'Saved') next.applied = '';
      }
      return next;
    });
  };

  const txt = (k: keyof Lead, title: string, o: { type?: string; wide?: boolean; disabled?: boolean; placeholder?: string; autoFocus?: boolean } = {}) => (
    <label key={k} className={o.wide ? 'sm:col-span-2' : ''}><span className={label}>{title}</span>
      <input type={o.type || 'text'} value={f[k] || ''} disabled={o.disabled} placeholder={o.placeholder} autoFocus={o.autoFocus}
        onChange={(e) => set(k, e.target.value)} className={`${input} disabled:opacity-40 disabled:cursor-not-allowed`} />
    </label>
  );
  const pick = (k: keyof Lead, title: string, opts: readonly string[]) => (
    <label key={k}><span className={label}>{title}</span>
      <select value={f[k] || opts[0]} onChange={(e) => set(k, e.target.value)} className={`${input} dark:bg-dark-950`}>{opts.map((o) => <option key={o}>{o}</option>)}</select>
    </label>
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.company.trim() && !f.role.trim()) { setError('Add a company or a role to save this lead.'); return; }
    if (dup) {
      if (!window.confirm(`A lead with "${f.company}" and "${f.role}" already exists. Save anyway?`)) return;
    }
    onSave({ ...f, link: normalizeLink(f.link) });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/60 dark:bg-black/80 backdrop-blur-sm"
      onMouseDown={(e) => { downOnBackdrop.current = e.target === e.currentTarget; }}
      onClick={(e) => { if (downOnBackdrop.current && e.target === e.currentTarget) tryClose(); downOnBackdrop.current = false; }}
    >
      <form
        onSubmit={submit}
        role="dialog" aria-modal="true" aria-labelledby="lead-form-title"
        className="relative flex flex-col w-full max-w-3xl max-h-[calc(100vh-1.5rem)] sm:max-h-[90vh] bg-white dark:bg-dark-900 border border-gray-200 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden"
      >
        <div className="h-1 shrink-0 bg-gradient-to-r from-blush-500 via-rose-500 to-blush-500" />

        <header className="shrink-0 flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-4 border-b border-gray-100 dark:border-white/[0.06]">
          <div>
            <h2 id="lead-form-title" className="text-2xl font-display font-black text-gray-900 dark:text-white">{lead._id ? 'Edit Lead' : 'Add Lead'}</h2>
            <p className={`text-xs mt-1 ${muted}`}>Only company or role is required. The score updates as you type.</p>
          </div>
          <button type="button" onClick={tryClose} aria-label="Close" className="p-2 rounded-full bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-500 dark:text-silver-400 transition-colors"><X className="w-5 h-5" /></button>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 sm:px-8 py-6 space-y-8">
          {dup && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-300 text-xs">
              ⚠️ Looks like a duplicate: <b>{dup.company}</b> — <b>{dup.role}</b> already exists in your list.
            </div>
          )}

          <FormSection title="Opportunity">
            {txt('company', 'Company', { autoFocus: true })}
            {txt('role', 'Role or opportunity')}
            {pick('type', 'Type', TYPES)}
            {pick('source', 'Source', SOURCES)}
            {txt('link', 'Link to the posting', { wide: true, placeholder: 'https://…' })}
            {txt('location', 'Location')}
            {pick('mode', 'Work mode', MODES)}
            {txt('salary', 'Salary or budget')}
          </FormSection>

          <FormSection title="Status and dates" hint="Picking Applied fills in today's date and starts the follow-up timer.">
            {pick('status', 'Status', STATUSES)}
            {txt('added', 'Date added', { type: 'date' })}
            {txt('applied', 'Date applied', { type: 'date', disabled: notSentYet })}
            {notSentYet && <p className={`text-xs self-end pb-3 ${muted}`}>Set the status to Applied to enter a date.</p>}
          </FormSection>

          <FormSection title="Contact">
            {txt('contact', 'Contact name', { placeholder: 'Used in message greetings' })}
            {txt('contactLink', 'Contact email or LinkedIn')}
          </FormSection>

          <FormSection title="Skills and notes" hint="Paste the requirements from the posting. They are matched against your skills to give the score.">
            <label className="sm:col-span-2"><span className={label}>Skills and requirements</span>
              <textarea value={f.skills} onChange={(e) => set('skills', e.target.value)} className={`${input} min-h-[110px]`} placeholder="Flutter, Dart, Firebase, REST APIs…" />
              <span className={`block text-xs mt-1.5 ${muted}`}>{a.hits.length ? `Matched: ${a.hits.join(', ')}` : 'No skills matched yet.'}</span>
            </label>
            <label className="sm:col-span-2"><span className={label}>Notes</span>
              <textarea value={f.notes} onChange={(e) => set('notes', e.target.value)} className={`${input} min-h-[70px]`} />
            </label>
          </FormSection>
        </div>

        <footer className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 border-t border-gray-100 dark:border-white/[0.06] bg-gray-50 dark:bg-white/[0.02]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            <TrackTag t={a.track} />
            <span>Match <b className="font-mono">{a.scored ? `${Math.round(a.pct * 100)}%` : '-'}</b></span>
            <span>Score <b className="font-mono">{a.scored ? a.score : '-'}</b></span>
            <PriorityPill p={a.priority} />
          </div>
          <div className="flex items-center gap-3 ml-auto">
            {error && <span role="alert" className="text-xs font-semibold text-rose-500">{error}</span>}
            <button type="button" onClick={tryClose} className={btnGhost}>Cancel</button>
            <button type="submit" className={btnPrimary}>Save Lead</button>
          </div>
        </footer>
      </form>
    </div>
  );
};