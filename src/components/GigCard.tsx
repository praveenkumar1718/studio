'use client';
import type { Gig } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, ArrowRight } from 'lucide-react';
import { AppContext } from '@/context/AppContext';
import { useContext } from 'react';
import { useToast } from '@/hooks/use-toast';

interface GigCardProps {
  gig: Gig;
}

export default function GigCard({ gig }: GigCardProps) {
  const context = useContext(AppContext);
  const { toast } = useToast();

  const handleApply = () => {
    if (!context) return;
    if (!context.user) {
        context.openAuthModal();
    } else if (context.user.role !== 'worker') {
        toast({
            variant: "destructive",
            title: "Action Not Allowed",
            description: "Only users with a worker profile can apply for jobs.",
        });
    } else {
        toast({
            title: "Application Sent!",
            description: `You've successfully applied for "${gig.title}".`,
        });
    }
  }

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                 <Badge variant="secondary" className="mb-2">{gig.category}</Badge>
                <CardTitle className="font-headline text-xl">{gig.title}</CardTitle>
            </div>
            <div className="text-right flex-shrink-0 ml-4">
                <p className="text-2xl font-bold text-primary">${gig.pay}</p>
                <p className="text-sm text-muted-foreground">Fixed Price</p>
            </div>
        </div>
        <div className="flex items-center text-sm text-muted-foreground pt-2">
            <MapPin className="w-4 h-4 mr-1.5"/>
            <span>{gig.location}</span>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{gig.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Button onClick={handleApply} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
          Apply Now
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
