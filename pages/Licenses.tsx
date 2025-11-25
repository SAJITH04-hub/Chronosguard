import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { UserWallet, AudioAsset, LicenseType } from '../types';
import { getAssetsByOwner, grantLicense } from '../services/mockWeb3';
import { analyzeLicenseLegal } from '../services/gemini';
import { FileSignature, Clock, DollarSign, BrainCircuit } from 'lucide-react';

interface LicensesProps {
  wallet: UserWallet;
}

export const Licenses: React.FC<LicensesProps> = ({ wallet }) => {
  const [assets, setAssets] = useState<AudioAsset[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<string>('');
  const [formData, setFormData] = useState({
    grantee: '',
    duration: 30,
    type: LicenseType.COMMERCIAL
  });
  const [aiSummary, setAiSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (wallet.address) {
      getAssetsByOwner(wallet.address).then(setAssets);
    }
  }, [wallet.address]);

  const generateLegalSummary = async () => {
    setIsLoading(true);
    const summary = await analyzeLicenseLegal(formData.type, formData.duration);
    setAiSummary(summary);
    setIsLoading(false);
  };

  const handleSubmit = async () => {
      if(!selectedAsset || !formData.grantee) return;
      await grantLicense(selectedAsset, formData.grantee, formData.duration, formData.type);
      alert("License Granted on-chain!");
      // Reset
      setFormData({...formData, grantee: ''});
  };

  if (!wallet.isConnected) return <div className="text-center text-slate-400 mt-20">Connect wallet to manage licenses.</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-purple-500/10 rounded-lg">
            <FileSignature className="w-8 h-8 text-purple-400" />
        </div>
        <div>
            <h1 className="text-3xl font-bold text-white">Grant Temporary License</h1>
            <p className="text-slate-400">Issue time-limited usage rights via smart contracts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
            <Card title="License Configuration">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Select Asset</label>
                        <select 
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-purple-500"
                            onChange={(e) => setSelectedAsset(e.target.value)}
                            value={selectedAsset}
                        >
                            <option value="">Select an asset...</option>
                            {assets.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm text-slate-400 mb-1">Grantee Address</label>
                        <input 
                            type="text" 
                            placeholder="0x..." 
                            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-purple-500"
                            value={formData.grantee}
                            onChange={(e) => setFormData({...formData, grantee: e.target.value})}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm text-slate-400 mb-1">Duration (Days)</label>
                            <div className="relative">
                                <Clock className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
                                <input 
                                    type="number" 
                                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 pl-10 text-white outline-none focus:border-purple-500"
                                    value={formData.duration}
                                    onChange={(e) => setFormData({...formData, duration: parseInt(e.target.value)})}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm text-slate-400 mb-1">Type</label>
                            <select 
                                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-purple-500"
                                value={formData.type}
                                onChange={(e) => setFormData({...formData, type: e.target.value as LicenseType})}
                            >
                                {Object.values(LicenseType).map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
            </Card>

            <div className="flex gap-4">
                <Button 
                    variant="secondary" 
                    className="flex-1"
                    onClick={generateLegalSummary}
                    isLoading={isLoading}
                >
                    <BrainCircuit className="w-4 h-4" /> AI Legal Review
                </Button>
                <Button 
                    className="flex-1 bg-purple-600 hover:bg-purple-500 border-purple-500"
                    onClick={handleSubmit}
                    disabled={!selectedAsset || !formData.grantee}
                >
                    Mint License
                </Button>
            </div>
        </div>

        <div className="space-y-6">
            <Card title="AI Summary" className="h-full border-purple-500/20">
                {aiSummary ? (
                    <div className="text-sm text-slate-300 leading-relaxed italic">
                        "{aiSummary}"
                    </div>
                ) : (
                    <div className="text-sm text-slate-500 text-center py-8">
                        Click "AI Legal Review" to generate a human-readable summary of these contract terms.
                    </div>
                )}
            </Card>
        </div>
      </div>
    </div>
  );
};