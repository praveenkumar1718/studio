'use client';

import { useContext } from 'react';
import { AppContext } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare } from 'lucide-react';

export default function MyChatsPage() {
  const context = useContext(AppContext);

  if (!context) return null;
  const { user, openAuthModal } = context;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-3xl font-bold mb-6">My Chats</h1>
      <Card>
        <CardContent className="pt-6">
          {user ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <MessageSquare className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold">No Messages Yet</h3>
              <p className="text-muted-foreground mt-2 max-w-sm">
                When you start a conversation with a worker or a poster, it will appear here.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <MessageSquare className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold">Access Your Conversations</h3>
              <p className="text-muted-foreground mt-2 max-w-sm">
                Log in to view and manage your chats with other users.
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
