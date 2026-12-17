/// <reference types="vite/client" />

declare module 'virtual:public-assets' {
  export interface ScannedAsset {
    name: string;
    url: string;
    subfolder?: string;
  }

  export const publicImageFolders: Record<string, ScannedAsset[]>;
  export const publicResourceFiles: ScannedAsset[];
}
