
'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { LyonLogo } from './logos/lyon-logo';
import { VirtueLogo } from './logos/virtue-logo';
import { Separator } from '@/components/ui/separator';
import { useAppDispatch } from '@/lib/redux/hooks';
import { loginSuccess } from '@/lib/redux/features/auth-slice';
import { useLoginUserMutation } from '@/services/auth.api';
import { getTokenStatus } from '@/services/auth.api';
import { getOrganisationDetails, getUserProfile } from '@/services/misc.api';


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
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const LogoComponent = logos[theme.logo] || null;
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [loginUser, { isLoading, isSuccess, data: loginData, error: loginError }] = useLoginUserMutation();

  const handleFullLoginFlow = async (data: any) => {
    try {
        const token = data.accessToken;
        if (!token) {
            throw new Error('Login failed: No access token received.');
        }

        const tokenStatus = await getTokenStatus(token);
        if (!tokenStatus || !tokenStatus.orgRef?.id || !tokenStatus.userRef?.id) {
            throw new Error('Failed to verify token status.');
        }

        const [orgDetails, userDetails] = await Promise.all([
            getOrganisationDetails(tokenStatus.orgRef.id, token),
            getUserProfile(tokenStatus.userRef.id, token)
        ]);
        
        const userData = {
            ...data, // Pass the whole login response data
            token: token,
            userId: tokenStatus.userRef.id,
            username: tokenStatus.username,
            orgRef: tokenStatus.orgRef,
            role: userDetails.type,
            name: userDetails.fullName,
            firstName: userDetails.firstName,
            lastName: userDetails.lastName,
            roles: userDetails.roles,
            email: userDetails.email,
            orgAccessKeyword: orgDetails.accessKeyword,
            sponsoredIpedsId: orgDetails.ipedsId,
            extraData: userDetails.extraData,
            logo: orgDetails.uiConfig.logoId,
            department: userDetails.extraData?.department,
        };

        dispatch(loginSuccess(userData));
        sessionStorage.setItem("top5-user", JSON.stringify(userData));
        // Set cookie for server-side session validation
        Cookies.set('auth_token', token, { expires: 7, secure: process.env.NODE_ENV === 'production' });
        router.push('/');
    } catch (err: any) {
        console.error("Login flow error:", err);
        setError(err.message || 'An unexpected error occurred during login.');
        Cookies.remove('auth_token');
        sessionStorage.removeItem('top5-user');
    }
  };


  useEffect(() => {
    if (isSuccess && loginData) {
      handleFullLoginFlow(loginData);
    }
    if (loginError) {
      if ('data' in loginError) {
        const errorData = loginError.data as { message?: string };
        setError(errorData.message || 'Login failed.');
      } else if ('error' in loginError) {
        setError(loginError.error);
      } else {
        setError('An unknown error occurred.');
      }
    }
  }, [isSuccess, loginData, loginError]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    await loginUser({ username: email, password });
  };
  

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit}>
        <Card>
          <CardContent className="p-8 space-y-6">
            <div className="flex justify-center pb-6">
              {LogoComponent && <LogoComponent />}
            </div>
            <Separator className="bg-blue-200" />
            <div className="text-center">
                <h2 className="font-semibold">Virtue Analytics Smart Transcripts (VAST)</h2>
            </div>
            <div className="space-y-4">
              <Input 
                id="email" 
                name="email" 
                type="text" 
                placeholder="Username" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <div className="relative">
                <Input 
                  id="password" 
                  name="password" 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="Password" 
                  required 
                  className="pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="flex justify-center">
              <Button 
                type="submit" 
                variant="outline"
                className="border-accent text-accent hover:bg-accent/10 rounded-full px-12" 
                disabled={isLoading} 
                aria-disabled={isLoading}
              >
                {isLoading ? 'Logging in...' : 'Login'}
              </Button>
            </div>
            
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
