import React from "react";

export interface BpjsBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "success" | "warning" | "danger" | "outline";
  children: React.ReactNode;
}

export const BpjsBadge: React.FC<BpjsBadgeProps> = ({
  variant = "success",
  children,
  className = "",
  ...props
}) => {
  return (
    <span
      className={`bpjs-badge bpjs-badge--${variant} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
};
