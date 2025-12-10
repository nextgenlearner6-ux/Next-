'use client';

import Link from 'next/link';
import {usePathname, useRouter} from 'next/navigation';
import {Home, ClipboardCheck, User, Settings as SettingsIcon, ShieldCheck, LogOut} from 'lucide-react';
import {cn} from '@/lib/utils';
import {Logo} from './logo';
import { useContext } from 'react';
import { AppContext } from '@/context/app-context';
import { useAuth } from '@/firebase';

const baseNavItems = [
  {href: '/dashboard', icon: Home, label: 'Home'},
  {href: '/dashboard/tests', icon: ClipboardCheck, label: 'Attempt Test'},
  {href: '/dashboard/profile', icon: User, label: 'Profile'},
];

const adminNavItem = {href: '/dashboard/admin', icon: ShieldCheck, label: 'Admin'};
const settingsNavItem = {href: '/dashboard/settings', icon: SettingsIcon, label: 'Settings'};


export function MainNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { student, user } = useContext(AppContext);
  const auth = useAuth();

  const handleLogout = () => {
    if (auth) {
        auth.signOut().then(() => {
            router.push('/login');
        });
    }
  }

  // Hide nav on the login page
  if (pathname === '/login' || pathname === '/') {
    return null;
  }

  const isNavItemActive = (href: string) => {
    if (href === '/dashboard') return pathname === href;
    if (href === '/dashboard/tests') return pathname.startsWith('/dashboard/tests');
    return pathname.startsWith(href);
  };
  
  const isAdmin = student?.name?.trim() === 'Hafiz Taufique';

  const navItems = [...baseNavItems];
  if (isAdmin) {
    navItems.splice(3, 0, adminNavItem); // Insert Admin item at the correct position
  }
  navItems.push(settingsNavItem);


  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
        <div className="flex flex-col flex-grow border-r border-border bg-card/30 backdrop-blur-xl p-4">
          <div className="mb-8">
            <Logo />
          </div>
          <nav className="flex-1 space-y-2">
            {navItems.map(item => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                  isNavItemActive(item.href) && 'bg-primary/10 text-primary',
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
            {user && (
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-destructive transition-all hover:bg-destructive/10"
                >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                </button>
            )}
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/80 backdrop-blur-xl">
        <div className="grid h-16 grid-cols-5 items-center justify-around">
          {navItems.slice(0, 5).map(item => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 text-muted-foreground transition-all hover:text-primary w-full h-full relative',
                isNavItemActive(item.href) && 'text-primary'
              )}
            >
              <div className={cn(
                'absolute top-0 h-1 w-10 rounded-b-full transition-all',
                 isNavItemActive(item.href) ? 'bg-primary' : 'bg-transparent'
              )}></div>
              <item.icon className="h-6 w-6" />
              <span className="text-xs text-center">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
