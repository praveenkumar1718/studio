'use client';

import { useContext } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AppContext } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MapPin, User as UserIcon, LogOut } from 'lucide-react';
import Logo from '../Logo';
import { useRouter } from 'next/navigation';

export default function Header() {
  const context = useContext(AppContext);
  const router = useRouter();

  if (!context) {
    return (
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <div className="mr-4 hidden md:flex">
            <Logo />
          </div>
        </div>
      </header>
    );
  }

  const { user, openAuthModal, logout, setMode } = context;
  
  const handleWorkerModeClick = () => {
    setMode('worker');
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-card">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <Logo />
          </Link>

          <div className="hidden lg:flex items-center gap-2">
            <MapPin className="h-5 w-5 text-muted-foreground" />
            <span className="font-medium">San Francisco, CA</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
            <Button variant="outline" onClick={handleWorkerModeClick}>Worker Mode</Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.phone}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Link href="/my-profile" passHref><DropdownMenuItem><UserIcon className="mr-2 h-4 w-4" />Profile</DropdownMenuItem></Link>
                <DropdownMenuItem onClick={logout}><LogOut className="mr-2 h-4 w-4" />Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
                <Button onClick={openAuthModal} className="bg-primary hover:bg-primary/90">
                    Log In / Sign Up
                </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
