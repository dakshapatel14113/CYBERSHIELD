import { AlertTriangle, Info, ShieldCheck, X } from 'lucide-react';

type NoticeType = 'error' | 'info' | 'success' | 'warning';

const styles: Record<NoticeType, { cls: string; icon: typeof Info; label: string }> = {
  error: { cls: 'border-rose-400/40 bg-rose-500/10 text-rose-200', icon: AlertTriangle, label: 'Error' },
  warning: { cls: 'border-amber-400/40 bg-amber-500/10 text-amber-100', icon: AlertTriangle, label: 'Warning' },
  info: { cls: 'border-sky-400/40 bg-sky-500/10 text-sky-100', icon: Info, label: 'Info' },
  success: { cls: 'border-emerald-400/40 bg-emerald-500/10 text-emerald-100', icon: ShieldCheck, label: 'Success' },
};

interface NoticeProps {
  type: NoticeType;
  message: string;
  onDismiss?: () => void;
}

export default function Notice({ type, message, onDismiss }: NoticeProps) {
  const { cls, icon: Icon } = styles[type];
  return (
    <div role="alert" className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${cls} animate-fade-up`}>
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <p className="flex-1 leading-relaxed">{message}</p>
      {onDismiss && (
        <button onClick={onDismiss} aria-label="Dismiss" className="shrink-0 opacity-70 transition-opacity hover:opacity-100">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
