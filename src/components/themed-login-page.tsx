
'use client';

import { useActionState, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { login } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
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
  const [showPassword, setShowPassword] = useState(false);
  const LogoComponent = logos[theme.logo] || null;

  return (
    <div className="w-full max-w-md">
      <form action={dispatch}>
        <Card>
          <CardContent className="p-8 space-y-6">
            <div className="flex justify-center pb-6 border-b border-blue-200">
              {LogoComponent && <LogoComponent />}
            </div>
            <div className="text-center">
                <h2 className="font-semibold">Virtue Analytics Smart Transcripts (VAST)</h2>
            </div>
            <div className="space-y-4">
              <Input id="email" name="email" type="email" placeholder="Username" required />
              {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email}</p>}

              <div className="relative">
                <Input 
                  id="password" 
                  name="password" 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="Password" 
                  required 
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground hover:text-foreground"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {state.errors?.password && <p className="text-sm text-destructive">{state.errors.password}</p>}
            </div>

            {state.message && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}

            <div className="flex justify-center">
              <LoginButton />
            </div>
            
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
      variant="outline"
      className="border-accent text-accent hover:bg-accent/10 rounded-full px-12" 
      disabled={pending} 
      aria-disabled={pending}
    >
      {pending ? 'Logging in...' : 'Login'}
    </Button>
  );
}
