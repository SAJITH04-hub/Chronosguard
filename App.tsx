import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Home } from './pages/Home';
import { Stamp } from './pages/Stamp';
import { Detect } from './pages/Detect';
import { Assets } from './pages/Assets';
import { Licenses } from './pages/Licenses';
import { UserWallet, RouteName } from './types';

// Registry Page (Simplified for this file)
const Registry: React.FC = () => (
    <div className="text-center py-20">
        <h2 className="text-2xl text-white">Public Registry</h2>
        <p className="text-slate-400">Searchable global database of all stamped assets (Coming Soon)</p>
    </div>
);

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<RouteName>(RouteName.HOME);
  const [wallet, setWallet] = useState<UserWallet>({
    address: null,
    balance: '0',
    isConnected: false
  });

  const connectWallet = () => {
    // Simulation
    setTimeout(() => {
      setWallet({
        address: '0x71C...9A2',
        balance: '4.25',
        isConnected: true
      });
    }, 500);
  };

  const renderContent = () => {
    switch (currentRoute) {
      case RouteName.HOME: return <Home wallet={wallet} onNavigate={setCurrentRoute} />;
      case RouteName.STAMP: return <Stamp wallet={wallet} onNavigate={setCurrentRoute} />;
      case RouteName.DETECT: return <Detect />;
      case RouteName.ASSETS: return <Assets wallet={wallet} />;
      case RouteName.LICENSES: return <Licenses wallet={wallet} />;
      case RouteName.REGISTRY: return <Registry />;
      default: return <Home wallet={wallet} onNavigate={setCurrentRoute} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900 text-slate-200 font-sans selection:bg-cyan-500/30">
      <Navbar wallet={wallet} onConnect={connectWallet} />
      
      <div className="flex pt-16">
        <Sidebar currentRoute={currentRoute} onNavigate={setCurrentRoute} />
        
        <main className="flex-1 md:ml-64 min-h-[calc(100vh-4rem)] p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto animate-fade-in">
            {renderContent()}
          </div>
        </main>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;