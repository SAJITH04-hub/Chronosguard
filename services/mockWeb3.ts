import { AudioAsset, AssetStatus, License, LicenseType } from '../types';

// Simulation constants
const STORAGE_KEY = 'chronos_guard_state_v1';
const DELAY_MS = 1200;

interface AppState {
  assets: AudioAsset[];
  licenses: License[];
}

// Initial Mock Data
const INITIAL_STATE: AppState = {
  assets: [
    {
      id: '1',
      tokenId: '1001',
      owner: '0x123...abc',
      creator: '0x123...abc',
      title: 'Midnight Synthwave',
      description: 'A retro-futuristic synth track with heavy bass.',
      fileName: 'midnight_synth.mp3',
      fileSize: 4500000,
      mimeType: 'audio/mpeg',
      timestamp: Date.now() - 86400000 * 5,
      fingerprintHash: 'a1b2c3d4e5f67890',
      contentHash: 'QmHash123456',
      ipfsUrl: 'ipfs://QmHash123456',
      coverImage: 'https://picsum.photos/400/400?random=1',
      status: AssetStatus.ORIGINAL
    },
    {
      id: '2',
      tokenId: '1002',
      owner: '0x789...xyz', // Different owner
      creator: '0x789...xyz',
      title: 'Deep Ocean Ambient',
      description: 'Relaxing sounds for meditation.',
      fileName: 'ocean.wav',
      fileSize: 12000000,
      mimeType: 'audio/wav',
      timestamp: Date.now() - 86400000 * 10,
      fingerprintHash: 'f6e5d4c3b2a10987',
      contentHash: 'QmHashOcean789',
      ipfsUrl: 'ipfs://QmHashOcean789',
      coverImage: 'https://picsum.photos/400/400?random=2',
      status: AssetStatus.ORIGINAL
    }
  ],
  licenses: []
};

// Helper to get state
const getState = (): AppState => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : INITIAL_STATE;
};

// Helper to save state
const saveState = (state: AppState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

// Simulate SHA-256 Hashing
export const generateFingerprint = async (file: File): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // In a real app, we'd read the file buffer and hash it.
      // Here we simulate uniqueness based on name + size + type
      const str = `${file.name}-${file.size}-${file.type}`;
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash;
      }
      resolve(Math.abs(hash).toString(16).padStart(64, '0'));
    }, 800);
  });
};

// Simulate IPFS Upload
export const uploadToIPFS = async (file: File): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Qm${Math.random().toString(36).substring(7)}${Date.now().toString(36)}`);
    }, 1500);
  });
};

// Simulate Smart Contract Minting (ERC-721)
export const mintAsset = async (
  walletAddress: string,
  metadata: { title: string; description: string; file: File; fingerprint: string; ipfsHash: string }
): Promise<AudioAsset> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const state = getState();
      const newAsset: AudioAsset = {
        id: Math.random().toString(36).substring(2, 9),
        tokenId: (1000 + state.assets.length + 1).toString(),
        owner: walletAddress,
        creator: walletAddress,
        title: metadata.title,
        description: metadata.description,
        fileName: metadata.file.name,
        fileSize: metadata.file.size,
        mimeType: metadata.file.type,
        timestamp: Date.now(),
        fingerprintHash: metadata.fingerprint,
        contentHash: metadata.ipfsHash,
        ipfsUrl: `ipfs://${metadata.ipfsHash}`,
        coverImage: `https://picsum.photos/400/400?random=${Date.now()}`,
        status: AssetStatus.ORIGINAL
      };
      
      state.assets.push(newAsset);
      saveState(state);
      resolve(newAsset);
    }, DELAY_MS);
  });
};

// Simulate Detection (Elasticsearch lookup)
export const checkOriginality = async (fingerprint: string): Promise<{ match: boolean; asset?: AudioAsset }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const state = getState();
      // Simple exact match on our simulated fingerprint
      const found = state.assets.find(a => a.fingerprintHash === fingerprint);
      resolve({ match: !!found, asset: found });
    }, DELAY_MS);
  });
};

// Get My Assets
export const getAssetsByOwner = async (address: string): Promise<AudioAsset[]> => {
  const state = getState();
  return state.assets.filter(a => a.owner.toLowerCase() === address.toLowerCase());
};

// Get All Assets (Public Registry)
export const getAllAssets = async (): Promise<AudioAsset[]> => {
  return getState().assets;
};

// Transfer Ownership (ERC-721 safeTransferFrom)
export const transferOwnership = async (assetId: string, newOwner: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const state = getState();
      const index = state.assets.findIndex(a => a.id === assetId);
      if (index === -1) return reject("Asset not found");
      
      state.assets[index].owner = newOwner;
      state.assets[index].status = AssetStatus.TRANSFERRED;
      saveState(state);
      resolve();
    }, DELAY_MS);
  });
};

// Grant License (ERC-1155 simulation)
export const grantLicense = async (
  assetId: string, 
  grantee: string, 
  durationDays: number, 
  type: LicenseType
): Promise<License> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const state = getState();
      const newLicense: License = {
        id: Math.random().toString(36).substring(2, 9),
        assetId,
        grantee,
        expiryDate: Date.now() + (durationDays * 86400000),
        type,
        price: '0.05 ETH',
        active: true
      };
      state.licenses.push(newLicense);
      saveState(state);
      resolve(newLicense);
    }, DELAY_MS);
  });
};