"use client";
import { ReactNode, CSSProperties } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  style?: CSSProperties; // Add this line
}

export default function ScrollReveal({
  children,
  className = "",
  style,
}: Props) {
  return (
    <div className={`reveal-on-scroll ${className}`} style={style}>
      {children}
    </div>
  );
}
