// src/components/ui/SproutMark.tsx
// Brand mark: a sprout growing out of three printed layers.
export default function SproutMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#178a4a" />
      {/* stem */}
      <path d="M16 19.5V12" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      {/* leaves */}
      <path d="M16 13.2c0-3.4-2.6-5.6-6.4-5.4.1 3.6 2.6 5.6 6.4 5.4Z" fill="#fff" />
      <path d="M16 12c.2-3.3 2.7-5.2 6.3-4.9-.2 3.4-2.7 5.2-6.3 4.9Z" fill="#ffd45c" />
      {/* print layers */}
      <rect x="8" y="20" width="16" height="2" rx="1" fill="#fff" />
      <rect x="9" y="23" width="14" height="2" rx="1" fill="#fff" opacity="0.8" />
      <rect x="10" y="26" width="12" height="2" rx="1" fill="#ff6a55" />
    </svg>
  );
}
