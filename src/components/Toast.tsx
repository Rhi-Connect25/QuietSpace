import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'info' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3500);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColors = {
    success: 'bg-[#e040a0] text-white candy-shadow-primary',
    info: 'bg-[#0096cc] text-white candy-shadow-secondary',
    error: 'bg-[#e53e3e] text-white shadow-lg',
  };

  const icons = {
    success: 'check_circle',
    info: 'info',
    error: 'error',
  };

  return (
    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-full font-bold text-sm bouncy-hover animate-bounce-short transition-all">
      <div className={`flex items-center gap-2 px-5 py-3 rounded-full ${bgColors[type]}`}>
        <span className="material-symbols-outlined text-xl">{icons[type]}</span>
        <span>{message}</span>
        <button onClick={onClose} className="ml-2 hover:opacity-80 text-white font-bold">
          ✕
        </button>
      </div>
    </div>
  );
};
