import { publicImageFolders, publicResourceFiles, type ScannedAsset } from 'virtual:public-assets';

export type EmaginRole = 'Cover' | 'Shared' | 'Client' | 'Engineer' | 'Admin';
export type FlosyModule =
  | 'Cover'
  | 'Dashboard'
  | 'Expenses'
  | 'Gam\'eya'
  | 'Debts'
  | 'Installments'
  | 'Analytics'
  | 'Settings';

export interface GalleryItem {
  url: string;
  name: string;
  label: string;
  role?: EmaginRole;
  module?: FlosyModule;
  isCover: boolean;
}

function formatImageLabel(filename: string): string {
  const withoutExt = filename.replace(/\.[^/.]+$/, '');
  return withoutExt
    .replace(/^\d+[_-]+/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function detectEmaginRole(asset: ScannedAsset): EmaginRole {
  const lowerSub = (asset.subfolder ?? '').toLowerCase();
  const lowerName = asset.name.toLowerCase();

  if (lowerName.includes('cover')) return 'Cover';
  if (
    lowerSub.includes('admin') ||
    lowerName.includes('management') ||
    lowerName.includes('client details') ||
    lowerName.includes('ereas')
  ) {
    return 'Admin';
  }
  if (lowerSub.includes('engineer') || lowerName.includes('engineer')) {
    return 'Engineer';
  }
  if (
    lowerSub.includes('shared') ||
    lowerName.includes('splash') ||
    lowerName.includes('creatw') ||
    lowerName.includes('create account')
  ) {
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

function detectFlosyModule(asset: ScannedAsset): FlosyModule {
  const lowerName = asset.name.toLowerCase();
  if (lowerName.includes('cover')) return 'Cover';
  if (lowerName.includes('dashboard') || lowerName.includes('quick_add')) return 'Dashboard';
  if (lowerName.includes('expense')) return 'Expenses';
  if (lowerName.includes('gameya')) return "Gam'eya";
  if (lowerName.includes('debt')) return 'Debts';
  if (lowerName.includes('installment')) return 'Installments';
  if (lowerName.includes('analytics')) return 'Analytics';
  if (lowerName.includes('settings') || lowerName.includes('security')) return 'Settings';
  return 'Dashboard';
}

export function getProfileImageUrl(): string {
  const profileAssets = publicImageFolders['profile'] ?? [];
  return profileAssets[0]?.url ?? '/images/profile/profile_image.png';
}

export function getProjectCoverUrl(folderName?: string): string | null {
  if (!folderName) return null;
  if (folderName === 'hive-schema-guard') {
    const resPreview = publicResourceFiles.find((f) => f.name.toLowerCase().includes('preview'));
    if (resPreview) return resPreview.url;
  }
  const assets = publicImageFolders[folderName] ?? [];
  if (assets.length === 0) return null;
  const cover = assets.find((a) => a.name.toLowerCase().includes('cover'));
  return (cover ?? assets[0]).url;
}

export function getExtensionPreviewUrl(): string | null {
  const fromResources = publicResourceFiles.find((f) => f.name.toLowerCase().includes('preview'));
  if (fromResources) return fromResources.url;
  const fromImages = (publicImageFolders['hive-schema-guard'] ?? []).find((f) =>
    f.name.toLowerCase().includes('preview') || f.name.toLowerCase().includes('cover')
  );
  return fromImages?.url ?? null;
}

export function getExtensionIconUrl(): string | null {
  const fromResources = publicResourceFiles.find((f) => f.name.toLowerCase().includes('icon'));
  if (fromResources) return fromResources.url;
  const fromImages = (publicImageFolders['hive-schema-guard'] ?? []).find((f) =>
    f.name.toLowerCase().includes('icon')
  );
  return fromImages?.url ?? null;
}

export function getProjectGallery(folderName?: string): GalleryItem[] {
  if (!folderName) return [];
  let assets = publicImageFolders[folderName] ?? [];
  if (folderName === 'hive-schema-guard' && assets.length === 0) {
    assets = publicResourceFiles.filter((f) => f.name.toLowerCase().includes('preview'));
  }
  const isEmagin = folderName === 'emagin-app';
  const isFlosy = folderName === 'flosy';

  return assets.map((asset) => {
    const isCover = asset.name.toLowerCase().includes('cover');
    const cleanLabel = formatImageLabel(asset.name)
      .replace('Creatw Account', 'Create Account')
      .replace('Ereas', 'Areas Management')
      .replace('Srtting', 'Settings')
      .replace('Menue', 'Menu')
      .replace('Reciept Vouchers', 'Receipt Vouchers')
      .replace('Featuter', 'Features')
      .replace('Off Line Invoice Empty List', 'Offline Invoices Queue')
      .replace('Gameya', "Gam'eya");

    return {
      url: asset.url,
      name: asset.name,
      label: isCover ? 'Project Overview Cover' : cleanLabel,
      role: isEmagin ? detectEmaginRole(asset) : undefined,
      module: isFlosy ? detectFlosyModule(asset) : undefined,
      isCover,
    };
  });
}
