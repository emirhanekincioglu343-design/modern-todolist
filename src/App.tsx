// ============================================================
// ROOT: App.tsx
//
// Ana uygulama bileşeni
// State lifting, modal yönetimi, layout düzeni
//
// Öğretici Notlar:
// - State lifting: edit state burada tutuluyor (Todo | null)
// - Conditional rendering: modal açık/kapalı
// - Provider sarmalama düzeni
// ============================================================

import React, { useState } from "react";
import { ListTodo, CheckCircle2, Clock, AlertTriangle } from "lucide-react";
import { ThemeProvider } from "./context/ThemeContext";
import { TodoProvider, useTodos } from "./context/TodoContext";
import Header from "./components/layout/Header";
import TodoList from "./components/todo/TodoList";
import TodoFilters from "./components/todo/TodoFilters";
import TodoForm from "./components/todo/TodoForm";
import Modal from "./components/ui/Modal";
import StatsCard from "./components/ui/StatsCard";
import type { Todo, CreateTodoInput, UpdateTodoInput } from "./types/todo";

// ─── Ana içerik — Context'e erişmesi gerekiyor ────────────────────
function AppContent() {
  const { addTodo, updateTodo, stats } = useTodos();

  /**
   * Modal state yönetimi
   * editingTodo: null ise "yeni ekle", dolu ise "düzenle" modu
   *
   * Bu "state lifting" pattern'inin klasik bir örneği:
   * Hangi todo düzenleniyor? Bu bilgiyi modal ve form paylaşıyor.
   */
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const handleOpenAdd = () => {
    setEditingTodo(null); // Yeni ekleme modu
    setIsModalOpen(true);
  };

  const handleOpenEdit = (todo: Todo) => {
    setEditingTodo(todo); // Düzenleme modu
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTodo(null);
  };

  const handleFormSubmit = (data: CreateTodoInput) => {
    if (editingTodo) {
      // Düzenleme: id ve createdAt hariç güncelle
      const updateData: UpdateTodoInput = { ...data };
      updateTodo(editingTodo.id, updateData);
    } else {
      // Yeni ekleme
      addTodo(data);
    }
    handleCloseModal();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <Header onAddClick={handleOpenAdd} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* ─── İstatistik Kartları ──────────────────────────────── */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8" aria-label="İstatistikler">
          <StatsCard
            title="Toplam"
            value={stats.total}
            icon={ListTodo}
            color="indigo"
            description="Tüm görevler"
          />
          <StatsCard
            title="Tamamlanan"
            value={stats.completed}
            icon={CheckCircle2}
            color="emerald"
            description={stats.total > 0 ? `%${Math.round((stats.completed / stats.total) * 100)}` : "-"}
          />
          <StatsCard
            title="Aktif"
            value={stats.active}
            icon={Clock}
            color="amber"
            description="Bekleyen görev"
          />
          <StatsCard
            title="Yüksek Öncelik"
            value={stats.highPriority}
            icon={AlertTriangle}
            color="rose"
            description="Acil görev"
          />
        </section>

        {/* ─── Ana Layout ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          {/* Sol: Filtreler */}
          <aside>
            <TodoFilters />
          </aside>

          {/* Sağ: Todo Listesi */}
          <section>
            <TodoList onEdit={handleOpenEdit} />
          </section>
        </div>
      </main>

      {/* ─── Modal ───────────────────────────────────────────── */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTodo ? "Görevi Düzenle" : "Yeni Görev Ekle"}
        size="md"
      >
        <TodoForm
          onSubmit={handleFormSubmit}
          onCancel={handleCloseModal}
          initialData={editingTodo ?? undefined}
          isEditing={!!editingTodo}
        />
      </Modal>
    </div>
  );
}

// ─── Root Component — Provider'ları sarmal ─────────────────────────
/**
 * Provider sarmalama sırası önemli!
 * ThemeProvider en dışta çünkü TodoProvider da tema kullanabilir
 */
function App() {
  return (
    <ThemeProvider>
      <TodoProvider>
        <AppContent />
      </TodoProvider>
    </ThemeProvider>
  );
}

export default App;
