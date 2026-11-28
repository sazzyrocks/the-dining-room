import React, { useEffect } from 'react';
import { X } from 'lucide-react';

function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="toast-notification-clean" role="status" aria-live="polite">
      <span className="toast-body">{message}</span>
      <button
        type="button"
        className="toast-dismiss"
        onClick={onClose}
        aria-label="Dismiss notice"
      >
        <X size={14} />
      </button>
    </div>
  );
}

export default Toast;
