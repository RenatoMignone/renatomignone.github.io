import React from 'react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-in fade-in duration-300">
      <p className="text-8xl font-bold text-textPrimary mb-4" aria-hidden="true">404</p>
      <h1 className="text-3xl font-semibold text-textPrimary mb-6">Page Not Found</h1>
      <p className="text-textSecondary mb-10 max-w-md">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <a
        href="/"
        className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1a5fd4] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
          <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/>
        </svg>
        Back to Home
      </a>
    </div>
  );
}
