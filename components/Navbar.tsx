import React from 'react';
import { ShieldCheck, Wallet } from 'lucide-react';
import { Button } from './Button';
import { UserWallet } from '../types';

interface NavbarProps {
  wallet: UserWallet;
  onConnect: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ wallet, onConnect }) => {
  return (
    <nav aria-label="Primary Navigation" className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-gray-900 select-none">
            ChronosGuard
          </span>
        </div>

        <div className="flex items-center gap-6">
          {wallet.isConnected ? (
            <div
              className="flex items-center gap-4 bg-gray-100 border border-gray-300 rounded-full py-2 px-5 shadow-sm"
              role="region"
              aria-label="Wallet information"
            >
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-mono text-gray-700" title={wallet.address}>
                {wallet.address?.substring(0, 6)}...{wallet.address?.substring(wallet.address.length - 4)}
              </span>
              <div className="h-5 w-px bg-gray-300 mx-2" />
              <span className="text-sm font-semibold text-blue-600">{wallet.balance} ETH</span>
            </div>
          ) : (
            <Button
              onClick={onConnect}
              variant="primary"
              className="rounded-full font-semibold tracking-wide shadow-lg hover:shadow-xl transition-shadow duration-300"
              aria-label="Connect Wallet"
            >
              <Wallet className="inline w-5 h-5 mr-2" aria-hidden="true" />
              Connect Wallet
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
};