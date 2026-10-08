import React from "react";

export interface BpjsTableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  children: React.ReactNode;
}

export const BpjsTable: React.FC<BpjsTableProps> = ({ children, className = "", ...props }) => {
  return (
    <div style={{ overflowX: "auto", width: "100%" }}>
      <table className={`bpjs-table ${className}`.trim()} {...props}>
        {children}
      </table>
    </div>
  );
};
