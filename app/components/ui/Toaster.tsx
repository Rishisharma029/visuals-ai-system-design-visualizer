'use client';

import React from 'react';
import { Toaster } from 'sonner';

export default function ToasterProvider() {
  return (
    <Toaster
      position="bottom-right"
      theme="dark"
      richColors
      expand={false}
      toastOptions={{
        style: {
          background: '#0d1117',
          border: '1px solid rgba(255,255,255,0.06)',
          color: '#f1f5f9',
        },
      }}
    />
  );
}
