import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "whatsapp";
  href?: string;
  icon?: React.ReactNode;
}

export function Button({
  children,
  variant = "primary",
  href,
  icon,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-200 ease-out";
  
  const variants = {
    primary: "bg-primary text-white rounded-lg px-6 py-3 hover:-translate-y-0.5 hover:shadow-md",
    secondary: "border-2 border-primary text-primary rounded-lg px-6 py-3 hover:-translate-y-0.5 hover:shadow-md hover:bg-surface-tint",
    whatsapp: "bg-whatsapp text-white rounded-full px-6 py-3 shadow-sm hover:scale-105 hover:shadow-md",
  };

  const buttonClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={buttonClasses}>
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </Link>
    );
  }

  return (
    <button className={buttonClasses} {...props}>
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
}
