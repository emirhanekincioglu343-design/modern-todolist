// ============================================================
// UTILS: helpers.ts
//
// Yardımcı saf (pure) fonksiyonlar — state veya side effect yok
// ============================================================

import type { Priority, Category } from "../types/todo";

/**
 * UUID benzeri benzersiz ID üretir
 * Gerçek projede uuid paketi kullanılır: import { v4 as uuidv4 } from 'uuid'
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Tarihi okunabilir formata çevirir
 * Intl.DateTimeFormat — tarayıcı API'si, dil desteği var
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(d);
}

/**
 * Due date'in geçip geçmediğini kontrol eder
 */
export function isOverdue(dueDate: string | null): boolean {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date();
}

/**
 * Due date'e kalan gün sayısını hesaplar
 */
export function getDaysUntilDue(dueDate: string | null): number | null {
  if (!dueDate) return null;
  const diff = new Date(dueDate).getTime() - new Date().getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/**
 * Priority için Türkçe label
 * Record<K, V> — object type ile lookup tablosu
 */
export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Düşük",
  medium: "Orta",
  high: "Yüksek",
};

/**
 * Category için Türkçe label ve emoji
 */
export const CATEGORY_CONFIG: Record<
  Category,
  { label: string; emoji: string; color: string }
> = {
  work: { label: "İş", emoji: "💼", color: "blue" },
  personal: { label: "Kişisel", emoji: "👤", color: "purple" },
  shopping: { label: "Alışveriş", emoji: "🛒", color: "green" },
  health: { label: "Sağlık", emoji: "❤️", color: "red" },
  education: { label: "Eğitim", emoji: "📚", color: "yellow" },
  other: { label: "Diğer", emoji: "📌", color: "gray" },
};

/**
 * String'i kısalt (truncate)
 * maxLength varsayılan değeri (default parameter) — ES6 özelliği
 */
export function truncate(str: string, maxLength: number = 80): string {
  if (str.length <= maxLength) return str;
  return str.substring(0, maxLength) + "...";
}

/**
 * Sınıf adlarını birleştirir (Tailwind için clsx alternatifi)
 * Falsy değerleri filtreler
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
