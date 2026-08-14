export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand ${compact ? 'brand-compact' : ''}`}>
      <span className="brand-emblem" aria-hidden="true"><span>MB</span></span>
      <span className="brand-copy"><strong>MOTORBASE</strong><small>inventory platform</small></span>
    </span>
  );
}
