import { LoginForm } from '@/components/login-form';

export default function LoginPage() {
  return (
    <div className="w-full max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-primary">
          VAST Navigator
        </h1>
        <p className="mt-2 text-muted-foreground">
          Sign in to manage student applications
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
