import React from "react";

export interface BpjsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const BpjsButton: React.FC<BpjsButtonProps> = ({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  children,
  ...props
}) => {
  const variantClass = variant !== "primary" ? `bpjs-button--${variant}` : "";
  const sizeClass = size !== "md" ? `bpjs-button--${size}` : "";
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      className={`bpjs-button ${variantClass} ${sizeClass} ${widthClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
};
