'use client';

import { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { companies } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import {
  Hash,
  CheckCircle2,
  Building2,
  Clock,
  Calendar,
  ChevronDown,
  AlertCircle,
  Eye,
  RefreshCw,
  Settings2,
} from 'lucide-react';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TIMEZONES = ['America/New_York', 'America/Chicago', 'America/Denver', 'America/Los_Angeles', 'UTC'];

const slackReport = {
  workspace: 'SalesCoach HQ',
  channel: '#wwa-sales-reports',
  time: '6:00 PM',
  timezone: 'America/New_York',
  activeDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
};

export default function SlackSettingsPage() {
  const [selectedDays, setSelectedDays] = useState(slackReport.activeDays);
  const [reportTime, setReportTime] = useState('18:00');
  const [timezone, setTimezone] = useState(slackReport.timezone);
  const [saved, setSaved] = useState(false);

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Slack Settings</h1>
          <p className="text-zinc-400 text-sm mt-1">Configure your daily sales report delivery</p>
        </div>

        {/* Connection Status */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#4A154B] rounded-xl flex items-center justify-center">
                <span className="text-white text-lg font-bold">#</span>
              </div>
              <div>
                <div className="text-white font-semibold">{slackReport.workspace}</div>
                <div className="text-xs text-zinc-500 mt-0.5">Slack Workspace</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm text-green-400 font-medium">Connected</span>
              </div>
              <Button size="sm" variant="ghost" className="text-zinc-400 hover:text-white gap-2">
                <RefreshCw className="w-3.5 h-3.5" />
                Reconnect
              </Button>
            </div>
          </div>
        </div>

        {/* Channel Mapping */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-5">
            <Building2 className="w-4 h-4 text-zinc-400" />
            <h2 className="text-white font-semibold">Channel Mapping</h2>
            <span className="ml-auto text-xs text-zinc-500">Per company configuration</span>
          </div>
          <div className="space-y-3">
            {companies.map((company) => (
              <div key={company.id} className="flex items-center gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-8 h-8 bg-indigo-600/20 border border-indigo-500/30 rounded-lg flex items-center justify-center">
                    <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                  </div>
                  <span className="text-sm font-medium text-white">{company.name}</span>
                </div>
                <div className="flex items-center gap-2 flex-1">
                  <div className="text-zinc-500">
                    <Hash className="w-4 h-4" />
                  </div>
                  <Input
                    defaultValue={company.slackChannel.replace('#', '')}
                    className="bg-zinc-800 border-zinc-700 text-white h-9 text-sm flex-1"
                  />
                </div>
                <div className="flex items-center gap-1 text-green-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-xs">Active</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Schedule */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-5">
            <Clock className="w-4 h-4 text-zinc-400" />
            <h2 className="text-white font-semibold">Report Schedule</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
            <div className="space-y-2">
              <Label className="text-zinc-400 text-xs uppercase tracking-wider">Time of Day</Label>
              <Input
                type="time"
                value={reportTime}
                onChange={(e) => setReportTime(e.target.value)}
                className="bg-zinc-800 border-zinc-700 text-white h-10"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-zinc-400 text-xs uppercase tracking-wider">Timezone</Label>
              <div className="relative">
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full h-10 bg-zinc-800 border border-zinc-700 text-white rounded-md px-3 text-sm appearance-none focus:outline-none focus:border-indigo-500"
                >
                  {TIMEZONES.map((tz) => (
                    <option key={tz} value={tz}>{tz}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-400 text-xs uppercase tracking-wider">Days of Week</Label>
            <div className="flex gap-2 flex-wrap">
              {DAYS.map((day) => (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={cn(
                    'w-12 h-10 rounded-lg text-sm font-medium transition-colors border',
                    selectedDays.includes(day)
                      ? 'bg-indigo-600 border-indigo-500 text-white'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600'
                  )}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Report Preview */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-zinc-400" />
              <h2 className="text-white font-semibold">Report Preview</h2>
            </div>
            <span className="text-xs text-zinc-500 bg-zinc-800 px-3 py-1 rounded-full">Slack format</span>
          </div>

          {/* Slack-style preview */}
          <div className="bg-[#1A1D21] border border-zinc-700 rounded-xl p-5 font-mono text-sm">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-zinc-700">
              <div className="w-8 h-8 bg-[#4A154B] rounded flex items-center justify-center text-white text-xs font-bold">AI</div>
              <div>
                <span className="text-white font-bold text-sm">Sales Coach AI</span>
                <span className="text-zinc-500 text-xs ml-2">Today at {slackReport.time}</span>
              </div>
            </div>

            <div className="text-zinc-300 mb-4">
              📊 <strong className="text-white">Daily Sales Report</strong> — {new Date('2026-03-15').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </div>

            <div className="space-y-2">
              <div className="flex gap-3 border-l-4 border-green-500 pl-3 py-1">
                <div>
                  <span className="text-green-400 font-semibold">✅ CLOSED (2)</span>
                  <div className="text-zinc-400 text-xs mt-0.5">Robert Haines $8,500 · Diane Fowler $12,000</div>
                </div>
              </div>
              <div className="flex gap-3 border-l-4 border-yellow-500 pl-3 py-1">
                <div>
                  <span className="text-yellow-400 font-semibold">⚠️ FRINGE (1)</span>
                  <div className="text-zinc-400 text-xs mt-0.5">Tyler Brooks — third-party blocker</div>
                </div>
              </div>
              <div className="flex gap-3 border-l-4 border-red-500 pl-3 py-1">
                <div>
                  <span className="text-red-400 font-semibold">🚨 RED FLAG (0)</span>
                  <div className="text-zinc-400 text-xs mt-0.5">No red flags today</div>
                </div>
              </div>
              <div className="flex gap-3 border-l-4 border-zinc-500 pl-3 py-1">
                <div>
                  <span className="text-zinc-300 font-semibold">⚫ DQ (1)</span>
                  <div className="text-zinc-400 text-xs mt-0.5">Vanessa Cruz — budget below threshold</div>
                </div>
              </div>
              <div className="flex gap-3 border-l-4 border-blue-500 pl-3 py-1">
                <div>
                  <span className="text-blue-400 font-semibold">ℹ️ GENERAL (0)</span>
                  <div className="text-zinc-400 text-xs mt-0.5">No general calls today</div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-700 text-xs text-zinc-500">
              Powered by Sales Coach AI · <span className="text-indigo-400">View full report →</span>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button
            className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2"
            onClick={handleSave}
          >
            {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved!</> : <>
              <Settings2 className="w-4 h-4" />
              Save Settings
            </>}
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
