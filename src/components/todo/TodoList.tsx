// ============================================================
// COMPONENT: TodoList
// Filtrelenmiş todo listesini render eder
// Empty state, loading state yönetimi
// ============================================================

import React from "react";
import { ClipboardList, SearchX } from "lucide-react";
import { useTodos } from "../../context/TodoContext";
import TodoCard from "./TodoCard";
import type { Todo } from "../../types/todo";

interface TodoListProps {
  onEdit: (todo: Todo) => void;
}

function TodoList({ onEdit }: TodoListProps) {
  const { filteredTodos, filters } = useTodos();

  // Sonuç yok — arama yapılmış ama bulunamadı
  const isFiltering =
    filters.searchQuery ||
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.category !== "all";

  if (filteredTodos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
        {isFiltering ? (
          <>
            <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-2xl flex items-center justify-center mb-4">
              <SearchX size={28} className="text-slate-400" />
            </div>
            <h3 className="text-base font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Sonuç bulunamadı
            </h3>
            <p className="text-sm text-slate-400 dark:text-slate-500">
              Farklı filtreler veya arama terimi deneyin
            </p>
          </>
        ) : (
          <>
            <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mb-4">
              <ClipboardList size={28} className="text-indigo-400" />
            </div>
            <h3 className="text-base font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Henüz görev yok
            </h3>
            <p className="text-sm text-slate-400 dark:text-slate-500">
              "Yeni Görev" butonuna tıklayarak başlayın
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Sonuç sayısı */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-400 dark:text-slate-500">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            {filteredTodos.length}
          </span>{" "}
          görev
        </p>
      </div>

      {/* Todo listesi */}
      <div className="space-y-2">
        {filteredTodos.map((todo) => (
          /**
           * key prop — React'ın list reconciliation (fark bulma) algoritması için zorunlu
           * Benzersiz ve stabil olmalı — index kullanmaktan kaçın!
           */
          <div key={todo.id} className="animate-slide-down">
            <TodoCard todo={todo} onEdit={onEdit} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default TodoList;
