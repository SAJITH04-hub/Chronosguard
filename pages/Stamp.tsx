import React, { useState, useRef } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Upload, Music, Sparkles, Check, FileAudio } from 'lucide-react';
import { generateFingerprint, uploadToIPFS, mintAsset } from '../services/mockWeb3';
import { generateSmartMetadata } from '../services/gemini';
import { UserWallet, RouteName } from '../types';

interface StampProps {
  wallet: UserWallet;
  onNavigate: (route: RouteName) => void;
}

export const Stamp: React.FC<StampProps> = ({ wallet, onNavigate }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMinting, setIsMinting] = useState(false);
  const [metadata, setMetadata] = useState({ title: '', description: '', tags: [] as string[] });
  const [step, setStep] = useState(1); // 1: Upload, 2: Review/AI, 3: Success

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAIAnalysis = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    try {
      // Simulate fingerprint calculation delay + Real Gemini Call
      const smartData = await generateSmartMetadata(file.name, file.size);
      setMetadata({
        title: smartData.title,
        description: smartData.description,
        tags: smartData.tags || []
      });
      setStep(2);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleMint = async () => {
    if (!file || !wallet.address) return;
    setIsMinting(true);
    try {
      const fingerprint = await generateFingerprint(file);
      const ipfsHash = await uploadToIPFS(file);
      await mintAsset(wallet.address, {
        title: metadata.title,
        description: metadata.description,
        file,
        fingerprint,
        ipfsHash
      });
      setStep(3);
    } catch (error) {
      alert("Minting failed");
    } finally {
      setIsMinting(false);
    }
  };

  if (!wallet.isConnected) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center text-center p-8">
        <div className="bg-slate-800 p-6 rounded-full mb-6 animate-bounce">
            <Upload className="w-12 h-12 text-slate-500" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Connect Wallet to Stamp</h2>
        <p className="text-slate-400 max-w-md">You need to connect your Web3 wallet to sign transactions and mint your IP protection NFTs.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Stamp Your Creation</h1>
        <p className="text-slate-400">Generate an immutable record on the blockchain with AI-assisted metadata.</p>
      </div>

      {/* Progress Stepper */}
      <div className="flex items-center gap-4 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
              step >= s ? 'bg-cyan-600 text-white' : 'bg-slate-800 text-slate-500'
            }`}>
              {step > s ? <Check className="w-4 h-4" /> : s}
            </div>
            {s < 3 && <div className={`w-12 h-1 ${step > s ? 'bg-cyan-600' : 'bg-slate-800'}`} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <Card className="p-12 border-dashed border-2 border-slate-700 hover:border-cyan-500/50 transition-colors">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center">
              <Upload className="w-10 h-10 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-white">Upload Audio File</h3>
            <p className="text-slate-400 max-w-sm">
              Supports MP3, WAV, FLAC, AIFF. Max file size 50MB for this demo.
            </p>
            <input 
              type="file" 
              accept="audio/*" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileChange}
            />
            {file ? (
              <div className="w-full max-w-md bg-slate-800 p-4 rounded-lg flex items-center gap-4 mt-4">
                <Music className="text-cyan-400" />
                <div className="text-left flex-1 truncate">
                  <p className="text-white font-medium truncate">{file.name}</p>
                  <p className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <Button variant="ghost" onClick={() => setFile(null)}>Remove</Button>
              </div>
            ) : (
              <Button onClick={() => fileInputRef.current?.click()} variant="secondary">
                Select File
              </Button>
            )}

            {file && (
              <Button 
                onClick={handleAIAnalysis} 
                className="w-full max-w-md mt-6"
                isLoading={isAnalyzing}
              >
                <Sparkles className="w-4 h-4" />
                Analyze & Generate Metadata
              </Button>
            )}
          </div>
        </Card>
      )}

      {step === 2 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card title="Asset Preview">
            <div className="bg-slate-950 p-6 rounded-lg flex flex-col items-center justify-center h-64 border border-slate-800 mb-4">
                <FileAudio className="w-16 h-16 text-cyan-500 mb-4" />
                <div className="w-full bg-slate-800 h-1 rounded overflow-hidden">
                    <div className="bg-cyan-500 h-full w-2/3 animate-pulse"></div>
                </div>
                <p className="text-xs text-slate-500 mt-2 font-mono">HASH: Calculating...</p>
            </div>
            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="text-slate-400">File Type</span>
                    <span className="text-slate-200 uppercase">{file?.name.split('.').pop()}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Size</span>
                    <span className="text-slate-200">{(file!.size / 1024 / 1024).toFixed(2)} MB</span>
                </div>
            </div>
          </Card>

          <Card title="Blockchain Metadata">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Title</label>
                <input 
                  type="text" 
                  value={metadata.title}
                  onChange={(e) => setMetadata({...metadata, title: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Description</label>
                <textarea 
                  value={metadata.description}
                  onChange={(e) => setMetadata({...metadata, description: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white focus:border-cyan-500 outline-none h-24 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Tags</label>
                <div className="flex flex-wrap gap-2">
                  {metadata.tags.map((tag, i) => (
                    <span key={i} className="bg-slate-800 text-cyan-400 px-3 py-1 rounded-full text-sm border border-slate-700">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800">
                <Button onClick={handleMint} className="w-full" isLoading={isMinting}>
                   Mint NFT Stamp
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {step === 3 && (
        <Card className="text-center py-16">
          <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-emerald-500" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Success!</h2>
          <p className="text-slate-400 mb-8">Your audio asset has been permanently stamped on the ChronosGuard registry.</p>
          <div className="flex justify-center gap-4">
            <Button onClick={() => onNavigate(RouteName.ASSETS)}>View in My Assets</Button>
            <Button variant="secondary" onClick={() => { setStep(1); setFile(null); }}>Stamp Another</Button>
          </div>
        </Card>
      )}
    </div>
  );
};