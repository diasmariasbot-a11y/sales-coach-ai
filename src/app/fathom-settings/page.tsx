'use client';

import { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { closers } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import {
  Video,
  CheckCircle2,
  RefreshCw,
  Eye,
  EyeOff,
  Settings2,
  ArrowRight,
  Clock,
  User,
  AlertCircle,
  Link2,
} from 'lucide-react';

const fathomUsers = [
  { id: 'f1', name: 'marcus.johnson@wwa.com', fathomId: 'FTH-001' },
  { id: 'f2', name: 'sarah.chen@wwa.com', fathomId: 'FTH-002' },
  { id: 'f3', name: 'david.kim@wwa.com', fathomId: 'FTH-003' },
  { id: 'f4', name: 'jake.rivera@alphasales.com', fathomId: 'FTH-004' },
  { id: 'f5', name: 'priya.patel@alphasales.com', fathomId: 'FTH-005' },
  { id: 'f6', name: 'tom.walsh@alphasales.com', fathomId: 'FTH-006' },
  { id: 'f7', name: 'alex.morgan@betaclose.com', fathomId: 'FTH-007' },
  { id: 'f8', name: 'nina.torres@betaclose.com', fathomId: 'FTH-008' },
];

export default function FathomSettingsPage() {
  const [showApiKey, setShowApiKey] = useState(false);
  const [apiKey, setApiKey] = useState('fthm_sk_live_abc123def456ghi789');
  const [saved, setSaved] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [mappings, setMappings] = useState<Record<string, string>>(
    fathomUsers.reduce((acc, fu, i) => ({
      ...acc,
      [fu.id]: closers[i]?.name || '',
    }), {})
  );

  const handleSync = async () => {
    setSyncing(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSyncing(false);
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
          <h1 className="text-2xl font-bold text-white">Fathom Settings</h1>
          <p className="text-zinc-400 text-sm mt-1">Connect and configure your Fathom call recording integration</p>
        </div>

        {/* Connection Status */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-600/20 border border-blue-500/30 rounded-xl flex items-center justify-center">
                <Video className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <div className="text-white font-semibold">Fathom Video</div>
                <div className="text-xs text-zinc-500">Call recording & transcription</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm text-green-400 font-medium">Connected</span>
              </div>
              <div className="text-xs text-zinc-500 hidden md:block">
                Last sync: <span className="text-zinc-300">Mar 15, 2026 · 5:47 PM</span>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="text-zinc-400 hover:text-white gap-2"
                onClick={handleSync}
                disabled={syncing}
              >
                <RefreshCw className={cn('w-3.5 h-3.5', syncing && 'animate-spin')} />
                {syncing ? 'Syncing...' : 'Sync Now'}
              </Button>
            </div>
          </div>

          {/* Sync Status Bar */}
          <div className="mt-4 pt-4 border-t border-zinc-800">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-white">25</div>
                <div className="text-xs text-zinc-500">Calls synced</div>
              </div>
              <div className="border-x border-zinc-800">
                <div className="text-lg font-bold text-white">8</div>
                <div className="text-xs text-zinc-500">Mapped users</div>
              </div>
              <div>
                <div className="text-lg font-bold text-green-400">100%</div>
                <div className="text-xs text-zinc-500">Sync success</div>
              </div>
            </div>
          </div>
        </div>

        {/* API Key */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Link2 className="w-4 h-4 text-zinc-400" />
            <h2 className="text-white font-semibold">API Configuration</h2>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-zinc-400 text-xs uppercase tracking-wider">API Key</Label>
              <div className="relative">
                <Input
                  type={showApiKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="bg-zinc-800 border-zinc-700 text-white pr-20 font-mono text-sm"
                />
                <button
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-300 flex items-center gap-1 text-xs"
                >
                  {showApiKey ? <><EyeOff className="w-3.5 h-3.5" /> Hide</> : <><Eye className="w-3.5 h-3.5" /> Show</>}
                </button>
              </div>
              <p className="text-xs text-zinc-500">
                Find your API key in Fathom Settings → API & Integrations
              </p>
            </div>

            <div className="flex items-center gap-3 bg-green-400/5 border border-green-400/20 rounded-lg p-3">
              <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
              <div>
                <div className="text-sm text-green-400 font-medium">API key valid</div>
                <div className="text-xs text-zinc-500">Connected to workspace &quot;SalesCoach HQ&quot;</div>
              </div>
            </div>
          </div>
        </div>

        {/* User Mapping */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-zinc-400" />
              <h2 className="text-white font-semibold">Team Member Mapping</h2>
            </div>
            <span className="text-xs text-zinc-500">Map Fathom users to closers in your system</span>
          </div>

          {/* Table header */}
          <div className="grid grid-cols-5 gap-3 mb-2 px-1">
            <div className="col-span-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">Fathom User</div>
            <div className="flex items-center justify-center">
              <ArrowRight className="w-3 h-3 text-zinc-600" />
            </div>
            <div className="col-span-2 text-xs font-medium text-zinc-500 uppercase tracking-wider">Sales Closer</div>
          </div>

          <div className="space-y-2">
            {fathomUsers.map((fu) => (
              <div key={fu.id} className="grid grid-cols-5 gap-3 items-center">
                <div className="col-span-2 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2">
                  <div className="text-xs text-zinc-300 font-medium truncate">{fu.name}</div>
                  <div className="text-xs text-zinc-600 mt-0.5">{fu.fathomId}</div>
                </div>
                <div className="flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-zinc-600" />
                </div>
                <div className="col-span-2">
                  <Select
                    value={mappings[fu.id] || ''}
                    onValueChange={(v: string | null) => setMappings((prev) => ({ ...prev, [fu.id]: v ?? '' }))}
                  >
                    <SelectTrigger className="bg-zinc-800 border-zinc-700 text-white h-9 text-sm">
                      <SelectValue placeholder="Select closer..." />
                    </SelectTrigger>
                    <SelectContent className="bg-zinc-900 border-zinc-700">
                      <SelectItem value="" className="text-zinc-500">Unassigned</SelectItem>
                      {closers.map((c) => (
                        <SelectItem key={c.id} value={c.name} className="text-zinc-300">{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ))}
          </div>

          {/* Unmapped warning */}
          <div className="mt-4 flex items-center gap-2 bg-yellow-400/5 border border-yellow-400/20 rounded-lg p-3">
            <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0" />
            <span className="text-xs text-zinc-400">
              All 8 users are mapped. Calls from unmapped users will not be processed.
            </span>
          </div>
        </div>

        {/* Sync Status */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-zinc-400" />
            <h2 className="text-white font-semibold">Sync History</h2>
          </div>
          <div className="space-y-2">
            {[
              { time: 'Today at 5:47 PM', calls: 4, status: 'success' },
              { time: 'Today at 12:03 PM', calls: 6, status: 'success' },
              { time: 'Yesterday at 6:00 PM', calls: 8, status: 'success' },
              { time: 'Mar 13 at 6:01 PM', calls: 7, status: 'success' },
            ].map((sync, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-zinc-800 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full flex-shrink-0" />
                  <span className="text-sm text-zinc-300">{sync.time}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-500">{sync.calls} calls processed</span>
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                </div>
              </div>
            ))}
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
