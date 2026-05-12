'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';

export default function Home() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleApplyClick = () => {
    setIsRedirecting(true);
    router.push('/apply');
  };

  const handleAuthClick = () => {
    setIsRedirecting(true);
    router.push('/auth');
  };

  // Don't auto-redirect - let user choose their action
  if (loading || isRedirecting) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-5 py-16" style={{ background: 'var(--color-bg)' }}>
        <div className="text-center max-w-lg">
          <p className="mb-4 text-xs font-medium uppercase tracking-widest" style={{ color: 'var(--color-text-secondary)' }}>
            sokiwrld
          </p>
          <h1 className="mb-6 text-4xl font-light tracking-tight">
            SOKIWRLD
          </h1>
          <p className="mb-12 text-lg leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
            Exclusive community platform
          </p>

          {/* Loading indicator */}
          <div className="flex items-center justify-center">
            <div 
              className="w-12 h-12 rounded-full border-2 border-transparent border-t-white animate-spin"
              style={{
                borderTopColor: 'var(--color-neon)',
                boxShadow: '0 0 20px var(--color-neon-glow)'
              }}
            ></div>
          </div>
        </div>
      </main>
    );
  }

  // Show different content based on user state
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-5 py-16" style={{ background: 'var(--color-bg)' }}>
      <div className="text-center max-w-lg">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest" style={{ color: 'var(--color-text-secondary)' }}>
          sokiwrld
        </p>
        <h1 className="mb-6 text-4xl font-light tracking-tight">
          SOKIWRLD
        </h1>
        <p className="mb-12 text-lg leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
          {user && profile 
            ? profile.is_approved 
              ? 'Welcome back to the community'
              : 'Your application is under review'
            : 'Exclusive community platform'
          }
        </p>

        {/* Show appropriate action buttons based on user state */}
        <div className="space-y-4">
          {user && profile ? (
            profile.is_approved ? (
              <button
                onClick={() => router.push('/forums')}
                className="neon-button px-12 py-4 text-lg font-medium"
                style={{ minWidth: '200px' }}
              >
                Enter Forums
              </button>
            ) : (
              <div className="space-y-4">
                <div className="neon-border-subtle p-6">
                  <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                    Your application is pending approval. You'll be redirected automatically when approved.
                  </p>
                  <button
                    onClick={() => router.push('/waiting')}
                    className="neon-button px-8 py-3 text-sm font-medium"
                  >
                    Check Status
                  </button>
                </div>
                <button
                  onClick={handleAuthClick}
                  className="minimal-button px-8 py-3 text-sm font-medium"
                >
                  Switch Account
                </button>
              </div>
            )
          ) : (
            <div className="space-y-4">
              <button
                onClick={handleApplyClick}
                className="neon-button px-12 py-4 text-lg font-medium"
                style={{ minWidth: '200px' }}
              >
                Apply for Access
              </button>
              <button
                onClick={handleAuthClick}
                className="minimal-button px-8 py-3 text-sm font-medium"
              >
                Sign In
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
