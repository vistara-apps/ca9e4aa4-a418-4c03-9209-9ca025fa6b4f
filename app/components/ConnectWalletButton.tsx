'use client';

import { Wallet } from 'lucide-react';

export function ConnectWalletButton() {
  return (
    <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200">
      <Wallet className="w-4 h-4" />
      <span className="hidden sm:inline">Connect</span>
    </button>
  );
}
