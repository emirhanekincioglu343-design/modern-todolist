// ============================================================
// COMPONENT: TodoCard
//
// Tek bir todo öğesini görüntüler
// Düzenleme, silme ve tamamlama işlemleri
//
// Öğretici Notlar:
// - memo() — gereksiz re-render'ları önler (React.memo)
// - Prop drilling vs Context karşılaştırması
// - Conditional rendering teknikleri
// ============================================================

import React, { useState, memo } from "react";
import {
  Trash2,
  Pencil,
  Calendar,
  AlertCircle,
  Tag,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type { Todo } from "../../types/todo";
import {
  PRIORITY_LABELS,
  CATEGORY_CONFIG,
  formatDate,
  isOverdue,
  getDaysUntilDue,
  cn,
} from "../../utils/helpers";
import { useTodos } from "../../context/TodoContext";
import Badge from "../ui/Badge";

interface TodoCardProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

/**
 * React.memo — parent re-render olduğunda bu component sadece
 * props değişince yeniden render edilir. Performans optimizasyonu!
 */
const TodoCard = memo(function TodoCard({ todo, onEdit }: TodoCardProps) {
  const { toggleTodo, deleteTodo } = useTodos();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const overdue = isOverdue(todo.dueDate) && !todo.completed;
  const daysUntil = getDaysUntilDue(todo.dueDate);
  const categoryConfig = CATEGORY_CONFIG[todo.category];

  /**
   * Silme animasyonu — state geçişi ile smooth efekt
   */
  const handleDelete = async () => {
    setIsDeleting(true);
    // 200ms bekleyip animasyon tamamlansın
    await new Promise((resolve) => setTimeout(resolve, 200));
    deleteTodo(todo.id);
  };

  return (
    <div
      className={cn(
        "todo-card bg-white dark:bg-slate-800",
        "border border-slate-200 dark:border-slate-700",
        "rounded-2xl p-4 shadow-sm",
        "transition-all duration-200",
        todo.completed && "opacity-60",
        isDeleting && "opacity-0 scale-95 translate-x-4"
      )}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="custom-checkbox mt-0.5"
          aria-label={`"${todo.title}" görevini ${todo.completed ? "tamamlanmadı" : "tamamlandı"} olarak işaretle`}
        />

        {/* Ana içerik */}
        <div className="flex-1 min-w-0">
          {/* Başlık satırı */}
          <div className="flex items-start justify-between gap-2">
            <h3
              className={cn(
                "text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug",
                todo.completed && "todo-completed-text"
              )}
            >
              {todo.title}
            </h3>

            {/* Aksiyon butonları */}
            <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100">
              <button
                onClick={() => onEdit(todo)}
                className="
                  p-1.5 rounded-lg
                  text-slate-400 hover:text-indigo-600
                  hover:bg-indigo-50 dark:hover:bg-indigo-900/30
                  transition-all duration-200
                "
                aria-label="Düzenle"
              >
                <Pencil size={13} />
              </button>
              <button
                onClick={handleDelete}
                className="
                  p-1.5 rounded-lg
                  text-slate-400 hover:text-rose-500
                  hover:bg-rose-50 dark:hover:bg-rose-900/30
                  transition-all duration-200
                "
                aria-label="Sil"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>

          {/* Badges — Priority ve Category */}
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {/* Priority Badge */}
            <Badge
              className={cn(
                "priority-" + todo.priority
              )}
            >
              {todo.priority === "high" && (
                <AlertCircle size={10} />
              )}
              {PRIORITY_LABELS[todo.priority]}
            </Badge>

            {/* Category Badge */}
            <Badge className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
              {categoryConfig.emoji} {categoryConfig.label}
            </Badge>

            {/* Due Date */}
            {todo.dueDate && (
              <Badge
                className={cn(
                  overdue
                    ? "bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"
                    : daysUntil !== null && daysUntil <= 3
                    ? "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400"
                )}
              >
                <Calendar size={10} />
                {overdue
                  ? `${Math.abs(daysUntil!)} gün geçti`
                  : daysUntil === 0
                  ? "Bugün!"
                  : daysUntil === 1
                  ? "Yarın"
                  : formatDate(todo.dueDate)}
              </Badge>
            )}
          </div>

          {/* Açıklama & Etiketler — genişletilebilir */}
          {(todo.description || todo.tags.length > 0) && (
            <div className="mt-2">
              <button
                onClick={() => setIsExpanded((prev) => !prev)}
                className="
                  flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500
                  hover:text-slate-600 dark:hover:text-slate-300
                  transition-colors duration-200
                "
              >
                {isExpanded ? (
                  <ChevronUp size={12} />
                ) : (
                  <ChevronDown size={12} />
                )}
                {isExpanded ? "Gizle" : "Detaylar"}
              </button>

              {isExpanded && (
                <div className="mt-2 space-y-2 animate-slide-down">
                  {todo.description && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {todo.description}
                    </p>
                  )}
                  {todo.tags.length > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <Tag size={10} className="text-slate-400" />
                      {todo.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-indigo-500 dark:text-indigo-400"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Edit & Delete — her zaman görünür (hover bağımsız) */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => onEdit(todo)}
            className="
              p-1.5 rounded-lg
              text-slate-300 dark:text-slate-600 hover:text-indigo-600 dark:hover:text-indigo-400
              hover:bg-indigo-50 dark:hover:bg-indigo-900/30
              transition-all duration-200
            "
            aria-label="Düzenle"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={handleDelete}
            className="
              p-1.5 rounded-lg
              text-slate-300 dark:text-slate-600 hover:text-rose-500 dark:hover:text-rose-400
              hover:bg-rose-50 dark:hover:bg-rose-900/30
              transition-all duration-200
            "
            aria-label="Sil"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
});

export default TodoCard;
