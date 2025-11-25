import React, { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { getAssetsByOwner, transferOwnership } from '../services/mockWeb3';
import { AudioAsset, UserWallet, AssetStatus } from '../types';
import { Play, Pause, MoreVertical, Send, ShieldCheck, Download } from 'lucide-react';
import { Button } from '../components/Button';

interface AssetsProps {
  wallet: UserWallet;
}

export const Assets: React.FC<AssetsProps> = ({ wallet }) => {
  const [assets, setAssets] = useState<AudioAsset[]>([]);
  const [playing, setPlaying] = useState<string | null>(null);
  const [transferModal, setTransferModal] = useState<{ open: boolean, id: string | null }>({ open: false, id: null });
  const [recipient, setRecipient] = useState('');

  useEffect(() => {
    if (wallet.address) {
      getAssetsByOwner(wallet.address).then(setAssets);
    }
  }, [wallet.address]);

  const handleTransfer = async () => {
    if (!transferModal.id || !recipient) return;
    try {
        await transferOwnership(transferModal.id, recipient);
        setAssets(assets.filter(a => a.id !== transferModal.id)); // Remove from local view
        setTransferModal({ open: false, id: null });
        setRecipient('');
    } catch (e) {
        console.error(e);
    }
  };

  if (!wallet.isConnected) {
    return <div className="text-center text-slate-400 mt-20">Please connect wallet to view assets.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">My Protected Assets</h1>
        <div className="text-sm text-slate-400 font-mono">
            Balance: <span className="text-white">{assets.length} NFTs</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assets.map((asset) => (
          <Card key={asset.id} className="group hover:border-cyan-500/50 transition-all duration-300">
            <div className="relative aspect-square rounded-lg overflow-hidden mb-4 bg-slate-800">
              <img src={asset.coverImage} alt={asset.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent" />
              
              <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur rounded px-2 py-1 text-xs font-mono border border-slate-700 text-cyan-400">
                ERC-721
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-bold text-white text-lg truncate">{asset.title}</h3>
                <p className="text-xs text-slate-400 truncate">{asset.description}</p>
              </div>

              <button 
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => setPlaying(playing === asset.id ? null : asset.id)}
              >
                <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/50 hover:scale-110 transition-transform">
                  {playing === asset.id ? <Pause className="fill-white text-white" /> : <Play className="fill-white text-white ml-1" />}
                </div>
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-xs text-slate-500 font-mono border-b border-slate-800 pb-2">
                <span>ID: #{asset.tokenId}</span>
                <span>{new Date(asset.timestamp).toLocaleDateString()}</span>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="secondary" className="flex-1 text-xs h-9" onClick={() => setTransferModal({ open: true, id: asset.id })}>
                    <Send className="w-3 h-3" /> Transfer
                </Button>
                <Button 
                  variant="secondary" 
                  className="flex-1 text-xs h-9" 
                  onClick={() => window.open(asset.ipfsUrl, '_blank')}
                >
                    <Download className="w-3 h-3" /> IPFS
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {transferModal.open && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
            <Card title="Transfer Ownership" className="w-full max-w-md">
                <p className="text-sm text-slate-400 mb-4">
                    You are about to transfer the ERC-721 token. This action is irreversible.
                </p>
                <input 
                    type="text" 
                    placeholder="Recipient Address (0x...)" 
                    className="w-full bg-slate-950 border border-slate-700 p-3 rounded-lg text-white mb-4"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                />
                <div className="flex gap-3">
                    <Button variant="ghost" onClick={() => setTransferModal({ open: false, id: null })}>Cancel</Button>
                    <Button variant="danger" onClick={handleTransfer} disabled={!recipient}>Transfer Asset</Button>
                </div>
            </Card>
        </div>
      )}
    </div>
  );
};
