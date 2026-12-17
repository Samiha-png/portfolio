import React, { useEffect, useState } from 'react';
import { Bell, ArrowRight, AlertCircle, Clock, Send } from 'lucide-react';

interface Props {
  getToken: () => string | null;
  onGoToLeads: () => void;
}

interface Stats {
  dueFollowups: number;
  waitingToApply: number;
  interviews: number;
  totalLeads: number;
}

export const DigestBanner: React.FC<Props> = ({ getToken, onGoToLeads }) => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/leads', {
      headers: { Authorization: `Bearer ${getToken()}` },
    })
      .then((res) => res.json())
      .then((data) => {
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

        setStats({
          dueFollowups,
          waitingToApply,
          interviews,
          totalLeads: leads.length,
        });
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [getToken]);

  if (loading || !stats) return null;

  const hasUrgent = stats.dueFollowups > 0 || stats.interviews > 0;

  return (
    <button
      onClick={onGoToLeads}
      className={`w-full mb-8 text-left p-5 rounded-3xl border transition-all hover:-translate-y-0.5 ${
        hasUrgent
          ? 'bg-blush-500/10 dark:bg-blush-500/[0.08] border-blush-500/40 hover:border-blush-500/60 shadow-glow-pink'
          : 'bg-white dark:bg-white/[0.02] border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20'
      }`}
    >
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div
            className={`p-2.5 rounded-xl ${
              hasUrgent
                ? 'bg-blush-500 text-white'
                : 'bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-silver-400'
            }`}
          >
            {hasUrgent ? <AlertCircle className="w-5 h-5" /> : <Bell className="w-5 h-5" />}
          </div>
          <div>
            <h3
              className={`font-display font-bold text-base ${
                hasUrgent
                  ? 'text-blush-600 dark:text-blush-300'
                  : 'text-gray-900 dark:text-white'
              }`}
            >
              {hasUrgent ? 'Action needed today' : 'Daily digest'}
            </h3>
            <p className="text-xs text-gray-500 dark:text-silver-400 mt-0.5 font-mono">
              {stats.dueFollowups} follow-ups · {stats.waitingToApply} waiting ·{' '}
              {stats.interviews} interviews
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono">
            {stats.dueFollowups > 0 && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blush-500/15 text-blush-600 dark:text-blush-300 border border-blush-500/30">
                <Clock className="w-3 h-3" />
                {stats.dueFollowups} due
              </span>
            )}
            {stats.waitingToApply > 0 && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                <Send className="w-3 h-3" />
                {stats.waitingToApply} to apply
              </span>
            )}
          </div>
          <ArrowRight className="w-4 h-4 text-gray-400 dark:text-silver-500" />
        </div>
      </div>
    </button>
  );
};