export enum AssetStatus {
  ORIGINAL = 'ORIGINAL',
  LICENSED = 'LICENSED',
  TRANSFERRED = 'TRANSFERRED'
}

export enum LicenseType {
  COMMERCIAL = 'COMMERCIAL',
  PERSONAL = 'PERSONAL',
  SYNC = 'SYNC'
}

export interface License {
  id: string;
  assetId: string;
  grantee: string;
  expiryDate: number; // timestamp
  type: LicenseType;
  price: string;
  active: boolean;
}

export interface AudioAsset {
  id: string;
  tokenId: string; // Simulated ERC-721 Token ID
  owner: string;
  creator: string;
  title: string;
  description: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  timestamp: number;
  fingerprintHash: string; // SHA-256 simulation
  contentHash: string; // IPFS hash simulation
  ipfsUrl: string;
  coverImage?: string;
  status: AssetStatus;
  licenses?: License[];
}

export interface UserWallet {
  address: string | null;
  balance: string;
  isConnected: boolean;
}

export interface BreadcrumbItem {
  label: string;
  path: string;
}

export enum RouteName {
  HOME = 'HOME',
  STAMP = 'STAMP',
  DETECT = 'DETECT',
  ASSETS = 'ASSETS',
  LICENSES = 'LICENSES',
  REGISTRY = 'REGISTRY'
}