import React from "react";

export interface BpjsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const BpjsCard: React.FC<BpjsCardProps> = ({
  title,
  subtitle,
  children,
  className = "",
  ...props
}) => {
  return (
    <div className={`bpjs-card ${className}`.trim()} {...props}>
      {(title || subtitle) && (
        <div style={{ marginBottom: "1rem" }}>
          {title && <h3 className="bpjs-heading-3" style={{ margin: "0 0 0.25rem 0" }}>{title}</h3>}
          {subtitle && <p className="bpjs-text-body" style={{ color: "#64748b", margin: 0 }}>{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
};
