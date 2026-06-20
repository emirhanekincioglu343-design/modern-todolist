// ============================================================
// COMPONENT: TodoFilters
// Filtreleme ve arama arayüzü
// ============================================================

import React from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { useTodos } from "../../context/TodoContext";
import type { FilterStatus, Priority, Category } from "../../types/todo";
import { PRIORITY_LABELS, CATEGORY_CONFIG } from "../../utils/helpers";
import Button from "../ui/Button";

function TodoFilters() {
  const { filters, setFilters, clearCompleted, stats } = useTodos();

  const STATUS_OPTIONS: { value: FilterStatus; label: string }[] = [
    { value: "all", label: "Tümü" },
    { value: "active", label: "Aktif" },
    { value: "completed", label: "Tamamlanan" },
  ];

  return (
    <div className="
      bg-white dark:bg-slate-800
      border border-slate-200 dark:border-slate-700
      rounded-2xl p-4 space-y-4
      transition-colors duration-300
    ">
      {/* Başlık */}
      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
        <SlidersHorizontal size={16} />
        <span className="text-sm font-medium">Filtreler</span>
      </div>

      {/* Arama */}
      <div className="relative">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="text"
          value={filters.searchQuery}
          onChange={(e) => setFilters({ searchQuery: e.target.value })}
          placeholder="Görev ara..."
          className="
            input-field w-full pl-9 pr-8 py-2.5 text-sm rounded-xl
            bg-slate-50 dark:bg-slate-700
            border border-slate-200 dark:border-slate-600
            text-slate-800 dark:text-slate-100
            placeholder:text-slate-400 dark:placeholder:text-slate-500
          "
        />
        {filters.searchQuery && (
          <button
            onClick={() => setFilters({ searchQuery: "" })}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Status Filtresi — Segment Control */}
      <div>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">
          Durum
        </p>
        <div className="flex gap-1.5 flex-wrap">
          {STATUS_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilters({ status: value })}
              className={`
                px-3 py-1.5 text-xs font-medium rounded-lg
                transition-all duration-200
                ${
                  filters.status === value
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                }
              `}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Öncelik Filtresi */}
      <div>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">
          Öncelik
        </p>
        <div className="flex gap-1.5 flex-wrap">
          <button
            onClick={() => setFilters({ priority: "all" })}
            className={`
              px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200
              ${filters.priority === "all"
                ? "bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-800"
                : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
              }
            `}
          >
            Tümü
          </button>
          {(Object.keys(PRIORITY_LABELS) as Priority[]).map((p) => (
            <button
              key={p}
              onClick={() => setFilters({ priority: p })}
              className={`
                px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200
                ${filters.priority === p
                  ? p === "high"
                    ? "bg-rose-500 text-white"
                    : p === "medium"
                    ? "bg-amber-500 text-white"
                    : "bg-emerald-500 text-white"
                  : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                }
              `}
            >
              {PRIORITY_LABELS[p]}
            </button>
          ))}
        </div>
      </div>

      {/* Kategori Filtresi */}
      <div>
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2 uppercase tracking-wide">
          Kategori
        </p>
        <div className="flex flex-col gap-1">
          <button
            onClick={() => setFilters({ category: "all" })}
            className={`
              flex items-center gap-2 px-3 py-2 text-xs rounded-lg text-left
              transition-all duration-200
              ${filters.category === "all"
                ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700"
              }
            `}
          >
            <span>🗂️</span>
            <span>Tüm Kategoriler</span>
          </button>
          {(Object.keys(CATEGORY_CONFIG) as Category[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilters({ category: cat })}
              className={`
                flex items-center gap-2 px-3 py-2 text-xs rounded-lg text-left
                transition-all duration-200
                ${filters.category === cat
                  ? "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 font-medium"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700"
                }
              `}
            >
              <span>{CATEGORY_CONFIG[cat].emoji}</span>
              <span>{CATEGORY_CONFIG[cat].label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tamamlananları Temizle */}
      {stats.completed > 0 && (
        <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearCompleted}
            className="w-full justify-center text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20"
          >
            {stats.completed} tamamlananı sil
          </Button>
        </div>
      )}
    </div>
  );
}

export default TodoFilters;
