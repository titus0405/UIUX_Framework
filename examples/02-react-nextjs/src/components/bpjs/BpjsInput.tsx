import React from "react";

export interface BpjsInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  required?: boolean;
}

export const BpjsInput: React.FC<BpjsInputProps> = ({
  id,
  label,
  helperText,
  errorMessage,
  required = false,
  className = "",
  ...props
}) => {
  const inputId = id || React.useId();
  const hasError = Boolean(errorMessage);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
      {label && (
        <label htmlFor={inputId} className="bpjs-label">
          {label} {required && <span style={{ color: "#e53e3e" }}>*</span>}
        </label>
      )}
      <input
        id={inputId}
        className={`bpjs-input ${hasError ? "bpjs-input--error" : ""} ${className}`.trim()}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
        required={required}
        {...props}
      />
      {helperText && !hasError && (
        <span id={`${inputId}-helper`} className="bpjs-text-caption" style={{ color: "#64748b" }}>
          {helperText}
        </span>
      )}
      {hasError && (
        <span id={`${inputId}-error`} className="bpjs-text-caption" style={{ color: "#e53e3e", fontWeight: 600 }}>
          {errorMessage}
        </span>
      )}
    </div>
  );
};
