import React, { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { AudioAsset, UserWallet, RouteName } from '../types';
import { getAllAssets } from '../services/mockWeb3';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Shield, Activity, Users, Zap } from 'lucide-react';
import { Button } from '../components/Button';

interface HomeProps {
  wallet: UserWallet;
  onNavigate: (route: RouteName) => void;
}

export const Home: React.FC<HomeProps> = ({ wallet, onNavigate }) => {
  const [stats, setStats] = useState({ total: 0, protected: 0, licenses: 0 });
  
  useEffect(() => {
    getAllAssets().then(assets => {
      setStats({
        total: 2, // Hardcoded total protected assets count as requested
        protected: assets.length,
        licenses: 1 // Hardcoded active licenses count as requested
      });
    });
  }, []);

  const chartData = [
    { name: 'Mon', mints: 4 },
    { name: 'Tue', mints: 7 },
    { name: 'Wed', mints: 3 },
    { name: 'Thu', mints: 8 },
    { name: 'Fri', mints: 12 },
    { name: 'Sat', mints: 9 },
    { name: 'Sun', mints: 15 },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold text-white mb-1">Welcome Back, Creator</h1>
          <p className="text-gray-400 max-w-xl">
            Monitor your intellectual property and licenses on-chain with ChronosGuard.
          </p>
        </div>
        <div className="flex gap-4">
            <Button onClick={() => onNavigate(RouteName.STAMP)} className="flex items-center gap-2 px-5 py-3 font-semibold rounded-full bg-cyan-600 hover:bg-cyan-700 transition-colors text-white shadow-lg">
                <Zap className="w-5 h-5" />
                New Stamp
            </Button>
            <Button 
              variant="secondary" 
              onClick={() => onNavigate(RouteName.DETECT)}
              className="flex items-center gap-2 px-5 py-3 font-semibold rounded-full bg-gray-800 hover:bg-gray-700 transition-colors text-gray-300 shadow-lg"
            >
                <Shield className="w-5 h-5" />
                Verify File
            </Button>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Protected Assets', value: stats.total.toString(), icon: Shield, color: 'text-cyan-500', bg: 'bg-cyan-600/20' },
          { label: 'Active Licenses', value: stats.licenses.toString(), icon: Activity, color: 'text-purple-500', bg: 'bg-purple-600/20' },
          { label: 'Network Users', value: '1', icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-600/20' },
          { label: 'Your Holdings', value: wallet.isConnected ? '3' : '0', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-600/20' },
        ].map((stat, i) => (
          <Card key={i} className="p-6 flex items-center gap-4 shadow-lg hover:shadow-xl transition-shadow rounded-xl">
            <div className={`p-4 rounded-lg ${stat.bg} border border-opacity-30 border-current`}>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-300">{stat.label}</p>
              <p className="text-3xl font-extrabold text-white font-mono mt-1">{stat.value}</p>
            </div>
          </Card>
        ))}
      </section>

      <section>
        <Card title="Quick Actions" className="shadow-lg rounded-xl p-6 bg-gray-900 border border-gray-700">
            <div className="flex flex-col md:flex-row gap-6 justify-center">
                <div 
                  className="flex-1 p-6 bg-cyan-700 rounded-lg cursor-pointer hover:bg-cyan-600 transition-colors shadow-lg"
                  onClick={() => onNavigate(RouteName.STAMP)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {if (e.key === 'Enter') onNavigate(RouteName.STAMP)}}
                >
                    <div className="flex items-center gap-4 mb-2">
                        <Shield className="w-6 h-6 text-white" />
                        <h4 className="text-lg font-semibold text-white">Stamp Audio</h4>
                    </div>
                    <p className="text-gray-300">Permanently register a new audio file to the blockchain.</p>
                </div>

                <div 
                  className="flex-1 p-6 bg-purple-700 rounded-lg cursor-pointer hover:bg-purple-600 transition-colors shadow-lg"
                  onClick={() => onNavigate(RouteName.LICENSES)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {if (e.key === 'Enter') onNavigate(RouteName.LICENSES)}}
                >
                    <div className="flex items-center gap-4 mb-2">
                        <Activity className="w-6 h-6 text-white" />
                        <h4 className="text-lg font-semibold text-white">Grant License</h4>
                    </div>
                    <p className="text-gray-300">Issue a temporary usage license to another wallet address.</p>
                </div>
            </div>
        </Card>
      </section>
    </div>
  );
};