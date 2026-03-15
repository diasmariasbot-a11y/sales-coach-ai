'use client';

import { useState, useMemo } from 'react';
import AppLayout from '@/components/AppLayout';
import { calls, closers, companies, BucketType } from '@/lib/mockData';
import { getBucketColor, getBucketLabel } from '@/lib/bucketUtils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
  Search,
  Clock,
  ChevronLeft,
  ChevronRight,
  Eye,
  Phone,
} from 'lucide-react';

const PAGE_SIZE = 10;
const BUCKETS: BucketType[] = ['CLOSED', 'FRINGE', 'RED_FLAG', 'DQ', 'GENERAL'];

export default function CallsPage() {
  const [search, setSearch] = useState('');
  const [filterCloser, setFilterCloser] = useState('all');
  const [filterCompany, setFilterCompany] = useState('all');
  const [filterBucket, setFilterBucket] = useState('all');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return calls.filter((c) => {
      const matchSearch =
        c.leadName.toLowerCase().includes(search.toLowerCase()) ||
        c.closerName.toLowerCase().includes(search.toLowerCase());
      const matchCloser = filterCloser === 'all' || c.closerName === filterCloser;
      const matchCompany = filterCompany === 'all' || c.company === filterCompany;
      const matchBucket = filterBucket === 'all' || c.bucket === filterBucket;
      return matchSearch && matchCloser && matchCompany && matchBucket;
    });
  }, [search, filterCloser, filterCompany, filterBucket]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetPage = () => setPage(1);

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Calls</h1>
            <p className="text-zinc-400 text-sm mt-1">{filtered.length} calls found</p>
          </div>
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2">
            <Phone className="w-4 h-4 text-zinc-500" />
            <span className="text-sm text-zinc-400">{calls.length} total</span>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 mb-6">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                placeholder="Search leads or closers..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); resetPage(); }}
                className="pl-9 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 h-9 text-sm"
              />
            </div>

            <Select value={filterCloser} onValueChange={(v) => { setFilterCloser(v ?? 'all'); resetPage(); }}>
              <SelectTrigger className="w-44 bg-zinc-800 border-zinc-700 text-white h-9 text-sm">
                <SelectValue placeholder="All closers" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-700">
                <SelectItem value="all" className="text-zinc-300">All Closers</SelectItem>
                {closers.map((c) => (
                  <SelectItem key={c.id} value={c.name} className="text-zinc-300">{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filterCompany} onValueChange={(v) => { setFilterCompany(v ?? 'all'); resetPage(); }}>
              <SelectTrigger className="w-40 bg-zinc-800 border-zinc-700 text-white h-9 text-sm">
                <SelectValue placeholder="All companies" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-700">
                <SelectItem value="all" className="text-zinc-300">All Companies</SelectItem>
                {companies.map((co) => (
                  <SelectItem key={co.id} value={co.name} className="text-zinc-300">{co.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filterBucket} onValueChange={(v) => { setFilterBucket(v ?? 'all'); resetPage(); }}>
              <SelectTrigger className="w-36 bg-zinc-800 border-zinc-700 text-white h-9 text-sm">
                <SelectValue placeholder="All buckets" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-700">
                <SelectItem value="all" className="text-zinc-300">All Buckets</SelectItem>
                {BUCKETS.map((b) => (
                  <SelectItem key={b} value={b} className="text-zinc-300">{getBucketLabel(b)}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            {(search || filterCloser !== 'all' || filterCompany !== 'all' || filterBucket !== 'all') && (
              <Button
                variant="ghost"
                size="sm"
                className="h-9 text-zinc-400 hover:text-white"
                onClick={() => { setSearch(''); setFilterCloser('all'); setFilterCompany('all'); setFilterBucket('all'); resetPage(); }}
              >
                Clear filters
              </Button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wider px-5 py-3">Date</th>
                  <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wider px-5 py-3">Lead</th>
                  <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wider px-5 py-3">Closer</th>
                  <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wider px-5 py-3">Company</th>
                  <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wider px-5 py-3">Bucket</th>
                  <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wider px-5 py-3">Duration</th>
                  <th className="text-right text-xs font-medium text-zinc-500 uppercase tracking-wider px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-zinc-500">
                      No calls match your filters
                    </td>
                  </tr>
                ) : (
                  paginated.map((call) => (
                    <tr
                      key={call.id}
                      className="hover:bg-zinc-800/50 transition-colors group"
                    >
                      <td className="px-5 py-4 text-sm text-zinc-400 whitespace-nowrap">
                        {new Date(call.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </td>
                      <td className="px-5 py-4">
                        <Link href={`/calls/${call.id}`} className="text-sm font-medium text-white hover:text-indigo-400 transition-colors">
                          {call.leadName}
                        </Link>
                        {call.amount && (
                          <div className="text-xs text-green-400">${call.amount.toLocaleString()}</div>
                        )}
                      </td>
                      <td className="px-5 py-4 text-sm text-zinc-300">{call.closerName}</td>
                      <td className="px-5 py-4 text-sm text-zinc-400">{call.company}</td>
                      <td className="px-5 py-4">
                        <span className={cn(
                          'inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border',
                          getBucketColor(call.bucket)
                        )}>
                          {getBucketLabel(call.bucket)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm text-zinc-400">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {call.duration}m
                        </div>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <Link href={`/calls/${call.id}`}>
                          <Button size="sm" variant="ghost" className="h-7 px-3 text-xs text-zinc-400 hover:text-white gap-1.5">
                            <Eye className="w-3 h-3" />
                            View
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-5 py-4 border-t border-zinc-800">
              <span className="text-xs text-zinc-500">
                Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-zinc-400 hover:text-white"
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Button
                    key={p}
                    size="sm"
                    variant={p === page ? 'default' : 'ghost'}
                    className={cn(
                      'h-8 w-8 p-0 text-xs',
                      p === page
                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                        : 'text-zinc-400 hover:text-white'
                    )}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </Button>
                ))}
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-8 w-8 p-0 text-zinc-400 hover:text-white"
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
