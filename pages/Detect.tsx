import React, { useState, useRef } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ScanSearch, AlertTriangle, CheckCircle, Search, FileX } from 'lucide-react';
import { checkOriginality, generateFingerprint } from '../services/mockWeb3';
import { AudioAsset } from '../types';

export const Detect: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<{ match: boolean; asset?: AudioAsset } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleScan = async () => {
    if (!file) return;
    setIsScanning(true);
    setResult(null);
    try {
      const fingerprint = await generateFingerprint(file);
      const detectionResult = await checkOriginality(fingerprint);
      setResult(detectionResult);
    } catch (error) {
      console.error(error);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Detect Copy / Infringement</h1>
        <p className="text-slate-400">Upload a suspicious audio file to cross-reference against the ChronosGuard database.</p>
      </div>

      <Card className="p-8">
        <div className="flex gap-4">
          <div className="flex-1">
            <div 
              className="border-2 border-dashed border-slate-700 rounded-lg h-48 flex flex-col items-center justify-center cursor-pointer hover:border-cyan-500 transition-colors bg-slate-900/50"
              onClick={() => fileInputRef.current?.click()}
            >
              {file ? (
                <div className="text-center">
                    <FileAudio className="w-12 h-12 text-cyan-500 mx-auto mb-2" />
                    <p className="font-medium text-white">{file.name}</p>
                </div>
              ) : (
                <div className="text-center">
                    <Search className="w-12 h-12 text-slate-500 mx-auto mb-2" />
                    <p className="text-slate-400">Click to upload Audio</p>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="audio/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </div>
          </div>
        </div>
        
        <div className="mt-6 flex justify-end">
           <Button 
             disabled={!file} 
             isLoading={isScanning} 
             onClick={handleScan}
             className="w-full md:w-auto"
           >
             <ScanSearch className="w-4 h-4" />
             Scan Database
           </Button>
        </div>
      </Card>

      {result && (
        <div className={`animate-fade-in p-6 rounded-xl border ${result.match ? 'bg-red-900/20 border-red-500/50' : 'bg-emerald-900/20 border-emerald-500/50'}`}>
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-full ${result.match ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                {result.match ? <AlertTriangle className="w-8 h-8" /> : <CheckCircle className="w-8 h-8" />}
            </div>
            <div className="flex-1">
                <h3 className={`text-xl font-bold mb-2 ${result.match ? 'text-red-400' : 'text-emerald-400'}`}>
                    {result.match ? 'Match Detected!' : 'No Match Found'}
                </h3>
                
                {result.match && result.asset ? (
                    <div className="space-y-4">
                        <p className="text-slate-300">
                            This audio matches a registered asset in the ChronosGuard Registry.
                        </p>
                        <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="text-slate-500 block">Original Title</span>
                                    <span className="text-white font-medium">{result.asset.title}</span>
                                </div>
                                <div>
                                    <span className="text-slate-500 block">Creator</span>
                                    <span className="text-white font-mono text-xs">{result.asset.creator}</span>
                                </div>
                                <div>
                                    <span className="text-slate-500 block">Timestamp</span>
                                    <span className="text-white">{new Date(result.asset.timestamp).toLocaleDateString()}</span>
                                </div>
                                <div>
                                    <span className="text-slate-500 block">Token ID</span>
                                    <span className="text-cyan-400">#{result.asset.tokenId}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <p className="text-slate-300">
                        No fingerprint match found. This audio file does not appear to be registered in our database yet.
                    </p>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function FileAudio(props: any) {
    return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 22h.5c.5 0 1-.5 1-1v-4.5l-2-2h-3v-4"/><path d="M10 2v2.3a2 2 0 0 0 1.5 1.9l2.3 .8"/><path d="M9 20h-4a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h6l5 5v5"/><path d="M12 14a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/></svg>
}