'use client';

import { useContext } from 'react';
import Image from 'next/image';
import { AppContext } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { User as UserIcon, Star, CheckCircle, MapPin, Phone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function MyProfilePage() {
  const context = useContext(AppContext);

  if (!context) return null;
  const { user, openAuthModal } = context;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-6">My Profile</h1>
      <Card>
        <CardContent className="pt-6">
          {user ? (
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="flex-shrink-0 text-center">
                <Image
                  src={user.avatarUrl}
                  alt={user.name}
                  width={128}
                  height={128}
                  className="rounded-full mx-auto border-4 border-primary/20 shadow-md"
                />
                <h2 className="font-headline text-2xl font-bold mt-4">{user.name}</h2>
                <div className="flex items-center justify-center gap-2 text-muted-foreground mt-1">
                  <MapPin className="w-4 h-4" />
                  <span>{user.location}</span>
                </div>
                 <div className="flex items-center justify-center gap-2 text-muted-foreground mt-1">
                  <Phone className="w-4 h-4" />
                  <span>{user.phone}</span>
                </div>
              </div>

              <div className="flex-grow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-400" fill="currentColor" />
                    <span className="font-bold">{user.rating.toFixed(1)}</span>
                    <span className="text-sm text-muted-foreground">({user.reviewCount} reviews)</span>
                  </div>
                  {user.isVerified && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
                <p className="text-muted-foreground italic mb-6">"{user.tagline}"</p>
                
                <div>
                  <h3 className="font-headline text-lg font-semibold mb-3">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {user.skills.map(skill => (
                      <Badge key={skill} variant="outline" className="text-sm py-1 px-3">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button className="mt-8 w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/90">Edit Profile</Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <UserIcon className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold">View Your Profile</h3>
              <p className="text-muted-foreground mt-2 max-w-sm">
                Log in to create and manage your Jobbydoo profile.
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
