'use client';

import { useContext } from 'react';
import { AppContext } from '@/context/AppContext';
import { categories, users, gigs } from '@/lib/data';
import type { Gig, JobCategory, User } from '@/lib/types';
import GigCard from '@/components/GigCard';
import WorkerProfileCard from '@/components/WorkerProfileCard';
import { Card } from '@/components/ui/card';

const WorkerView = ({ searchQuery }: { searchQuery: string }) => {
  const filteredGigs = gigs.filter(gig => 
    gig.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    gig.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    gig.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-headline text-3xl font-bold tracking-tight">
          Find Your Next Gig
        </h2>
        <p className="text-muted-foreground mt-2">
          Browse through the latest job opportunities available in your area.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGigs.map((gig) => (
          <GigCard key={gig.id} gig={gig} />
        ))}
      </div>
    </div>
  );
};

const PosterView = ({ searchQuery }: { searchQuery: string }) => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const workersByCategory = categories
    .map(category => {
      const filteredWorkers = users.filter(user =>
        user.role === 'worker' &&
        user.category === category.name &&
        (
          user.name.toLowerCase().includes(lowercasedQuery) ||
          user.skills.some(skill => skill.toLowerCase().includes(lowercasedQuery)) ||
          category.name.toLowerCase().includes(lowercasedQuery)
        )
      );

      return {
        ...category,
        workers: filteredWorkers
      };
    })
    .filter(category => category.workers.length > 0);


  return (
    <div className="space-y-8">
       <div>
        <h2 className="font-headline text-3xl font-bold tracking-tight">
          Discover Local Talent
        </h2>
        <p className="text-muted-foreground mt-2">
          Find verified and skilled workers for your next project.
        </p>
      </div>
      <div className="space-y-12">
        {workersByCategory.length > 0 ? (
          workersByCategory.map(category => (
            <section key={category.id}>
              <div className="flex items-center gap-3 mb-6">
                  <div className="bg-primary/10 p-2 rounded-lg">
                      <category.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-headline text-2xl font-semibold">{category.name}</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category.workers.map(worker => (
                  <WorkerProfileCard key={worker.id} worker={worker} />
                ))}
              </div>
            </section>
          ))
        ) : (
          <p className="text-center text-muted-foreground">No workers or categories match your search.</p>
        )}
      </div>
    </div>
  );
};

export default function Home() {
  const context = useContext(AppContext);

  if (!context) {
    return null; 
  }

  const { mode, searchQuery } = context;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {mode === 'worker' ? <WorkerView searchQuery={searchQuery} /> : <PosterView searchQuery={searchQuery} />}
    </div>
  );
}
