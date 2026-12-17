import React from 'react';
import {
  siFlutter,
  siDart,
  siFirebase,
  siGooglemaps,
  siGit,
  siGithub,
  siPostman,
  siAndroidstudio,
  siGoogletagmanager,
  siOpenjdk,
  siTypescript,
} from 'simple-icons';
import {
  Blocks,
  Box,
  Cpu,
  Database,
  FileCode2,
  FlaskConical,
  GitBranch,
  Globe2,
  KeyRound,
  Layers,
  LayoutGrid,
  Lock,
  Network,
  BellRing,
  Smartphone,
  Workflow,
  Zap,
  BarChart3,
  Fingerprint,
  FileText,
  Compass,
  PackageCheck,
} from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  color: string;
  className?: string;
}

const SIMPLE_ICON_MAP: Record<string, { path: string; title: string }> = {
  flutter: siFlutter,
  dart: siDart,
  firebase: siFirebase,
  googlemaps: siGooglemaps,
  git: siGit,
  github: siGithub,
  postman: siPostman,
  androidstudio: siAndroidstudio,
  gtm: siGoogletagmanager,
  java: siOpenjdk,
  typescript: siTypescript,
};

export const TechIcon: React.FC<TechIconProps> = ({ iconKey, color, className = 'h-8 w-8' }) => {
  const brand = SIMPLE_ICON_MAP[iconKey];
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill={color}
        className={className}
        role="img"
        aria-label={brand.title}
      >
        <path d={brand.path} />
      </svg>
    );
  }

  if (iconKey === 'vscode') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="VS Code">
        <path
          d="M17.5 2.5L9.4 10.1L4.6 6.5L2.5 7.6V16.4L4.6 17.5L9.4 13.9L17.5 21.5L21.5 19.6V4.4L17.5 2.5ZM17.5 16.5L12.1 12L17.5 7.5V16.5Z"
          fill={color}
        />
      </svg>
    );
  }

  const lucideProps = { className, style: { color } };

  switch (iconKey) {
    case 'bloc':
      return <Blocks {...lucideProps} />;
    case 'cubit':
      return <Box {...lucideProps} />;
    case 'api':
      return <Network {...lucideProps} />;
    case 'dio':
      return <Zap {...lucideProps} />;
    case 'fcm':
      return <BellRing {...lucideProps} />;
    case 'hive':
      return <Database {...lucideProps} />;
    case 'storage':
      return <KeyRound {...lucideProps} />;
    case 'lock':
      return <Lock {...lucideProps} />;
    case 'clean':
      return <Layers {...lucideProps} />;
    case 'mvvm':
      return <LayoutGrid {...lucideProps} />;
    case 'repo':
      return <GitBranch {...lucideProps} />;
    case 'solid':
      return <Cpu {...lucideProps} />;
    case 'cicd':
      return <Workflow {...lucideProps} />;
    case 'responsive':
      return <Smartphone {...lucideProps} />;
    case 'rtl':
      return <Globe2 {...lucideProps} />;
    case 'testing':
      return <FlaskConical {...lucideProps} />;
    case 'chart':
      return <BarChart3 {...lucideProps} />;
    case 'biometric':
      return <Fingerprint {...lucideProps} />;
    case 'pdf':
      return <FileText {...lucideProps} />;
    case 'router':
      return <Compass {...lucideProps} />;
    case 'di':
      return <PackageCheck {...lucideProps} />;
    default:
      return <FileCode2 {...lucideProps} />;
  }
};
