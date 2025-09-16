'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { login } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import { LyonLogo } from './logos/lyon-logo';
import { VirtueLogo } from './logos/virtue-logo';
import { Separator } from './ui/separator';

type Theme = {
  name: string;
  logo: string;
  title: string;
  subtitle: string;
}

const logos: { [key: string]: React.ComponentType<any> } = {
  lyon: LyonLogo,
  virtue: VirtueLogo,
};

export function ThemedLoginPage({ theme }: { theme: Theme }) {
  const initialState = { message: null, errors: {} };
  const [state, dispatch] = useActionState(login, initialState);
  const LogoComponent = logos[theme.logo] || null;

  return (
    <div className="w-full max-w-sm">
      <form action={dispatch}>
        <Card>
          <CardContent className="p-8 space-y-6">
            <div className="flex justify-center">
              {LogoComponent && <LogoComponent />}
            </div>
            <Separator />
            <div className="text-center">
                <h2 className="font-semibold">Virtue Analytics Smart Transcripts (VAST)</h2>
            </div>
            <div className="space-y-4">
              <Input id="email" name="email" type="email" placeholder="Username" required />
              {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email}</p>}

              <Input id="password" name="password" type="password" placeholder="Password" required />
              {state.errors?.password && <p className="text-sm text-destructive">{state.errors.password}</p>}
            </div>

            {state.message && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}

            <LoginButton />
            
          </CardContent>
        </Card>
      </form>
    </div>
  );
}

function LoginButton() {
  const { pending } = useFormStatus();
  return (
    <Button 
      type="submit" 
      className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-full" 
      disabled={pending} 
      aria-disabled={pending}
    >
      {pending ? 'Logging in...' : 'Login'}
    </Button>
  );
}
