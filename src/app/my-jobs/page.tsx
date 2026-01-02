'use client';

import { useContext } from 'react';
import { AppContext } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Briefcase } from 'lucide-react';
import { gigs } from '@/lib/data';
import GigCard from '@/components/GigCard';

export default function MyJobsPage() {
  const context = useContext(AppContext);
  
  if (!context) return null;
  const { user, openAuthModal } = context;

  const userGigs = user ? gigs.filter(gig => gig.postedBy === user.id) : [];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-6">My Jobs</h1>
      <Card>
        <CardContent className="pt-6">
          {user ? (
            userGigs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userGigs.map(gig => <GigCard key={gig.id} gig={gig} />)}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <Briefcase className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold">No Jobs Found</h3>
                <p className="text-muted-foreground mt-2 max-w-sm">
                  You haven't posted or applied to any jobs yet.
                </p>
              </div>
            )
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <Briefcase className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold">Access Your Jobs</h3>
              <p className="text-muted-foreground mt-2 max-w-sm">
                Please log in to view and manage your job applications and postings.
              </p>
              <Button onClick={openAuthModal} className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
                Log In / Sign Up
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
