// ============================================================
// COMPONENT: TodoForm
//
// Yeni todo eklemek veya mevcut todo'yu düzenlemek için form
//
// Öğretici Notlar:
// - Controlled components: value + onChange ile form state
// - useRef: form elemanına programatik erişim (focus yönetimi)
// - Object spread ile form reset
// - TypeScript form event tipleri
// ============================================================

import React, { useState, useRef, useEffect } from "react";
import type { CreateTodoInput, Priority, Category, Todo } from "../../types/todo";
import { PRIORITY_LABELS, CATEGORY_CONFIG } from "../../utils/helpers";
import Button from "../ui/Button";

interface TodoFormProps {
  onSubmit: (data: CreateTodoInput) => void;
  onCancel: () => void;
  initialData?: Todo; // Düzenleme modunda dolu gelir
  isEditing?: boolean;
}

/**
 * Form'un başlangıç state'i
 * Tüm alanlar açıkça tanımlı — tip güvenliği sağlar
 */
const INITIAL_FORM_STATE: CreateTodoInput = {
  title: "",
  description: "",
  completed: false,
  priority: "medium",
  category: "work",
  dueDate: null,
  tags: [],
};

function TodoForm({ onSubmit, onCancel, initialData, isEditing = false }: TodoFormProps) {
  /**
   * Form state — tek bir obje olarak yönetmek
   * Alternatif: react-hook-form kütüphanesi (büyük formlarda önerilir)
   */
  const [formData, setFormData] = useState<CreateTodoInput>(() => {
    if (initialData) {
      // Düzenleme modunda mevcut veriyi yükle
      return {
        title: initialData.title,
        description: initialData.description,
        completed: initialData.completed,
        priority: initialData.priority,
        category: initialData.category,
        dueDate: initialData.dueDate,
        tags: initialData.tags,
      };
    }
    return INITIAL_FORM_STATE;
  });

  const [tagInput, setTagInput] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // İlk alanı otomatik odakla — UX iyileştirmesi
  const titleRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  /**
   * Generic handleChange — her input için tek fonksiyon
   * [e.target.name] — computed property key (ES6)
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Hata mesajını temizle
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Tag ekleme
  const handleAddTag = () => {
    const tag = tagInput.trim().toLowerCase();
    if (tag && !formData.tags.includes(tag) && formData.tags.length < 5) {
      setFormData((prev) => ({ ...prev, tags: [...prev.tags, tag] }));
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((t) => t !== tagToRemove),
    }));
  };

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAddTag();
    }
  };

  /**
   * Form validasyonu — submit öncesi
   * Hataları obje olarak topla
   */
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) {
      newErrors.title = "Başlık zorunludur";
    } else if (formData.title.length < 3) {
      newErrors.title = "Başlık en az 3 karakter olmalıdır";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Sayfa yenilenmesini engelle
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Başlık */}
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
        >
          Başlık <span className="text-rose-500">*</span>
        </label>
        <input
          ref={titleRef}
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Görev başlığı girin..."
          className={`
            input-field w-full px-3 py-2.5 text-sm rounded-xl
            bg-slate-50 dark:bg-slate-700
            border ${errors.title ? "border-rose-500" : "border-slate-200 dark:border-slate-600"}
            text-slate-800 dark:text-slate-100
            placeholder:text-slate-400 dark:placeholder:text-slate-500
          `}
        />
        {errors.title && (
          <p className="mt-1 text-xs text-rose-500 animate-slide-down">
            {errors.title}
          </p>
        )}
      </div>

      {/* Açıklama */}
      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
        >
          Açıklama
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          placeholder="Görev detaylarını ekleyin..."
          className="
            input-field w-full px-3 py-2.5 text-sm rounded-xl resize-none
            bg-slate-50 dark:bg-slate-700
            border border-slate-200 dark:border-slate-600
            text-slate-800 dark:text-slate-100
            placeholder:text-slate-400 dark:placeholder:text-slate-500
          "
        />
      </div>

      {/* Öncelik ve Kategori — yan yana */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="priority"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
          >
            Öncelik
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="
              input-field w-full px-3 py-2.5 text-sm rounded-xl
              bg-slate-50 dark:bg-slate-700
              border border-slate-200 dark:border-slate-600
              text-slate-800 dark:text-slate-100
            "
          >
            {(Object.keys(PRIORITY_LABELS) as Priority[]).map((p) => (
              <option key={p} value={p}>
                {PRIORITY_LABELS[p]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
          >
            Kategori
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="
              input-field w-full px-3 py-2.5 text-sm rounded-xl
              bg-slate-50 dark:bg-slate-700
              border border-slate-200 dark:border-slate-600
              text-slate-800 dark:text-slate-100
            "
          >
            {(Object.keys(CATEGORY_CONFIG) as Category[]).map((c) => (
              <option key={c} value={c}>
                {CATEGORY_CONFIG[c].emoji} {CATEGORY_CONFIG[c].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Son Tarih */}
      <div>
        <label
          htmlFor="dueDate"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
        >
          Son Tarih
        </label>
        <input
          id="dueDate"
          name="dueDate"
          type="date"
          value={formData.dueDate ?? ""}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              dueDate: e.target.value || null,
            }))
          }
          min={new Date().toISOString().split("T")[0]}
          className="
            input-field w-full px-3 py-2.5 text-sm rounded-xl
            bg-slate-50 dark:bg-slate-700
            border border-slate-200 dark:border-slate-600
            text-slate-800 dark:text-slate-100
          "
        />
      </div>

      {/* Etiketler */}
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Etiketler{" "}
          <span className="text-slate-400 font-normal">(max 5)</span>
        </label>
        <div className="flex gap-2 flex-wrap mb-2">
          {formData.tags.map((tag) => (
            <span
              key={tag}
              className="
                inline-flex items-center gap-1 px-2.5 py-1 text-xs
                bg-indigo-100 dark:bg-indigo-900/40
                text-indigo-700 dark:text-indigo-300
                rounded-full animate-scale-in
              "
            >
              #{tag}
              <button
                type="button"
                onClick={() => handleRemoveTag(tag)}
                className="hover:text-rose-500 transition-colors ml-0.5"
              >
                ×
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder="Etiket yaz, Enter'a bas..."
            maxLength={20}
            className="
              input-field flex-1 px-3 py-2.5 text-sm rounded-xl
              bg-slate-50 dark:bg-slate-700
              border border-slate-200 dark:border-slate-600
              text-slate-800 dark:text-slate-100
              placeholder:text-slate-400 dark:placeholder:text-slate-500
            "
          />
          <Button type="button" variant="secondary" size="sm" onClick={handleAddTag}>
            Ekle
          </Button>
        </div>
      </div>

      {/* Aksiyon Butonları */}
      <div className="flex justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-700">
        <Button type="button" variant="ghost" onClick={onCancel}>
          İptal
        </Button>
        <Button type="submit" variant="primary">
          {isEditing ? "Güncelle" : "Görev Ekle"}
        </Button>
      </div>
    </form>
  );
}

export default TodoForm;
