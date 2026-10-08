import React from "react";

export interface BpjsAlertProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "info" | "success" | "warning" | "danger";
  title?: string;
  onClose?: () => void;
  children: React.ReactNode;
}

export const BpjsAlert: React.FC<BpjsAlertProps> = ({
  type = "info",
  title,
  onClose,
  children,
  className = "",
  ...props
}) => {
  return (
    <div
      className={`bpjs-alert bpjs-alert--${type} ${className}`.trim()}
      role="alert"
      {...props}
    >
      <div style={{ flex: 1 }}>
        {title && <strong style={{ display: "block", marginBottom: "0.25rem" }}>{title}</strong>}
        <div>{children}</div>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup notifikasi"
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            padding: "0 0.5rem",
            fontSize: "1rem"
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
};
