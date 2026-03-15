'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  Zap,
  LayoutDashboard,
  PhoneCall,
  Building2,
  Hash,
  Video,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Menu,
  X,
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/calls', label: 'Calls', icon: PhoneCall },
  { href: '/companies', label: 'Companies', icon: Building2 },
  { href: '/slack-settings', label: 'Slack Settings', icon: Hash },
  { href: '/fathom-settings', label: 'Fathom Settings', icon: Video },
];

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export default function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={cn(
        'flex items-center gap-3 px-4 py-5 border-b border-zinc-800',
        collapsed && !mobile ? 'justify-center px-2' : ''
      )}>
        <div className="flex items-center justify-center w-8 h-8 bg-indigo-600 rounded-lg flex-shrink-0">
          <Zap className="w-4 h-4 text-white" />
        </div>
        {(!collapsed || mobile) && (
          <div>
            <div className="text-sm font-semibold text-white leading-tight">Sales Coach AI</div>
            <div className="text-xs text-zinc-500 leading-tight">Powered by AI</div>
          </div>
        )}
        {!mobile && (
          <button
            onClick={onToggle}
            className={cn(
              'ml-auto text-zinc-500 hover:text-white transition-colors',
              collapsed ? 'hidden' : 'block'
            )}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => mobile && setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                isActive
                  ? 'bg-zinc-800 text-white font-medium'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800/60',
                collapsed && !mobile ? 'justify-center px-2' : ''
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {(!collapsed || mobile) && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className={cn(
        'p-3 border-t border-zinc-800',
        collapsed && !mobile ? 'flex justify-center' : ''
      )}>
        {(!collapsed || mobile) ? (
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-zinc-800/60 cursor-pointer group">
            <Avatar className="w-8 h-8 flex-shrink-0">
              <AvatarFallback className="bg-indigo-600 text-white text-xs font-semibold">MA</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">Maria Admin</div>
              <div className="text-xs text-zinc-500 truncate">admin@salescoach.ai</div>
            </div>
            <LogOut className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 flex-shrink-0" />
          </div>
        ) : (
          <Avatar className="w-8 h-8">
            <AvatarFallback className="bg-indigo-600 text-white text-xs font-semibold">MA</AvatarFallback>
          </Avatar>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/60"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <div className={cn(
        'lg:hidden fixed left-0 top-0 bottom-0 z-40 w-64 bg-zinc-950 border-r border-zinc-800 transition-transform duration-200',
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <SidebarContent mobile />
      </div>

      {/* Desktop sidebar */}
      <div className={cn(
        'hidden lg:flex flex-col bg-zinc-950 border-r border-zinc-800 transition-all duration-200',
        collapsed ? 'w-16' : 'w-60'
      )}>
        <SidebarContent />
        {collapsed && (
          <button
            onClick={onToggle}
            className="absolute top-5 -right-3 w-6 h-6 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center text-zinc-400 hover:text-white"
          >
            <ChevronRight className="w-3 h-3" />
          </button>
        )}
      </div>
    </>
  );
}
