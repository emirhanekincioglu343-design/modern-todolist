// ============================================================
// COMPONENT: StatsCard
// Dashboard üstündeki istatistik kartları
// ============================================================

import React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../utils/helpers";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon; // LucideIcon tip — ikon bileşeni tipi
  color: "indigo" | "emerald" | "amber" | "rose";
  description?: string;
}

/**
 * Renk konfigürasyonu
 * Template literal types ile dinamik sınıf isimlerini önlemek için
 * (Tailwind purge CSS için statik string'ler gerekli)
 */
const COLOR_STYLES = {
  indigo: {
    bg: "bg-indigo-50 dark:bg-indigo-900/30",
    icon: "text-indigo-600 dark:text-indigo-400",
    iconBg: "bg-indigo-100 dark:bg-indigo-900/50",
    value: "text-indigo-700 dark:text-indigo-300",
  },
  emerald: {
    bg: "bg-emerald-50 dark:bg-emerald-900/30",
    icon: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/50",
    value: "text-emerald-700 dark:text-emerald-300",
  },
  amber: {
    bg: "bg-amber-50 dark:bg-amber-900/30",
    icon: "text-amber-600 dark:text-amber-400",
    iconBg: "bg-amber-100 dark:bg-amber-900/50",
    value: "text-amber-700 dark:text-amber-300",
  },
  rose: {
    bg: "bg-rose-50 dark:bg-rose-900/30",
    icon: "text-rose-600 dark:text-rose-400",
    iconBg: "bg-rose-100 dark:bg-rose-900/50",
    value: "text-rose-700 dark:text-rose-300",
  },
};

function StatsCard({ title, value, icon: Icon, color, description }: StatsCardProps) {
  const styles = COLOR_STYLES[color];

  return (
    <div
      className={cn(
        "rounded-2xl p-4 border border-transparent",
        "transition-all duration-300",
        "hover:scale-105 hover:shadow-md cursor-default",
        styles.bg
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">
            {title}
          </p>
          <p className={cn("text-3xl font-bold mt-1 tabular-nums", styles.value)}>
            {value}
          </p>
          {description && (
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              {description}
            </p>
          )}
        </div>
        <div className={cn("p-2.5 rounded-xl", styles.iconBg)}>
          <Icon size={20} className={styles.icon} />
        </div>
      </div>
    </div>
  );
}

export default StatsCard;
