'use client';

import { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { companies, closers, calls, Company } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import {
  Building2,
  Plus,
  Users,
  Hash,
  DollarSign,
  ShieldAlert,
  Settings,
  Upload,
  ChevronRight,
  X,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  MinusCircle,
  Info,
} from 'lucide-react';

const bucketTabs = [
  { id: 'CLOSED', label: 'Closed', icon: CheckCircle2, color: 'text-green-400' },
  { id: 'FRINGE', label: 'Fringe', icon: AlertCircle, color: 'text-yellow-400' },
  { id: 'RED_FLAG', label: 'Red Flag', icon: AlertTriangle, color: 'text-red-400' },
  { id: 'DQ', label: 'DQ', icon: MinusCircle, color: 'text-zinc-400' },
  { id: 'GENERAL', label: 'General', icon: Info, color: 'text-blue-400' },
];

function CompanyCard({ company, onClick, isSelected }: { company: Company; onClick: () => void; isSelected: boolean }) {
  const companyClosers = closers.filter((c) => c.company === company.name);
  const companyCalls = calls.filter((c) => c.company === company.name);

  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-zinc-900 border rounded-xl p-5 cursor-pointer transition-all',
        isSelected ? 'border-indigo-500 ring-1 ring-indigo-500/30' : 'border-zinc-800 hover:border-zinc-700'
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600/20 border border-indigo-500/30 rounded-xl flex items-center justify-center">
            <Building2 className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-white font-semibold">{company.name}</h3>
            <div className="text-xs text-zinc-500">{company.slackChannel}</div>
          </div>
        </div>
        <ChevronRight className={cn('w-4 h-4 transition-colors', isSelected ? 'text-indigo-400' : 'text-zinc-600')} />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="text-center">
          <div className="text-lg font-bold text-white">{companyClosers.length}</div>
          <div className="text-xs text-zinc-500">Closers</div>
        </div>
        <div className="text-center border-x border-zinc-800">
          <div className="text-lg font-bold text-white">{companyCalls.length}</div>
          <div className="text-xs text-zinc-500">Total Calls</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-green-400">${(company.dqThreshold / 1000).toFixed(0)}k</div>
          <div className="text-xs text-zinc-500">DQ Threshold</div>
        </div>
      </div>
    </div>
  );
}

function CompanyDetailPanel({ company }: { company: Company }) {
  const [bannedPhrases, setBannedPhrases] = useState(company.bannedPhrases);
  const [newPhrase, setNewPhrase] = useState('');
  const [companyClosersList, setCompanyClosersList] = useState(company.closers);
  const [saved, setSaved] = useState(false);

  const addPhrase = () => {
    if (newPhrase.trim()) {
      setBannedPhrases([...bannedPhrases, newPhrase.trim()]);
      setNewPhrase('');
    }
  };

  const removePhrase = (phrase: string) => {
    setBannedPhrases(bannedPhrases.filter((p) => p !== phrase));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600/20 border border-indigo-500/30 rounded-xl flex items-center justify-center">
            <Building2 className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-white font-semibold text-lg">{company.name}</h2>
            <div className="text-xs text-zinc-500">Company settings</div>
          </div>
        </div>
        <Button
          size="sm"
          className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2"
          onClick={handleSave}
        >
          {saved ? <><CheckCircle2 className="w-3.5 h-3.5" /> Saved!</> : 'Save Changes'}
        </Button>
      </div>

      <div className="p-6 space-y-6">
        {/* Company Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-zinc-400 text-xs uppercase tracking-wider">Company Name</Label>
            <Input defaultValue={company.name} className="bg-zinc-800 border-zinc-700 text-white" />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-400 text-xs uppercase tracking-wider">Slack Channel</Label>
            <Input defaultValue={company.slackChannel} className="bg-zinc-800 border-zinc-700 text-white" />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-400 text-xs uppercase tracking-wider">DQ Threshold ($)</Label>
            <Input defaultValue={company.dqThreshold} type="number" className="bg-zinc-800 border-zinc-700 text-white" />
          </div>
          <div className="space-y-2">
            <Label className="text-zinc-400 text-xs uppercase tracking-wider">Logo Upload</Label>
            <div className="h-10 bg-zinc-800 border border-zinc-700 border-dashed rounded-lg flex items-center justify-center gap-2 cursor-pointer hover:border-zinc-500 transition-colors">
              <Upload className="w-4 h-4 text-zinc-500" />
              <span className="text-xs text-zinc-500">Upload logo</span>
            </div>
          </div>
        </div>

        <Separator className="bg-zinc-800" />

        {/* Closers */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-zinc-400" />
              Closers ({companyClosersList.length})
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {companyClosersList.map((closer) => (
              <div key={closer} className="flex items-center gap-2 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-1.5">
                <div className="w-5 h-5 bg-indigo-600/30 rounded-full flex items-center justify-center text-xs text-indigo-400">
                  {closer.split(' ').map(n => n[0]).join('')}
                </div>
                <span className="text-sm text-zinc-300">{closer}</span>
                <button onClick={() => setCompanyClosersList(companyClosersList.filter(c => c !== closer))} className="text-zinc-500 hover:text-red-400 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            <button className="flex items-center gap-1.5 bg-zinc-800 border border-zinc-700 border-dashed rounded-lg px-3 py-1.5 text-xs text-zinc-500 hover:text-zinc-300 hover:border-zinc-500 transition-colors">
              <Plus className="w-3 h-3" />
              Add closer
            </button>
          </div>
        </div>

        <Separator className="bg-zinc-800" />

        {/* Banned Phrases */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert className="w-4 h-4 text-zinc-400" />
            <h3 className="text-sm font-semibold text-white">Banned Phrases</h3>
          </div>
          <div className="flex gap-2 mb-3">
            <Input
              placeholder="Add a banned phrase..."
              value={newPhrase}
              onChange={(e) => setNewPhrase(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addPhrase()}
              className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 h-9 text-sm"
            />
            <Button size="sm" onClick={addPhrase} className="bg-indigo-600 hover:bg-indigo-500 h-9 px-4">
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {bannedPhrases.map((phrase) => (
              <div key={phrase} className="flex items-center gap-1.5 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-1.5">
                <span className="text-sm text-red-300">&quot;{phrase}&quot;</span>
                <button onClick={() => removePhrase(phrase)} className="text-red-400/60 hover:text-red-400 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-zinc-800" />

        {/* Custom Rules */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Settings className="w-4 h-4 text-zinc-400" />
            <h3 className="text-sm font-semibold text-white">Custom Rules</h3>
          </div>
          <textarea
            defaultValue={company.customRules}
            rows={3}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-300 placeholder:text-zinc-500 resize-none focus:outline-none focus:border-indigo-500"
          />
        </div>

        <Separator className="bg-zinc-800" />

        {/* Training Samples */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-4 h-4 text-zinc-400" />
            <h3 className="text-sm font-semibold text-white">Training Samples</h3>
          </div>
          <Tabs defaultValue="CLOSED">
            <TabsList className="bg-zinc-800 border border-zinc-700 p-1 mb-4">
              {bucketTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="data-[state=active]:bg-zinc-700 data-[state=active]:text-white text-zinc-400 text-xs gap-1.5"
                  >
                    <Icon className={cn('w-3 h-3', tab.color)} />
                    {tab.label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
            {bucketTabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id}>
                <div className="border border-zinc-700 border-dashed rounded-xl p-8 text-center hover:border-zinc-500 cursor-pointer transition-colors group">
                  <Upload className="w-8 h-8 text-zinc-600 mx-auto mb-3 group-hover:text-zinc-400 transition-colors" />
                  <div className="text-sm text-zinc-500 mb-1">Upload sample {tab.label.toLowerCase()} call</div>
                  <div className="text-xs text-zinc-600">Drag & drop or click to browse · MP3, MP4, M4A</div>
                  <Button size="sm" variant="ghost" className="mt-3 text-indigo-400 hover:text-indigo-300 border border-indigo-500/30">
                    Browse Files
                  </Button>
                </div>
                <div className="mt-4 space-y-2">
                  {[1, 2].map((n) => (
                    <div key={n} className="flex items-center gap-3 bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3">
                      <div className="w-8 h-8 bg-zinc-700 rounded flex items-center justify-center text-xs text-zinc-400">MP3</div>
                      <div className="flex-1">
                        <div className="text-sm text-zinc-300">sample_{tab.label.toLowerCase()}_0{n}.mp3</div>
                        <div className="text-xs text-zinc-500">32 MB · Added Mar {10 + n}, 2026</div>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </div>
  );
}

export default function CompaniesPage() {
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Companies</h1>
            <p className="text-zinc-400 text-sm mt-1">{companies.length} companies configured</p>
          </div>
          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger>
              <Button className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2">
                <Plus className="w-4 h-4" />
                Add Company
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-zinc-900 border-zinc-800 text-white max-w-md">
              <DialogHeader>
                <DialogTitle className="text-white">Add New Company</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div className="space-y-2">
                  <Label className="text-zinc-400 text-xs">Company Name</Label>
                  <Input placeholder="Acme Corp" className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500" />
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-400 text-xs">Slack Channel</Label>
                  <Input placeholder="#company-sales-reports" className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500" />
                </div>
                <div className="space-y-2">
                  <Label className="text-zinc-400 text-xs">DQ Threshold ($)</Label>
                  <Input type="number" placeholder="5000" className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500" />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button variant="ghost" className="flex-1 text-zinc-400 hover:text-white" onClick={() => setShowAddDialog(false)}>Cancel</Button>
                  <Button className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white" onClick={() => setShowAddDialog(false)}>Create Company</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className={cn('grid gap-6', selectedCompany ? 'grid-cols-1 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-3')}>
          {/* Company cards */}
          <div className={cn('space-y-4', selectedCompany ? 'lg:col-span-1' : 'md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-4 space-y-0')}>
            {companies.map((company) => (
              <CompanyCard
                key={company.id}
                company={company}
                onClick={() => setSelectedCompany(selectedCompany?.id === company.id ? null : company)}
                isSelected={selectedCompany?.id === company.id}
              />
            ))}
          </div>

          {/* Detail panel */}
          {selectedCompany && (
            <div className="lg:col-span-2">
              <CompanyDetailPanel company={selectedCompany} />
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
