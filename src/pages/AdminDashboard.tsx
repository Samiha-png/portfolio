import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LogOut, Mail, Reply, Archive, Trash2, Search, Inbox, 
  CheckCircle2, FolderGit2, Eye, EyeOff, Plus, X, ExternalLink, 
  Sparkles, UploadCloud, Download, Edit3, CheckSquare, Sun, Moon,
  Bell, ArrowRight, AlertCircle, Clock, Send
} from 'lucide-react';
import { PROJECTS as LEGACY_PROJECTS } from '../data/portfolioData';
import { LeadFinder } from '../components/admin/LeadFinder';

type Tab = 'inbox' | 'projects' | 'leads';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('inbox');
  const [isDark, setIsDark] = useState(true);

  const [submissions, setSubmissions] = useState<any[]>([]);
  const [counts, setCounts] = useState({ total: 0, new: 0, read: 0, replied: 0, archived: 0 });
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any | null>(null);
  const [inboxLoading, setInboxLoading] = useState(false);

  const [projects, setProjects] = useState<any[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ title: '', category: 'mern', description: '', tags: '', liveUrl: '', repoUrl: '' });
  const [syncing, setSyncing] = useState(false);

  // Daily digest stats from leads
  const [digestStats, setDigestStats] = useState<{
    dueFollowups: number; waitingToApply: number; interviews: number; totalLeads: number;
  } | null>(null);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const getToken = () => localStorage.getItem('admin_token');

  const logout = useCallback(() => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_expires');
    navigate('/admin');
  }, [navigate]);

  // Theme
  useEffect(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  // Auto-logout after 30 minutes of inactivity
  const resetTimer = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      alert('Session expired due to inactivity. Please log in again.');
      logout();
    }, 1800000);
  }, [logout]);

  useEffect(() => {
    const events = ['mousemove', 'keydown', 'click', 'scroll'];
    events.forEach((e) => document.addEventListener(e, resetTimer));
    resetTimer();
    return () => {
      events.forEach((e) => document.removeEventListener(e, resetTimer));
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [resetTimer]);

  // Fetch inbox
  const fetchSubmissions = useCallback(async () => {
    setInboxLoading(true);
    try {
      const query = new URLSearchParams({ status: filter, search });
      const res = await fetch(`/api/admin/submissions?${query}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (res.status === 401) return logout();
      const data = await res.json();
      setSubmissions(data.submissions || []);
      setCounts(data.counts || { total: 0, new: 0, read: 0, replied: 0, archived: 0 });
    } catch (err) { console.error(err); }
    finally { setInboxLoading(false); }
  }, [filter, search, logout]);

  // Fetch projects
  const fetchProjects = useCallback(async () => {
    setProjectsLoading(true);
    try {
      const res = await fetch('/api/projects?admin=true', {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (err) { console.error(err); }
    finally { setProjectsLoading(false); }
  }, []);

  // Fetch digest stats (always, regardless of tab)
  const fetchDigest = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/leads', {
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (!res.ok) return;
      const data = await res.json();
      const leads = data.leads || [];
      const today = new Date();

      const dueFollowups = leads.filter((l: any) => {
        if (l.status !== 'Applied' || !l.applied) return false;
        const due = new Date(new Date(l.applied).getTime() + 7 * 86400000);
        return due <= today;
      }).length;

      const waitingToApply = leads.filter(
        (l: any) => !l.status || l.status === 'New' || l.status === 'Saved'
      ).length;

      const interviews = leads.filter((l: any) => l.status === 'Interview').length;

      setDigestStats({
        dueFollowups,
        waitingToApply,
        interviews,
        totalLeads: leads.length,
      });
    } catch (err) { console.error(err); }
  }, []);

  useEffect(() => {
    if (!getToken()) return navigate('/admin');
    if (activeTab === 'inbox') fetchSubmissions();
    if (activeTab === 'projects') fetchProjects();
    fetchDigest();
  }, [fetchSubmissions, fetchProjects, fetchDigest, navigate, activeTab]);

  // --- Inbox actions ---
  const updateStatus = async (id: string, status: string) => {
    setSubmissions((prev) => prev.map((s) => (s._id === id ? { ...s, status } : s)));
    if (selected?._id === id) setSelected({ ...selected, status });
    try {
      await fetch('/api/admin/submissions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ id, status }),
      });
      fetchSubmissions();
    } catch (err) { console.error(err); }
  };

  const deleteSubmission = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    setSubmissions((prev) => prev.filter((s) => s._id !== id));
    if (selected?._id === id) setSelected(null);
    try {
      await fetch('/api/admin/submissions', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ id }),
      });
      fetchSubmissions();
    } catch (err) { console.error(err); }
  };

  const archiveAllRead = async () => {
    const readSubmissions = submissions.filter((s) => s.status === 'read');
    if (readSubmissions.length === 0) return alert('No read messages to archive.');
    if (!confirm(`Archive ${readSubmissions.length} read message(s)?`)) return;

    setSubmissions((prev) => prev.filter((s) => s.status !== 'read'));
    for (const s of readSubmissions) {
      await fetch('/api/admin/submissions', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ id: s._id, status: 'archived' }),
      });
    }
    fetchSubmissions();
  };

  const exportToCSV = () => {
    if (submissions.length === 0) return alert('No submissions to export.');
    const headers = ['Name', 'Email', 'Subject', 'Budget', 'Project Type', 'Status', 'Date'];
    const csvData = submissions.map((s) => [
      `"${s.name || ''}"`, `"${s.email || ''}"`, `"${(s.subject || '').replace(/"/g, '""')}"`,
      `"${s.budget || ''}"`, `"${s.projectType || ''}"`, `"${s.status || ''}"`, `"${new Date(s.createdAt).toLocaleDateString()}"`
    ].join(','));
    const csvContent = [headers.join(','), ...csvData].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- Project actions ---
  const toggleProjectStatus = async (id: string, currentStatus: boolean) => {
    setProjects((prev) => prev.map((p) => (p._id === id ? { ...p, isActive: !currentStatus } : p)));
    try {
      await fetch('/api/projects', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ id, isActive: !currentStatus })
      });
    } catch { fetchProjects(); }
  };

  const deleteProject = async (id: string) => {
    if (!confirm('Delete this project permanently?')) return;
    setProjects((prev) => prev.filter((p) => p._id !== id));
    try {
      await fetch('/api/projects', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ id })
      });
    } catch { fetchProjects(); }
  };

  const openAddForm = () => {
    setEditingId(null);
    setFormData({ title: '', category: 'mern', description: '', tags: '', liveUrl: '', repoUrl: '' });
    setShowForm(true);
  };

  const openEditForm = (p: any) => {
    setEditingId(p._id);
    setFormData({
      title: p.title, category: p.category, description: p.description,
      tags: Array.isArray(p.tags) ? p.tags.join(', ') : p.tags,
      liveUrl: p.liveUrl || '', repoUrl: p.repoUrl || ''
    });
    setShowForm(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const method = editingId ? 'PUT' : 'POST';
      const body = editingId ? { ...formData, id: editingId } : formData;
      await fetch('/api/projects', {
        method,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify(body)
      });
      setShowForm(false);
      fetchProjects();
    } catch { alert('Failed to save project'); }
  };

  const handleSyncLegacy = async () => {
    if (!confirm('Push hardcoded projects into the database? Duplicates may be created if already synced.')) return;
    setSyncing(true);
    try {
      const res = await fetch('/api/projects?action=sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ projects: LEGACY_PROJECTS })
      });
      const data = await res.json().catch(() => ({}));
      alert(data.count ? `Synced ${data.count} projects.` : 'Sync complete.');
      fetchProjects();
    } catch { alert('Failed to sync'); }
    finally { setSyncing(false); }
  };

  // Determine if digest has urgent items
  const hasUrgent = digestStats
    ? digestStats.dueFollowups > 0 || digestStats.interviews > 0
    : false;

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 text-gray-800 dark:text-silver-300 relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blush-500/[0.05] blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/[0.05] blur-[140px] pointer-events-none -z-10" />

      <nav className="sticky top-0 z-40 bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 sm:gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zinc-800 to-dark-950 border border-gray-300 dark:border-white/10 flex items-center justify-center font-display font-black text-lg shadow-lg">
                <span className="text-gradient-blush">S</span><span className="text-white">K</span>
              </div>
              <span className="font-display font-bold text-gray-900 dark:text-white tracking-tight hidden sm:block">Admin Portal</span>
            </div>

            {/* Desktop tabs */}
            <div className="hidden md:flex gap-1 bg-gray-100 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 p-1.5 rounded-full">
              {(['inbox', 'projects', 'leads'] as Tab[]).map((t) => (
                <button key={t} onClick={() => setActiveTab(t)} className={`px-5 py-2 rounded-full text-xs font-mono font-semibold uppercase tracking-wider transition-all ${activeTab === t ? 'bg-blush-500 text-white shadow-glow-pink' : 'text-gray-500 dark:text-silver-400 hover:text-black dark:hover:text-white'}`}>
                  {t === 'inbox' ? 'Inbox' : t === 'projects' ? 'Projects' : 'Leads'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button onClick={toggleTheme} className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/[0.04] hover:bg-gray-200 dark:hover:bg-white/[0.08] border border-gray-200 dark:border-white/10 text-gray-600 dark:text-silver-300 transition-colors">
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={logout} className="px-3 sm:px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-500 dark:text-rose-300 text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2">
              <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile tab bar */}
        <div className="md:hidden px-4 pb-3 flex gap-1 bg-gray-100 dark:bg-white/[0.03] border-t border-gray-200 dark:border-white/10">
          {(['inbox', 'projects', 'leads'] as Tab[]).map((t) => (
            <button key={t} onClick={() => setActiveTab(t)} className={`flex-1 px-3 py-2 rounded-full text-[10px] font-mono font-semibold uppercase tracking-wider transition-all ${activeTab === t ? 'bg-blush-500 text-white' : 'text-gray-500 dark:text-silver-400'}`}>
              {t === 'inbox' ? 'Inbox' : t === 'projects' ? 'Projects' : 'Leads'}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 relative z-10">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-blush-500" />
              <span className="text-[10px] font-mono font-medium text-gray-600 dark:text-silver-200 uppercase tracking-widest">
                {activeTab === 'inbox' ? 'Client Communications' : activeTab === 'leads' ? 'Business Development' : 'Portfolio Management'}
              </span>
            </div>
            <h1 className="font-display font-black text-4xl text-gray-900 dark:text-white tracking-tight">
              {activeTab === 'inbox' ? 'Your Inbox' : activeTab === 'leads' ? 'Lead Finder' : 'Live Projects'}
            </h1>
          </div>

          {activeTab === 'projects' && (
            <div className="flex gap-3">
              <button onClick={handleSyncLegacy} disabled={syncing} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gray-100 dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/[0.08] text-gray-700 dark:text-white text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50">
                <UploadCloud className="w-4 h-4" /> {syncing ? 'Syncing...' : 'Sync Legacy'}
              </button>
              <button onClick={openAddForm} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blush-500 to-rose-500 text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink hover:-translate-y-0.5 transition-all">
                <Plus className="w-4 h-4" /> Add New
              </button>
            </div>
          )}

          {activeTab === 'inbox' && (
            <div className="flex gap-3">
              <button onClick={archiveAllRead} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/[0.08] text-gray-700 dark:text-white text-xs font-bold uppercase tracking-wider transition-all">
                <CheckSquare className="w-4 h-4" /> Archive Read
              </button>
              <button onClick={exportToCSV} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/[0.08] text-gray-700 dark:text-white text-xs font-bold uppercase tracking-wider transition-all">
                <Download className="w-4 h-4" /> Export CSV
              </button>
            </div>
          )}
        </div>

        {/* ===== DAILY DIGEST BANNER ===== */}
        {digestStats && activeTab !== 'leads' && (
          <button
            onClick={() => setActiveTab('leads')}
            className={`w-full mb-8 text-left p-5 rounded-3xl border transition-all hover:-translate-y-0.5 ${
              hasUrgent
                ? 'bg-blush-500/10 dark:bg-blush-500/[0.08] border-blush-500/40 hover:border-blush-500/60 shadow-glow-pink'
                : 'bg-white dark:bg-white/[0.02] border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${hasUrgent ? 'bg-blush-500 text-white' : 'bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-silver-400'}`}>
                  {hasUrgent ? <AlertCircle className="w-5 h-5" /> : <Bell className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className={`font-display font-bold text-base ${hasUrgent ? 'text-blush-600 dark:text-blush-300' : 'text-gray-900 dark:text-white'}`}>
                    {hasUrgent ? 'Action needed today' : 'Daily digest'}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-silver-400 mt-0.5 font-mono">
                    {digestStats.dueFollowups} follow-ups · {digestStats.waitingToApply} waiting · {digestStats.interviews} interviews
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 text-xs font-mono">
                  {digestStats.dueFollowups > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blush-500/15 text-blush-600 dark:text-blush-300 border border-blush-500/30">
                      <Clock className="w-3 h-3" /> {digestStats.dueFollowups} due
                    </span>
                  )}
                  {digestStats.waitingToApply > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                      <Send className="w-3 h-3" /> {digestStats.waitingToApply} to apply
                    </span>
                  )}
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 dark:text-silver-500" />
              </div>
            </div>
          </button>
        )}

        {/* Leads tab */}
        {activeTab === 'leads' && <LeadFinder getToken={getToken} onUnauthorized={logout} />}

        {/* Projects tab */}
        {activeTab === 'projects' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsLoading && projects.length === 0 && <p className="col-span-full text-center py-20 text-gray-400">Loading…</p>}
            {!projectsLoading && projects.length === 0 && (
              <div className="col-span-full text-center py-20 bg-gray-50 dark:bg-white/[0.02] border border-gray-200 dark:border-white/5 rounded-3xl">
                <FolderGit2 className="w-12 h-12 text-gray-400 dark:text-silver-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">No projects in database</h3>
                <p className="text-sm text-gray-500 dark:text-silver-400 mb-4">Click "Sync Legacy" to import your hardcoded projects, or "Add New" to start fresh.</p>
              </div>
            )}
            {projects.map((p) => (
              <div key={p._id} className={`group relative bg-white dark:bg-white/[0.02] shadow-sm dark:shadow-none backdrop-blur-md border rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-2xl ${p.isActive !== false ? 'border-gray-200 dark:border-white/10 hover:border-blush-500/40' : 'border-gray-200 dark:border-white/5 opacity-60 grayscale'}`}>
                <div className="flex justify-between items-start mb-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-display font-black text-xl bg-gradient-to-br ${p.gradient || 'from-gray-800 to-dark-950'} text-white border border-gray-300 dark:border-white/10 shadow-lg`}>
                    {p.title.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => openEditForm(p)} className="p-2.5 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-600 dark:text-silver-300 border border-gray-200 dark:border-white/10 transition-colors" title="Edit Project">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button onClick={() => toggleProjectStatus(p._id, p.isActive !== false)} className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all border ${p.isActive !== false ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20' : 'bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-silver-500 border-gray-200 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/10'}`}>
                      {p.isActive !== false ? <><Eye className="w-3 h-3" /> Active</> : <><EyeOff className="w-3 h-3" /> Hidden</>}
                    </button>
                  </div>
                </div>
                <h3 className="font-display font-bold text-gray-900 dark:text-white text-xl mb-2">{p.title}</h3>
                <p className="text-sm text-gray-500 dark:text-silver-400 line-clamp-2 mb-4 leading-relaxed">{p.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {p.tags?.slice(0, 4).map((t: string) => (
                    <span key={t} className="text-[9px] font-mono uppercase tracking-wider px-2 py-1 bg-gray-100 dark:bg-white/5 rounded-md text-gray-600 dark:text-silver-300 border border-gray-200 dark:border-white/10">{t}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-4 border-t border-gray-100 dark:border-white/[0.06]">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gray-50 dark:bg-white/[0.04] hover:bg-gray-100 dark:hover:bg-white/[0.08] text-gray-700 dark:text-white text-[10px] font-bold uppercase tracking-wider transition-colors">
                      <ExternalLink className="w-3.5 h-3.5" /> Live Site
                    </a>
                  )}
                  <button onClick={() => deleteProject(p._id)} className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 text-rose-500 dark:text-rose-400 border border-rose-200 dark:border-rose-500/20 transition-colors ml-auto">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Inbox tab */}
        {activeTab === 'inbox' && (
          <div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { id: 'all', label: 'Total Messages', count: counts.total, icon: Inbox, color: 'text-gray-900 dark:text-white' },
                { id: 'new', label: 'New / Unread', count: counts.new, icon: Mail, color: 'text-blush-500 dark:text-blush-400' },
                { id: 'replied', label: 'Replied', count: counts.replied, icon: CheckCircle2, color: 'text-emerald-600 dark:text-emerald-400' },
                { id: 'archived', label: 'Archived', count: counts.archived, icon: Archive, color: 'text-gray-500 dark:text-silver-400' },
              ].map((stat) => (
                <button key={stat.id} onClick={() => setFilter(stat.id)} className={`p-5 rounded-2xl border text-left transition-all duration-300 backdrop-blur-md ${filter === stat.id ? 'bg-gray-100 dark:bg-white/[0.08] border-gray-300 dark:border-white/30 shadow-md dark:shadow-lg scale-[1.02]' : 'bg-white dark:bg-white/[0.02] border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/[0.04] hover:border-gray-300 dark:hover:border-white/20'}`}>
                  <stat.icon className={`w-5 h-5 mb-4 ${stat.color}`} />
                  <p className="text-4xl font-display font-black text-gray-900 dark:text-white">{stat.count}</p>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-gray-500 dark:text-silver-400 mt-1">{stat.label}</p>
                </button>
              ))}
            </div>

            <div className="relative mb-8">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-silver-500" />
              <input type="text" placeholder="Search messages..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-silver-500 focus:border-blush-500/50 outline-none transition-all backdrop-blur-md" />
            </div>

            <div className="grid lg:grid-cols-12 gap-6 bg-white dark:bg-white/[0.02] shadow-md dark:shadow-none backdrop-blur-md border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden h-[650px] dark:shadow-2xl">
              <div className="lg:col-span-5 border-r border-gray-200 dark:border-white/10 overflow-y-auto custom-scrollbar">
                {inboxLoading && submissions.length === 0 && <p className="p-6 text-sm text-gray-400">Loading…</p>}
                {submissions.map((s) => (
                  <button key={s._id} onClick={() => { setSelected(s); if (s.status === 'new') updateStatus(s._id, 'read'); }} className={`w-full text-left p-5 border-b border-gray-100 dark:border-white/5 transition-all ${selected?._id === s._id ? 'bg-gray-50 dark:bg-white/10 border-l-2 border-l-blush-500' : 'hover:bg-gray-50 dark:hover:bg-white/[0.03] border-l-2 border-l-transparent'}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`text-sm truncate ${s.status === 'new' ? 'font-bold text-gray-900 dark:text-white' : 'font-medium text-gray-600 dark:text-silver-300'}`}>{s.name}</span>
                      <span className="text-[10px] font-mono text-gray-400 dark:text-silver-500">{new Date(s.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-silver-400 truncate">{s.subject}</div>
                  </button>
                ))}
                {!inboxLoading && submissions.length === 0 && <div className="p-10 text-center text-gray-400 dark:text-silver-500 text-sm">No messages found.</div>}
              </div>

              <div className="lg:col-span-7 flex flex-col">
                {selected ? (
                  <>
                    <div className="p-6 border-b border-gray-200 dark:border-white/10 flex items-start justify-between bg-gray-50 dark:bg-white/[0.01]">
                      <div>
                        <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-1">{selected.subject}</h2>
                        <div className="text-sm text-gray-500 dark:text-silver-400">From <span className="text-gray-900 dark:text-white font-medium">{selected.name}</span> &lt;{selected.email}&gt;</div>
                      </div>
                      <button onClick={() => deleteSubmission(selected._id)} className="p-2 text-gray-400 dark:text-silver-400 hover:text-rose-500 dark:hover:text-rose-400 bg-white dark:bg-white/5 hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-gray-200 dark:border-white/10 rounded-xl transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                    <div className="p-6 flex-1 overflow-y-auto custom-scrollbar bg-white dark:bg-transparent">
                      <div className="flex gap-2 mb-6">
                        {selected.projectType && <span className="text-[10px] font-mono uppercase tracking-widest bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/30 px-3 py-1.5 rounded-lg">{selected.projectType}</span>}
                        {selected.budget && <span className="text-[10px] font-mono uppercase tracking-widest bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 px-3 py-1.5 rounded-lg">{selected.budget} {selected.currency}</span>}
                      </div>
                      <p className="text-sm text-gray-700 dark:text-silver-300 whitespace-pre-wrap leading-relaxed">{selected.message}</p>
                    </div>
                    <div className="p-5 border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.01] flex gap-3">
                      <a href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`} onClick={() => updateStatus(selected._id, 'replied')} className="px-6 py-2.5 bg-blush-500 hover:bg-blush-400 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-glow-pink flex items-center gap-2"><Reply className="w-4 h-4" /> Reply</a>
                      <button onClick={() => updateStatus(selected._id, 'archived')} className="px-6 py-2.5 bg-white dark:bg-white/[0.04] hover:bg-gray-100 dark:hover:bg-white/[0.08] text-gray-700 dark:text-white text-xs font-bold uppercase tracking-wider rounded-xl border border-gray-200 dark:border-white/10 transition-colors flex items-center gap-2"><Archive className="w-4 h-4" /> Archive</button>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-gray-400 dark:text-silver-500 bg-white dark:bg-transparent">
                    <Inbox className="w-12 h-12 mb-3 opacity-30" />
                    <p className="text-sm font-mono uppercase tracking-widest">Select a message</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Add/Edit Project Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-white/10 rounded-3xl p-8 shadow-2xl animate-fade-up overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blush-500 via-rose-500 to-blush-500" />
            <button onClick={() => setShowForm(false)} className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-500 dark:text-silver-400 hover:text-black dark:hover:text-white transition-colors z-10">
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-blush-50 dark:bg-blush-500/10 rounded-xl border border-blush-200 dark:border-blush-500/20 text-blush-500 dark:text-blush-400">
                <FolderGit2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-display font-black text-gray-900 dark:text-white">{editingId ? 'Edit Project' : 'Add New Project'}</h2>
                <p className="text-sm text-gray-500 dark:text-silver-400 mt-1">{editingId ? 'Update the details below.' : 'Fill in the details below to publish a new case study.'}</p>
              </div>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 dark:text-silver-400 mb-2 block">Project Title *</label>
                    <input required placeholder="e.g. Luxury Hotel System" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-3.5 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:border-blush-500 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 dark:text-silver-400 mb-2 block">Category *</label>
                    <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full p-3.5 rounded-xl bg-gray-50 dark:bg-dark-950 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:border-blush-500 outline-none text-sm appearance-none">
                      <option value="mern">MERN Stack</option>
                      <option value="laravel">Laravel & PHP</option>
                      <option value="mobile">Mobile App</option>
                      <option value="enterprise">Enterprise / ERP</option>
                      <option value="design">UI/UX Design</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 dark:text-silver-400 mb-2 block">Tags (comma separated) *</label>
                    <input required placeholder="React, Node, MongoDB" value={formData.tags} onChange={(e) => setFormData({ ...formData, tags: e.target.value })} className="w-full p-3.5 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:border-blush-500 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 dark:text-silver-400 mb-2 block">Live URL</label>
                    <input placeholder="https://..." value={formData.liveUrl} onChange={(e) => setFormData({ ...formData, liveUrl: e.target.value })} className="w-full p-3.5 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:border-blush-500 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 dark:text-silver-400 mb-2 block">Repo URL</label>
                    <input placeholder="https://github..." value={formData.repoUrl} onChange={(e) => setFormData({ ...formData, repoUrl: e.target.value })} className="w-full p-3.5 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:border-blush-500 outline-none text-sm" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex-1">
                    <label className="text-[10px] font-mono uppercase tracking-widest text-gray-500 dark:text-silver-400 mb-2 block">Description *</label>
                    <textarea required placeholder="Briefly describe the project..." value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full h-[calc(100%-30px)] min-h-[280px] p-4 rounded-xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:border-blush-500 outline-none text-sm resize-none" />
                  </div>
                  <div className="mt-4">
                    <button type="submit" className="w-full py-4 bg-gradient-to-r from-blush-500 to-rose-500 hover:from-blush-400 hover:to-rose-400 text-white font-bold uppercase tracking-wider text-xs rounded-xl transition-all shadow-glow-pink">
                      {editingId ? 'Save Changes' : 'Publish Project'}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};