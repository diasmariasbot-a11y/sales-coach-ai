'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import AppLayout from '@/components/AppLayout';
import { calls } from '@/lib/mockData';
import { getBucketColor, getBucketLabel } from '@/lib/bucketUtils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import {
  ArrowLeft,
  Clock,
  Calendar,
  Building2,
  User,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  MessageSquare,
  Flag,
  Brain,
  ChevronRight,
} from 'lucide-react';

export default function CallDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const call = calls.find((c) => c.id === id);

  if (!call) notFound();

  const bucketColorClass = getBucketColor(call.bucket);
  const bucketLabel = getBucketLabel(call.bucket);

  const scoreItems = [
    { label: 'Pain Established', value: call.bucket === 'CLOSED' || call.bucket === 'FRINGE' ? 90 : 50, color: 'bg-blue-400' },
    { label: 'Urgency Created', value: call.bucket === 'CLOSED' ? 85 : call.bucket === 'RED_FLAG' ? 30 : 60, color: 'bg-yellow-400' },
    { label: 'Objections Handled', value: call.bucket === 'CLOSED' ? 95 : call.bucket === 'DQ' ? 70 : 55, color: 'bg-green-400' },
    { label: 'Call Control', value: call.bucket === 'RED_FLAG' ? 40 : call.bucket === 'CLOSED' ? 92 : 70, color: 'bg-purple-400' },
  ];

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-5xl mx-auto">
        {/* Back */}
        <Link href="/calls" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white text-sm mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Calls
        </Link>

        {/* Header */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-xl font-bold text-white">{call.leadName}</h1>
                <span className={cn(
                  'inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border',
                  bucketColorClass
                )}>
                  {bucketLabel}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-sm text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>{call.closerName}</span>
                </div>
                <ChevronRight className="w-3 h-3 text-zinc-600 hidden md:block" />
                <div className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{call.company}</span>
                </div>
                <ChevronRight className="w-3 h-3 text-zinc-600 hidden md:block" />
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{new Date(call.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                </div>
                <ChevronRight className="w-3 h-3 text-zinc-600 hidden md:block" />
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{call.duration} minutes</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2 md:items-end">
              {call.amount && (
                <div className="text-2xl font-bold text-green-400">${call.amount.toLocaleString()}</div>
              )}
              <a
                href={call.recordingLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm rounded-lg transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                View Recording
              </a>
            </div>
          </div>

          {/* Meta chips */}
          {call.flaggedPhrases.length > 0 && (
            <div className="mt-4 pt-4 border-t border-zinc-800">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-zinc-500">Flagged phrases:</span>
                {call.flaggedPhrases.map((fp, i) => (
                  <span key={i} className="text-xs bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 px-2 py-0.5 rounded">
                    &quot;{fp.phrase}&quot;
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="analysis">
          <TabsList className="bg-zinc-900 border border-zinc-800 p-1 mb-6">
            <TabsTrigger value="analysis" className="data-[state=active]:bg-zinc-700 data-[state=active]:text-white text-zinc-400 gap-2">
              <Brain className="w-3.5 h-3.5" />
              AI Analysis
            </TabsTrigger>
            <TabsTrigger value="transcript" className="data-[state=active]:bg-zinc-700 data-[state=active]:text-white text-zinc-400 gap-2">
              <MessageSquare className="w-3.5 h-3.5" />
              Transcript
            </TabsTrigger>
            <TabsTrigger value="flags" className="data-[state=active]:bg-zinc-700 data-[state=active]:text-white text-zinc-400 gap-2">
              <Flag className="w-3.5 h-3.5" />
              Flagged Phrases
              {call.flaggedPhrases.length > 0 && (
                <span className="ml-1 bg-red-400/20 text-red-400 text-xs px-1.5 py-0.5 rounded-full">
                  {call.flaggedPhrases.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          {/* AI Analysis */}
          <TabsContent value="analysis">
            <div className="space-y-4">
              {/* Bucket Reasoning */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">Bucket Reasoning</h3>
                <div className={cn('border-l-4 pl-4 py-1', call.bucket === 'CLOSED' ? 'border-green-500' : call.bucket === 'RED_FLAG' ? 'border-red-500' : call.bucket === 'FRINGE' ? 'border-yellow-500' : call.bucket === 'DQ' ? 'border-zinc-500' : 'border-blue-500')}>
                  <p className="text-zinc-200 text-sm leading-relaxed">{call.bucketReasoning}</p>
                </div>
              </div>

              {/* AI Analysis */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">AI Analysis</h3>
                <p className="text-zinc-200 text-sm leading-relaxed">{call.aiAnalysis}</p>
              </div>

              {/* Score Indicators */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">Performance Indicators</h3>
                <div className="space-y-3">
                  {scoreItems.map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm text-zinc-300">{item.label}</span>
                        <span className="text-sm font-semibold text-white">{item.value}%</span>
                      </div>
                      <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className={cn('h-full rounded-full transition-all', item.color)}
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Criteria & Next Steps */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">Criteria Met</h3>
                  <ul className="space-y-2">
                    {call.criteria.map((c, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">Next Steps</h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{call.nextSteps}</p>
                </div>
              </div>

              {/* Referral */}
              {call.referralAsked !== undefined && (
                <div className={cn(
                  'rounded-xl p-4 border flex items-center gap-3',
                  call.referralAsked
                    ? 'bg-green-400/5 border-green-400/20'
                    : 'bg-zinc-900 border-zinc-800'
                )}>
                  <div className={cn('p-2 rounded-lg', call.referralAsked ? 'bg-green-400/10' : 'bg-zinc-800')}>
                    <CheckCircle2 className={cn('w-4 h-4', call.referralAsked ? 'text-green-400' : 'text-zinc-500')} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">
                      Referral {call.referralAsked ? 'Asked' : 'Not Asked'}
                    </div>
                    <div className="text-xs text-zinc-500">
                      {call.referralAsked
                        ? 'Closer asked for referrals as required'
                        : 'Referral not solicited — missed opportunity'}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Transcript */}
          <TabsContent value="transcript">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
              <div className="space-y-4">
                {call.transcript.map((line, i) => (
                  <div
                    key={i}
                    className={cn(
                      'flex gap-4',
                      line.speaker === 'closer' ? 'flex-row' : 'flex-row'
                    )}
                  >
                    <div className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 mt-0.5',
                      line.speaker === 'closer'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-zinc-700 text-zinc-300'
                    )}>
                      {line.speaker === 'closer' ? 'C' : 'L'}
                    </div>
                    <div className="flex-1">
                      <div className={cn(
                        'text-xs font-medium mb-1',
                        line.speaker === 'closer' ? 'text-indigo-400' : 'text-zinc-400'
                      )}>
                        {line.speaker === 'closer' ? call.closerName : call.leadName}
                      </div>
                      <div className={cn(
                        'text-sm leading-relaxed rounded-lg px-4 py-3',
                        line.flagged
                          ? 'bg-yellow-400/20 text-yellow-200 border border-yellow-400/30'
                          : line.speaker === 'closer'
                            ? 'bg-zinc-800 text-zinc-200'
                            : 'bg-zinc-800/60 text-zinc-300'
                      )}>
                        {line.flagged && (
                          <div className="flex items-center gap-1.5 mb-2">
                            <AlertTriangle className="w-3 h-3 text-yellow-400" />
                            <span className="text-xs text-yellow-400 font-medium">Flagged phrase detected</span>
                          </div>
                        )}
                        {line.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Flagged Phrases */}
          <TabsContent value="flags">
            {call.flaggedPhrases.length === 0 ? (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-12 text-center">
                <CheckCircle2 className="w-10 h-10 text-green-400 mx-auto mb-3" />
                <h3 className="text-white font-semibold mb-1">No flagged phrases</h3>
                <p className="text-zinc-500 text-sm">This call had no banned or flagged phrases detected.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {call.flaggedPhrases.map((fp, i) => (
                  <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-yellow-400/10 rounded-lg flex-shrink-0">
                        <Flag className="w-4 h-4 text-yellow-400" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-white mb-2">
                          &quot;{fp.phrase}&quot;
                        </div>
                        <div className="bg-zinc-800 rounded-lg p-3 mb-3">
                          <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Context</div>
                          <p className="text-sm text-zinc-300">{fp.context}</p>
                        </div>
                        <div className="bg-yellow-400/5 border border-yellow-400/20 rounded-lg p-3">
                          <div className="text-xs text-yellow-400 uppercase tracking-wider mb-1">Why Flagged</div>
                          <p className="text-sm text-zinc-300">{fp.reason}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
