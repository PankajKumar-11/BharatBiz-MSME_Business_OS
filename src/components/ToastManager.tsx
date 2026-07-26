import React, { useState, useEffect, createContext, useContext } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'danger' | 'info';
  text: string;
}

interface ToastContextType {
  showToast: (text: string, type?: 'success' | 'danger' | 'info') => void;
}

const ToastContext = createContext<ToastContextType>({ showToast: () => {} });

export const useToast = () => useContext(ToastContext);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (text: string, type: 'success' | 'danger' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3200);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div style={{ position: 'fixed', top: '1.25rem', right: '1.25rem', zIndex: 300, display: 'flex', flexDirection: 'column', gap: '.45rem', pointerEvents: 'none' }}>
        {toasts.map(toast => (
          <div
            key={toast.id}
            className="fade-in"
            style={{
              pointerEvents: 'auto',
              display: 'flex',
              alignItems: 'center',
              gap: '.55rem',
              padding: '.6rem .95rem',
              borderRadius: 'var(--r-md)',
              background: toast.type === 'danger' ? 'var(--color-danger)' : toast.type === 'info' ? 'var(--color-primary)' : 'var(--color-ink)',
              color: '#FFFFFF',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              boxShadow: 'var(--shadow-xl)',
              minWidth: '220px',
            }}
          >
            {toast.type === 'danger' && <AlertCircle size={15} color="#FFAAAA" />}
            {toast.type === 'info' && <Info size={15} color="#A7F3D0" />}
            {toast.type === 'success' && <CheckCircle2 size={15} color="#4ADE80" />}
            <span style={{ flex: 1 }}>{toast.text}</span>
            <button onClick={() => removeToast(toast.id)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,.6)', cursor: 'pointer', padding: 0 }}>
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
