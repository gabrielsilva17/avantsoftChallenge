import { PropsWithChildren } from 'react';

export function AuthLayout({ children }: PropsWithChildren) {
  return (
    <main className="min-h-svh bg-background">
      <div className="min-h-svh grid place-items-center p-4">
        {children}
      </div>
    </main>
  );
}