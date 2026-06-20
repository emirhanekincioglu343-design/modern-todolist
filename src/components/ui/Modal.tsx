// ============================================================
// COMPONENT: Modal
//
// Portal tabanlı modal diyaloğu
// Öğretici Notlar:
// - ReactDOM.createPortal — DOM'un farklı yerine render
// - useEffect — keyboard event listener
// - Accessibility (a11y): aria-modal, role, focus trap
// ============================================================

import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import { X } from "lucide-react";
import { cn } from "../../utils/helpers";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
}

const SIZE_MAP = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-2xl",
};

function Modal({ isOpen, onClose, title, children, size = "md" }: ModalProps) {
  /**
   * Escape tuşu ile kapatma
   * useEffect cleanup — event listener'ı kaldır (memory leak önlemi)
   */
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      // Body scroll'u engelle
      document.body.style.overflow = "hidden";
    }

    // Cleanup function — component unmount veya dependency değişince çalışır
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  /**
   * createPortal — Modal'ı #root yerine body'ye render eder
   * z-index sorunlarını önler, CSS stacking context'ten bağımsız olur
   */
  return ReactDOM.createPortal(
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div
        className={cn(
          "modal-content relative w-full z-10",
          "bg-white dark:bg-slate-800",
          "rounded-2xl shadow-2xl",
          "border border-slate-200 dark:border-slate-700",
          "transition-colors duration-300",
          SIZE_MAP[size]
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
          <h2
            id="modal-title"
            className="text-lg font-semibold text-slate-800 dark:text-slate-100"
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100
                       dark:hover:text-slate-200 dark:hover:bg-slate-700
                       transition-colors duration-200"
            aria-label="Kapat"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">{children}</div>
      </div>
    </div>,
    document.body // Portal hedefi
  );
}

export default Modal;
