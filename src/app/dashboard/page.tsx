'use client';

import AppLayout from '@/components/AppLayout';
import { calls, closers } from '@/lib/mockData';
import { getBucketColor, getBucketLabel } from '@/lib/bucketUtils';
import {
  Phone,
  TrendingUp,
  AlertTriangle,
  XCircle,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Circle,
  MinusCircle,
  Info,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const todayCalls = calls.filter((c) => c.date === '2026-03-15');
const weekCalls = calls.filter((c) => c.date >= '2026-03-09');

const totalThisWeek = weekCalls.length;
const closedCount = weekCalls.filter((c) => c.bucket === 'CLOSED').length;
const closedRate = Math.round((closedCount / totalThisWeek) * 100);
const redFlagCount = weekCalls.filter((c) => c.bucket === 'RED_FLAG').length;
const dqCount = weekCalls.filter((c) => c.bucket === 'DQ').length;

const todayClosed = todayCalls.filter((c) => c.bucket === 'CLOSED');
const todayFringe = todayCalls.filter((c) => c.bucket === 'FRINGE');
const todayRedFlag = todayCalls.filter((c) => c.bucket === 'RED_FLAG');
const todayDQ = todayCalls.filter((c) => c.bucket === 'DQ');
const todayGeneral = todayCalls.filter((c) => c.bucket === 'GENERAL');

const stats = [
  {
    label: 'Total Calls This Week',
    value: totalThisWeek,
    icon: Phone,
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    change: '+3 vs last week',
    up: true,
  },
  {
    label: 'Closed Rate',
    value: `${closedRate}%`,
    icon: TrendingUp,
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    change: '+5% vs last week',
    up: true,
  },
  {
    label: 'Red Flags',
    value: redFlagCount,
    icon: AlertTriangle,
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    change: '-1 vs last week',
    up: false,
  },
  {
    label: "DQ'd Calls",
    value: dqCount,
    icon: XCircle,
    color: 'text-zinc-400',
    bg: 'bg-zinc-800',
    change: 'Same as last week',
    up: null,
  },
];

const BucketIcon = ({ bucket }: { bucket: string }) => {
  switch (bucket) {
    case 'CLOSED': return <CheckCircle2 className="w-4 h-4 text-green-400" />;
    case 'FRINGE': return <AlertCircle className="w-4 h-4 text-yellow-400" />;
    case 'RED_FLAG': return <AlertTriangle className="w-4 h-4 text-red-400" />;
    case 'DQ': return <MinusCircle className="w-4 h-4 text-zinc-400" />;
    case 'GENERAL': return <Info className="w-4 h-4 text-blue-400" />;
    default: return <Circle className="w-4 h-4 text-zinc-400" />;
  }
};

export default function DashboardPage() {
  const reportDate = new Date('2026-03-15').toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-zinc-400 text-sm mt-1">{reportDate} &mdash; Week summary</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={cn('p-2 rounded-lg', stat.bg)}>
                    <Icon className={cn('w-4 h-4', stat.color)} />
                  </div>
                </div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
                <div className={cn(
                  'text-xs mt-2',
                  stat.up === true ? 'text-green-400' : stat.up === false ? 'text-red-400' : 'text-zinc-500'
                )}>
                  {stat.change}
                </div>
              </div>
            );
          })}
        </div>

        {/* Today's Report - Slack style */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          {/* Report header */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-zinc-800 bg-zinc-900/50">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-[#4A154B] rounded flex items-center justify-center">
                <span className="text-white text-xs font-bold">#</span>
              </div>
              <span className="text-zinc-400 text-sm font-medium">wwa-sales-reports</span>
            </div>
            <span className="text-zinc-600">—</span>
            <span className="text-white font-semibold">Today&apos;s Report</span>
            <span className="ml-auto text-xs text-zinc-500">{reportDate} · 6:00 PM</span>
          </div>

          <div className="p-6 space-y-6">
            {/* CLOSED */}
            <div className="border-l-4 border-green-500 pl-4">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span className="font-semibold text-green-400 text-sm uppercase tracking-wide">
                  CLOSED ({todayClosed.length})
                </span>
              </div>
              {todayClosed.length === 0 ? (
                <p className="text-zinc-500 text-sm italic">No closed deals today</p>
              ) : (
                <div className="space-y-2">
                  {todayClosed.map((call) => (
                    <div key={call.id} className="flex items-start gap-3 bg-green-400/5 border border-green-400/10 rounded-lg p-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-white font-medium text-sm">{call.leadName}</span>
                          {call.amount && (
                            <span className="text-green-400 font-semibold text-sm">${call.amount.toLocaleString()}</span>
                          )}
                          <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded">
                            Referral: {call.referralAsked ? '✓ Yes' : '✗ No'}
                          </span>
                        </div>
                        <div className="text-xs text-zinc-400 mt-1 flex items-center gap-3 flex-wrap">
                          <span>Closer: <span className="text-zinc-300">{call.closerName}</span></span>
                          <span className="text-zinc-600">·</span>
                          <span>{call.duration} min</span>
                          <span className="text-zinc-600">·</span>
                          <a
                            href={call.recordingLink}
                            target="_blank"
                            rel="noreferrer"
                            className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                          >
                            Recording <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* FRINGE */}
            <div className="border-l-4 border-yellow-500 pl-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-yellow-400" />
                <span className="font-semibold text-yellow-400 text-sm uppercase tracking-wide">
                  FRINGE ({todayFringe.length})
                </span>
              </div>
              {todayFringe.length === 0 ? (
                <p className="text-zinc-500 text-sm italic">No fringe calls today</p>
              ) : (
                <div className="space-y-2">
                  {todayFringe.map((call) => (
                    <div key={call.id} className="flex items-start gap-3 bg-yellow-400/5 border border-yellow-400/10 rounded-lg p-3">
                      <div className="flex-1">
                        <div className="text-white font-medium text-sm">{call.leadName}</div>
                        <div className="text-xs text-zinc-400 mt-1">
                          Closer: <span className="text-zinc-300">{call.closerName}</span>
                          <span className="text-zinc-600 mx-2">·</span>
                          {call.flags && call.flags.length > 0 ? (
                            <span className="text-yellow-400">{call.flags.slice(0, 2).join(', ')}</span>
                          ) : (
                            <span className="text-zinc-500">{call.bucketReasoning.slice(0, 60)}...</span>
                          )}
                        </div>
                      </div>
                      <Link href={`/calls/${call.id}`} className="text-xs text-indigo-400 hover:text-indigo-300 flex-shrink-0">
                        View →
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* RED FLAG */}
            <div className="border-l-4 border-red-500 pl-4">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <span className="font-semibold text-red-400 text-sm uppercase tracking-wide">
                  RED FLAGS ({todayRedFlag.length})
                </span>
              </div>
              {todayRedFlag.length === 0 ? (
                <p className="text-zinc-500 text-sm italic">No red flags today</p>
              ) : (
                <div className="space-y-2">
                  {todayRedFlag.map((call) => (
                    <div key={call.id} className="bg-red-400/5 border border-red-400/10 rounded-lg p-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="text-white font-medium text-sm">{call.leadName}</div>
                          <div className="text-xs text-zinc-400 mt-1">
                            Closer: <span className="text-zinc-300">{call.closerName}</span>
                          </div>
                          {call.flags && (
                            <div className="flex flex-wrap gap-1 mt-2">
                              {call.flags.map((flag, i) => (
                                <span key={i} className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 px-2 py-0.5 rounded">
                                  {flag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <Link href={`/calls/${call.id}`} className="text-xs text-indigo-400 hover:text-indigo-300 flex-shrink-0 ml-3">
                          View →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* DQ */}
            <div className="border-l-4 border-zinc-600 pl-4">
              <div className="flex items-center gap-2 mb-3">
                <MinusCircle className="w-4 h-4 text-zinc-400" />
                <span className="font-semibold text-zinc-400 text-sm uppercase tracking-wide">
                  DQ ({todayDQ.length})
                </span>
              </div>
              {todayDQ.length === 0 ? (
                <p className="text-zinc-500 text-sm italic">No DQ&apos;d calls today</p>
              ) : (
                <div className="space-y-2">
                  {todayDQ.map((call) => (
                    <div key={call.id} className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-3">
                      <div className="text-white font-medium text-sm">{call.leadName}</div>
                      <div className="text-xs text-zinc-400 mt-1">
                        {call.bucketReasoning.split('.')[0]}.
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* GENERAL */}
            <div className="border-l-4 border-blue-500 pl-4">
              <div className="flex items-center gap-2 mb-3">
                <Info className="w-4 h-4 text-blue-400" />
                <span className="font-semibold text-blue-400 text-sm uppercase tracking-wide">
                  GENERAL ({todayGeneral.length})
                </span>
              </div>
              {todayGeneral.length === 0 ? (
                <p className="text-zinc-500 text-sm italic">No general calls today</p>
              ) : (
                <div className="space-y-2">
                  {todayGeneral.map((call) => (
                    <div key={call.id} className="bg-blue-400/5 border border-blue-400/10 rounded-lg p-3">
                      <div className="text-white font-medium text-sm">{call.leadName}</div>
                      <div className="text-xs text-zinc-400 mt-1">
                        {call.aiAnalysis.slice(0, 80)}...
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Top Closers */}
        <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h2 className="text-white font-semibold mb-4">Top Closers This Week</h2>
          <div className="space-y-3">
            {closers
              .sort((a, b) => b.closedRate - a.closedRate)
              .slice(0, 5)
              .map((closer) => (
                <div key={closer.id} className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-indigo-600/20 border border-indigo-500/30 rounded-full flex items-center justify-center text-xs font-semibold text-indigo-400 flex-shrink-0">
                    {closer.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white font-medium">{closer.name}</span>
                      <span className="text-sm font-semibold text-green-400">{closer.closedRate}%</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-zinc-800 rounded-full h-1.5">
                        <div
                          className="bg-green-400 h-1.5 rounded-full"
                          style={{ width: `${closer.closedRate}%` }}
                        />
                      </div>
                      <span className="text-xs text-zinc-500 flex-shrink-0">{closer.callsThisWeek} calls</span>
                    </div>
                    <div className="text-xs text-zinc-500">{closer.company}</div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
