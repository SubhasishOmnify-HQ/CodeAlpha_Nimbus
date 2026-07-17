export function NimbusMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M9 21a5.5 5.5 0 0 1 .8-10.94A7 7 0 0 1 23.2 12.1 5 5 0 0 1 22.5 21H9Z"
        fill="var(--color-signal)"
      />
      <circle cx="16" cy="24.5" r="1.4" fill="var(--color-sync)" />
      <circle cx="11" cy="26.5" r="1" fill="var(--color-sync)" opacity="0.6" />
      <circle cx="21" cy="26.5" r="1" fill="var(--color-sync)" opacity="0.6" />
    </svg>
  );
}
