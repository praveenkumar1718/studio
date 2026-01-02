'use client';

import { useContext, useState } from 'react';
import { AppContext } from '@/context/AppContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import Logo from '../Logo';

export default function AuthModal() {
  const context = useContext(AppContext);
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!context) return null;
  const { isAuthModalOpen, closeAuthModal, login } = context;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      // Mock API call
      setIsLoading(false);
      setStep(2);
      toast({
        title: 'OTP Sent',
        description: `An OTP has been sent to ${phone}. (It's 123456)`,
      });
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      // Mock API call
      const success = login(phone, otp);
      setIsLoading(false);
      if (success) {
        toast({
          title: 'Login Successful',
          description: "You're now logged in.",
        });
        closeAuthModal();
        setStep(1);
        setPhone('');
        setOtp('');
      } else {
        toast({
          variant: 'destructive',
          title: 'Login Failed',
          description: 'Invalid phone number or OTP. Please try again.',
        });
      }
    }, 1000);
  };

  const handleClose = () => {
    closeAuthModal();
    // Reset state on close after a small delay to allow animation
    setTimeout(() => {
        setStep(1);
        setPhone('');
        setOtp('');
    }, 300)
  }

  return (
    <Dialog open={isAuthModalOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-center font-headline text-2xl">
            <div className='flex justify-center mb-4'>
                <Logo />
            </div>
            {step === 1 ? 'Log In or Sign Up' : 'Verify Your Number'}
          </DialogTitle>
          <DialogDescription className="text-center">
            {step === 1
              ? 'Enter your phone number to continue.'
              : `We've sent a 6-digit code to ${phone}.`}
          </DialogDescription>
        </DialogHeader>
        {step === 1 ? (
          <form onSubmit={handleSendOtp} className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                required
              />
            </div>
            <Button type="submit" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Send OTP'}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="otp">6-Digit OTP</Label>
              <Input
                id="otp"
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                required
                maxLength={6}
              />
            </div>
            <Button type="submit" disabled={isLoading} className="bg-accent text-accent-foreground hover:bg-accent/90">
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Verify & Continue'}
            </Button>
             <Button variant="link" size="sm" onClick={() => setStep(1)} className="text-muted-foreground">
              Back
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
