import React, { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    document.title = '410 Gone — Site Deleted';
  }, []);

  const host = typeof window !== 'undefined' ? window.location.host : 'localhost';
  const path = typeof window !== 'undefined' ? window.location.pathname || '/' : '/';

  return (
    <div className="min-h-screen bg-white text-[#171717] flex items-center justify-center p-6 font-sans antialiased selection:bg-neutral-200">
      <div className="w-full max-w-[480px]">
        <div className="border border-neutral-200 rounded-lg bg-white shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden">
          <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between">
            <span className="font-mono text-xs font-medium tracking-tight text-neutral-500">
              HTTP 410 GONE
            </span>
            <span className="font-mono text-[11px] text-red-600 bg-red-50 border border-red-200/80 px-2 py-0.5 rounded">
              SITE_DELETED
            </span>
          </div>

          <div className="px-6 py-6 space-y-3">
            <h1 className="text-lg font-semibold tracking-tight text-neutral-900">
              This site has been permanently deleted
            </h1>
            <p className="text-[13px] leading-relaxed text-neutral-600">
              The deployment you are trying to access no longer exists. This project and its hosted files have been removed by the owner.
            </p>
          </div>

          <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-100 font-mono text-[11px] text-neutral-500 space-y-1.5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-neutral-400">Code</span>
              <span className="text-neutral-700">DEPLOYMENT_DELETED</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-neutral-400">Host</span>
              <span className="text-neutral-700 truncate">{host}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-neutral-400">Path</span>
              <span className="text-neutral-700 truncate">{path}</span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center font-mono text-[11px] text-neutral-400">
          If you are the site owner, check your project dashboard for deletion logs.
        </p>
      </div>
    </div>
  );
}

