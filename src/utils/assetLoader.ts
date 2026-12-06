import { publicImageFolders, type ScannedAsset } from 'virtual:public-assets';

export type EmaginRole = 'Cover' | 'Shared' | 'Client' | 'Engineer' | 'Admin';

export interface GalleryItem {
  url: string;
  name: string;
  label: string;
  role?: EmaginRole;
  isCover: boolean;
}

function formatImageLabel(filename: string): string {
  const withoutExt = filename.replace(/\.[^/.]+$/, '');
  return withoutExt
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function detectEmaginRole(asset: ScannedAsset): EmaginRole {
  const lowerSub = (asset.subfolder ?? '').toLowerCase();
  const lowerName = asset.name.toLowerCase();

  if (lowerName.includes('cover')) return 'Cover';
  if (lowerSub.includes('admin') || lowerName.includes('management') || lowerName.includes('client details') || lowerName.includes('ereas')) {
    return 'Admin';
  }
  if (lowerSub.includes('engineer') || lowerName.includes('engineer')) {
    return 'Engineer';
  }
  if (lowerSub.includes('shared') || lowerName.includes('splash') || lowerName.includes('creatw') || lowerName.includes('create account')) {
    return 'Shared';
  }
  if (
    lowerSub.includes('client') ||
    lowerName.includes('offer') ||
    lowerName.includes('order') ||
    lowerName.includes('location')
  ) {
    return 'Client';
  }
  return 'Shared';
}

export function getProfileImageUrl(): string {
  const profileAssets = publicImageFolders['profile'] ?? [];
  return profileAssets[0]?.url ?? '/images/profile/profile_image.png';
}

export function getProjectCoverUrl(folderName?: string): string | null {
  if (!folderName) return null;
  const assets = publicImageFolders[folderName] ?? [];
  if (assets.length === 0) return null;
  const cover = assets.find((a) => a.name.toLowerCase().includes('cover'));
  return (cover ?? assets[0]).url;
}

export function getProjectGallery(folderName?: string): GalleryItem[] {
  if (!folderName) return [];
  const assets = publicImageFolders[folderName] ?? [];
  const isEmagin = folderName === 'emagin-app';

  return assets.map((asset) => {
    const isCover = asset.name.toLowerCase().includes('cover');
    const cleanLabel = formatImageLabel(asset.name)
      .replace('Creatw Account', 'Create Account')
      .replace('Ereas', 'Areas Management')
      .replace('Srtting', 'Settings')
      .replace('Menue', 'Menu')
      .replace('Reciept Vouchers', 'Receipt Vouchers')
      .replace('Featuter', 'Features')
      .replace('Off Line Invoice Empty List', 'Offline Invoices Queue');

    return {
      url: asset.url,
      name: asset.name,
      label: isCover ? 'Project Overview Cover' : cleanLabel,
      role: isEmagin ? detectEmaginRole(asset) : undefined,
      isCover,
    };
  });
}
