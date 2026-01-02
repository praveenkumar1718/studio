import type { User } from '@/lib/types';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, CheckCircle } from 'lucide-react';

interface WorkerProfileCardProps {
  worker: User;
}

export default function WorkerProfileCard({ worker }: WorkerProfileCardProps) {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <CardContent className="p-4 text-center">
        <div className="relative inline-block">
            <Image
            src={worker.avatarUrl}
            alt={worker.name}
            width={80}
            height={80}
            className="rounded-full mx-auto mb-3 border-4 border-background shadow-sm"
            data-ai-hint="person portrait"
            />
            {worker.isVerified && (
                <div className="absolute bottom-1 right-1 bg-green-500 rounded-full p-0.5 border-2 border-background">
                    <CheckCircle className="w-4 h-4 text-white" />
                </div>
            )}
        </div>
        <h3 className="font-headline text-lg font-semibold">{worker.name}</h3>
        <div className="flex items-center justify-center text-sm text-muted-foreground mt-1">
          <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
          <span>{worker.rating.toFixed(1)}</span>
          <span className='mx-1'>·</span>
          <span>{worker.reviewCount} reviews</span>
        </div>
        <p className="text-sm text-muted-foreground mt-2 h-10 line-clamp-2">
            {worker.tagline}
        </p>
        <div className="flex flex-wrap gap-1.5 justify-center mt-3">
          {worker.skills.slice(0, 2).map((skill) => (
            <Badge key={skill} variant="secondary" className="font-normal">{skill}</Badge>
          ))}
          {worker.skills.length > 2 && <Badge variant="secondary">+{worker.skills.length - 2}</Badge>}
        </div>
      </CardContent>
    </Card>
  );
}
