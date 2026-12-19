import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2"
      role="status"
      aria-live="polite"
    >
      <div
        className="modal-enter flex items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-medium shadow-lg"
        style={{
          backgroundColor: 'var(--accent)',
          borderColor: 'var(--accent)',
          color: 'var(--text-inverse)',
        }}
      >
        <Check size={13} strokeWidth={2.5} />
        <span>{message}</span>
      </div>
    </div>
  );
}
