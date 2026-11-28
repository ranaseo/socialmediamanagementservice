import { platformPaths, type PlatformKey } from "./platform-paths";

export function PlatformIcon({ platform, className = "size-5", title }: { platform: PlatformKey; className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={platformPaths[platform]} />
    </svg>
  );
}
