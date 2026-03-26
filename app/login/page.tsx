import { Suspense } from 'react';
import Link from 'next/link';
import { Package2 } from 'lucide-react';
import { LoginForm } from './components/LoginForm';

// Note: Ensure the layout doesn't conflict with root layout.
export default function LoginPage() {
  return (
    <div className="container relative min-h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
        <div className="absolute inset-0 bg-primary" />
        <div className="relative z-20 flex items-center text-lg font-medium">
          <Package2 className="mr-2 h-6 w-6" />
          Salemore
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              "This platform has completely transformed how we run both our retail stores and online business. Everything is perfectly in sync."
            </p>
            <footer className="text-sm">Sofia Davis, Store Owner</footer>
          </blockquote>
        </div>
      </div>
      <div className="lg:p-8">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">
              Welcome back
            </h1>
            <p className="text-sm text-muted-foreground">
              Enter your email to sign in to your account
            </p>
          </div>
          
          <Suspense fallback={<div className="h-[300px] flex items-center justify-center">Loading...</div>}>
            <LoginForm />
          </Suspense>

          <p className="px-8 text-center text-sm text-muted-foreground">
            Don't have a store yet?{" "}
            <Link
              href="/register"
              className="underline underline-offset-4 hover:text-primary"
            >
              Create one now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
