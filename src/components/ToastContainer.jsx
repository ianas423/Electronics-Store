import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ToastContainer() {
  const { toasts } = useStore();

  if (!toasts.length) return null;

  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast-item toast-${t.type}`}>
          {t.type === 'error' ? (
            <AlertCircle size={18} color="#F87171" />
          ) : (
            <CheckCircle2 size={18} color="#4ADE80" />
          )}
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
