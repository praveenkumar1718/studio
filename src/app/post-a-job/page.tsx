'use client';

import { useContext } from 'react';
import { AppContext } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { PlusCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { categories } from '@/lib/data';

export default function PostAJobPage() {
  const context = useContext(AppContext);

  if (!context) return null;
  const { user, openAuthModal } = context;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {user ? (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Post a New Gig</CardTitle>
              <CardDescription>Fill out the details below to find the perfect worker for your job.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title</Label>
                <Input id="title" placeholder="e.g., Fix Leaky Faucet" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Describe the job in detail..." />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="e.g., Downtown, SF" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pay">Compensation ($)</Label>
                  <Input id="pay" type="number" placeholder="e.g., 150" />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                <PlusCircle className="mr-2 h-4 w-4" /> Post Gig
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <PlusCircle className="w-16 h-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold">Ready to Hire?</h3>
                <p className="text-muted-foreground mt-2 max-w-sm">
                  Log in or create an account to post a job and connect with skilled workers.
                </p>
                <Button onClick={openAuthModal} className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
                  Log In / Sign Up
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
