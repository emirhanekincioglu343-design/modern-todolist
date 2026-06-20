// ============================================================
// COMPONENT: Button
//
// Reusable UI bileşeni — farklı varyantları destekler
// Bu tür "primitive" bileşenler bir Design System'in temelidir
//
// Öğretici Notlar:
// - ComponentPropsWithoutRef — HTML element özelliklerini inherit eder
// - Variant pattern — birden fazla görünüm
// - forwardRef — parent'ın ref almasını sağlar
// ============================================================

import React from "react";
import { cn } from "../../utils/helpers";

/**
 * Button varyantları ve boyutları
 * "as const" ile readonly tuple
 */
type ButtonVariant =
  | "primary"
  | "secondary"
  | "danger"
  | "ghost"
  | "success";
type ButtonSize = "sm" | "md" | "lg";

/**
 * HTML button özelliklerini extends ediyoruz
 * Böylece onClick, disabled, type gibi tüm HTML attribute'ları çalışır
 */
interface ButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * Variant → CSS sınıfı mapping
 * Bu pattern, büyük projelerde çok kullanılır
 */
const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow-md",
  secondary:
    "bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-200",
  danger: "bg-red-500 hover:bg-red-600 text-white shadow-sm",
  ghost:
    "hover:bg-slate-100 text-slate-600 dark:hover:bg-slate-700 dark:text-slate-300",
  success: "bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs rounded-lg",
  md: "px-4 py-2 text-sm rounded-xl",
  lg: "px-6 py-3 text-base rounded-xl",
};

/**
 * React.forwardRef — parent component ref'e ihtiyaç duyduğunda kullanılır
 * Örneğin: focus yönetimi, animasyon kütüphaneleri
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      ...rest // Kalan tüm HTML button özellikleri
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          // Temel stiller
          "inline-flex items-center justify-center gap-2 font-medium",
          "transition-all duration-200 ease-in-out",
          "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
          "dark:focus:ring-offset-slate-800",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          // Varyant ve boyut
          VARIANT_STYLES[variant],
          SIZE_STYLES[size],
          className
        )}
        {...rest}
      >
        {/* Loading spinner */}
        {isLoading && (
          <svg
            className="animate-spin h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}

        {leftIcon && !isLoading && leftIcon}
        {children}
        {rightIcon && rightIcon}
      </button>
    );
  }
);

// displayName — React DevTools'da görünür
Button.displayName = "Button";

export default Button;
