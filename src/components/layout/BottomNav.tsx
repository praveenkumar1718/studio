'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from '@/lib/data';
import { cn } from '@/lib/utils';
import { AppContext } from '@/context/AppContext';
import { useContext } from 'react';

export default function BottomNav() {
  const pathname = usePathname();
  const context = useContext(AppContext);

  const handleProtectedClick = (e: React.MouseEvent, href: string) => {
    if (!context) return;

    const protectedRoutes = ['/my-jobs', '/post-a-job', '/my-chats', '/my-profile'];
    if (protectedRoutes.includes(href) && !context.user) {
      e.preventDefault();
      context.openAuthModal();
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-card border-t z-50">
      <nav className="h-full">
        <ul className="flex justify-around items-center h-full">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(e) => handleProtectedClick(e, item.href)}
                  className="flex flex-col items-center justify-center w-16 h-full"
                  aria-current={isActive ? 'page' : undefined}
                >
                  <item.icon
                    className={cn(
                      'h-6 w-6 mb-1 transition-colors',
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    )}
                  />
                  <span
                    className={cn(
                      'text-xs font-medium transition-colors',
                      isActive ? 'text-primary' : 'text-muted-foreground'
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
