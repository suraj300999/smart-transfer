'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { login } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { LyonLogo } from './logos/lyon-logo';
import { VirtueLogo } from './logos/virtue-logo';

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
    <div className="w-full max-w-md space-y-6">
      <div className="text-center space-y-4">
        {LogoComponent && <LogoComponent className="mx-auto" />}
        <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">
            {theme.title}
            </h1>
            <p className="mt-2 text-muted-foreground">
            {theme.subtitle}
            </p>
        </div>
      </div>
      
      <form action={dispatch}>
        <Card>
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>Enter your credentials to access your account.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email / Username</Label>
              <Input id="email" name="email" type="email" placeholder="m@example.com" required />
              {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
              {state.errors?.password && <p className="text-sm text-destructive">{state.errors.password}</p>}
            </div>
            {state.message && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <LoginButton />
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Forgot Password?
            </Link>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}

function LoginButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending} aria-disabled={pending}>
      {pending ? 'Logging in...' : 'Login'}
    </Button>
  );
}
