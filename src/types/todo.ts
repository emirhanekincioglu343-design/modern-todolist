// ============================================================
// TYPES — Uygulamanın tüm TypeScript tipleri burada tanımlanır
// Bu dosya "single source of truth" olarak görev yapar
// ============================================================

/**
 * Todo'nun öncelik seviyesi
 * TypeScript'te "union type" kullanımı — belirli string değerlerini tip olarak kullanma
 */
export type Priority = "low" | "medium" | "high";

/**
 * Todo kategorisi
 * Sabit kategori listesi — genişletilebilir
 */
export type Category =
  | "work"
  | "personal"
  | "shopping"
  | "health"
  | "education"
  | "other";

/**
 * Ana Todo veri modeli
 * Interface — nesne şeklini tanımlar, class'lardan farklı olarak runtime'da var olmaz
 */
export interface Todo {
  id: string; // Benzersiz kimlik — UUID formatında
  title: string; // Başlık
  description: string; // Açıklama (opsiyonel ama tanımlı)
  completed: boolean; // Tamamlandı mı?
  priority: Priority; // Öncelik seviyesi
  category: Category; // Kategori
  createdAt: Date; // Oluşturulma tarihi
  dueDate: string | null; // Son tarih — null olabilir (nullable type)
  tags: string[]; // Etiketler dizisi
}

/**
 * Todo oluşturmak için kullanılan tip
 * TypeScript'te "Omit<T, K>" utility type'ı — belirli alanları çıkarır
 * id ve createdAt otomatik üretileceği için forma gerek yok
 */
export type CreateTodoInput = Omit<Todo, "id" | "createdAt">;

/**
 * Todo güncellemek için kullanılan tip
 * "Partial<T>" — tüm alanları opsiyonel yapar (sadece değişen alanları göndeririz)
 * "Pick<T, K>" — belirli alanları seçer
 */
export type UpdateTodoInput = Partial<Omit<Todo, "id" | "createdAt">>;

/**
 * Filtreleme seçenekleri
 */
export type FilterStatus = "all" | "active" | "completed";

export interface FilterOptions {
  status: FilterStatus;
  priority: Priority | "all";
  category: Category | "all";
  searchQuery: string;
}

/**
 * İstatistik tipi — computed (hesaplanan) değerler
 */
export interface TodoStats {
  total: number;
  completed: number;
  active: number;
  highPriority: number;
}

/**
 * Tema tipi
 */
export type Theme = "light" | "dark";
