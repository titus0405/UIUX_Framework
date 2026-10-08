import React, { useEffect } from "react";

export interface BpjsModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: string;
}

export const BpjsModal: React.FC<BpjsModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  maxWidth = "540px",
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="bpjs-modal bpjs-modal--open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bpjs-modal-title"
    >
      <div className="bpjs-modal__overlay" onClick={onClose} />
      <div className="bpjs-modal__dialog" style={{ maxWidth, width: "100%", zIndex: 1001 }}>
        <div className="bpjs-modal__header">
          <h2 id="bpjs-modal-title" className="bpjs-heading-2" style={{ margin: 0 }}>
            {title}
          </h2>
          <button
            type="button"
            className="bpjs-button bpjs-button--outline"
            style={{ padding: "0.25rem 0.5rem" }}
            onClick={onClose}
            aria-label="Tutup Dialog"
          >
            ✕
          </button>
        </div>
        <div className="bpjs-modal__body" style={{ padding: "1.25rem 0" }}>
          {children}
        </div>
        {footer && <div className="bpjs-modal__footer">{footer}</div>}
      </div>
    </div>
  );
};
