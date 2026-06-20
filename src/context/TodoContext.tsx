// ============================================================
// CONTEXT: TodoContext
//
// Tüm todo state yönetimi burada merkezi olarak yapılır.
// CRUD operasyonları (Create, Read, Update, Delete) ve filtreleme.
//
// Öğretici Notlar:
// - useReducer: karmaşık state için useState alternatifi
// - useMemo: hesaplanan değerleri cache'ler (filtrelenmiş listeler)
// - useCallback: fonksiyon referanslarını stabil tutar
// - Immer yerine spread operator ile immutable update
// ============================================================

import React, {
  createContext,
  useContext,
  useReducer,
  useMemo,
  useCallback,
  useEffect,
} from "react";
import type { ReactNode } from "react"; // Sadece tip — import type kullan
import type {
  Todo,
  CreateTodoInput,
  UpdateTodoInput,
  FilterOptions,
  TodoStats,
  Priority,
  Category,
} from "../types/todo";
import useLocalStorage from "../hooks/useLocalStorage";
import { generateId } from "../utils/helpers";

// ─── Action Types ─────────────────────────────────────────────────
/**
 * Discriminated Union — TypeScript'in güçlü bir özelliği
 * Her action'ın type'ına göre payload tipi otomatik belirlenir
 */
type TodoAction =
  | { type: "ADD_TODO"; payload: Todo }
  | { type: "UPDATE_TODO"; payload: { id: string; data: UpdateTodoInput } }
  | { type: "DELETE_TODO"; payload: string }
  | { type: "TOGGLE_TODO"; payload: string }
  | { type: "SET_TODOS"; payload: Todo[] }
  | { type: "CLEAR_COMPLETED" };

// ─── State Shape ───────────────────────────────────────────────────
interface TodoState {
  todos: Todo[];
}

// ─── Reducer ───────────────────────────────────────────────────────
/**
 * Pure function — aynı input her zaman aynı output'u verir
 * State'i doğrudan mutate etme! Her zaman yeni nesne döndür.
 */
function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case "SET_TODOS":
      return { todos: action.payload };

    case "ADD_TODO":
      // Spread operator ile immutable güncelleme
      return { todos: [action.payload, ...state.todos] };

    case "UPDATE_TODO":
      return {
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, ...action.payload.data } // Sadece değişen alanları güncelle
            : todo
        ),
      };

    case "DELETE_TODO":
      return {
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case "TOGGLE_TODO":
      return {
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };

    case "CLEAR_COMPLETED":
      return {
        todos: state.todos.filter((todo) => !todo.completed),
      };

    default:
      // TypeScript exhaustiveness check — tüm case'ler handle edildi mi?
      return state;
  }
}

// ─── Context Type ──────────────────────────────────────────────────
interface TodoContextType {
  todos: Todo[];
  filteredTodos: Todo[];
  stats: TodoStats;
  filters: FilterOptions;
  addTodo: (input: CreateTodoInput) => void;
  updateTodo: (id: string, data: UpdateTodoInput) => void;
  deleteTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  clearCompleted: () => void;
  setFilters: (filters: Partial<FilterOptions>) => void;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

// ─── Örnek Veriler ─────────────────────────────────────────────────
const SAMPLE_TODOS: Todo[] = [
  {
    id: "sample-1",
    title: "React Context API'yi öğren",
    description: "ThemeContext ve TodoContext nasıl çalışıyor incele",
    completed: true,
    priority: "high",
    category: "education",
    createdAt: new Date("2024-01-10"),
    dueDate: "2024-01-15",
    tags: ["react", "javascript"],
  },
  {
    id: "sample-2",
    title: "Proje toplantısı için sunum hazırla",
    description: "Q1 hedefleri ve sprint planlaması için slide deck",
    completed: false,
    priority: "high",
    category: "work",
    createdAt: new Date("2024-01-12"),
    dueDate: "2024-01-20",
    tags: ["meeting", "presentation"],
  },
  {
    id: "sample-3",
    title: "Haftalık market alışverişi",
    description: "Süt, ekmek, sebze ve meyve",
    completed: false,
    priority: "medium",
    category: "shopping",
    createdAt: new Date("2024-01-13"),
    dueDate: null,
    tags: ["grocery"],
  },
  {
    id: "sample-4",
    title: "TypeScript generics çalış",
    description: "Generic functions, interfaces ve utility types",
    completed: false,
    priority: "medium",
    category: "education",
    createdAt: new Date("2024-01-14"),
    dueDate: "2024-01-25",
    tags: ["typescript", "learning"],
  },
  {
    id: "sample-5",
    title: "30 dakika yürüyüş",
    description: "Sabah erken kalkıp parkta yürü",
    completed: true,
    priority: "low",
    category: "health",
    createdAt: new Date("2024-01-14"),
    dueDate: null,
    tags: ["exercise", "wellness"],
  },
];

// ─── Default Filter State ──────────────────────────────────────────
const DEFAULT_FILTERS: FilterOptions = {
  status: "all",
  priority: "all",
  category: "all",
  searchQuery: "",
};

// ─── Provider ──────────────────────────────────────────────────────
export function TodoProvider({ children }: { children: ReactNode }) {
  const [savedTodos, setSavedTodos] = useLocalStorage<Todo[]>(
    "todo-list",
    SAMPLE_TODOS
  );

  const [state, dispatch] = useReducer(todoReducer, {
    todos: savedTodos,
  });

  const [filters, setFiltersState] = useLocalStorage<FilterOptions>(
    "todo-filters",
    DEFAULT_FILTERS
  );

  // State değişince localStorage'ı güncelle
  useEffect(() => {
    setSavedTodos(state.todos);
  }, [state.todos]);

  // ─── Actions ────────────────────────────────────────────────────
  const addTodo = useCallback((input: CreateTodoInput) => {
    const newTodo: Todo = {
      ...input,
      id: generateId(),
      createdAt: new Date(),
    };
    dispatch({ type: "ADD_TODO", payload: newTodo });
  }, []);

  const updateTodo = useCallback((id: string, data: UpdateTodoInput) => {
    dispatch({ type: "UPDATE_TODO", payload: { id, data } });
  }, []);

  const deleteTodo = useCallback((id: string) => {
    dispatch({ type: "DELETE_TODO", payload: id });
  }, []);

  const toggleTodo = useCallback((id: string) => {
    dispatch({ type: "TOGGLE_TODO", payload: id });
  }, []);

  const clearCompleted = useCallback(() => {
    dispatch({ type: "CLEAR_COMPLETED" });
  }, []);

  const setFilters = useCallback((newFilters: Partial<FilterOptions>) => {
    setFiltersState((prev) => ({ ...prev, ...newFilters }));
  }, []);

  // ─── Computed Values (useMemo) ──────────────────────────────────
  /**
   * useMemo: filteredTodos sadece todos veya filters değişince yeniden hesaplanır.
   * Her render'da hesaplama yapmaktan kaçınır — performans optimizasyonu!
   */
  const filteredTodos = useMemo(() => {
    return state.todos.filter((todo) => {
      // Status filtresi
      if (filters.status === "active" && todo.completed) return false;
      if (filters.status === "completed" && !todo.completed) return false;

      // Priority filtresi
      if (filters.priority !== "all" && todo.priority !== filters.priority)
        return false;

      // Category filtresi
      if (filters.category !== "all" && todo.category !== filters.category)
        return false;

      // Arama filtresi — case-insensitive (büyük/küçük harf fark etmez)
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesTitle = todo.title.toLowerCase().includes(query);
        const matchesDesc = todo.description.toLowerCase().includes(query);
        const matchesTags = todo.tags.some((tag) =>
          tag.toLowerCase().includes(query)
        );
        if (!matchesTitle && !matchesDesc && !matchesTags) return false;
      }

      return true;
    });
  }, [state.todos, filters]);

  /**
   * İstatistikler de useMemo ile optimize edilir
   */
  const stats: TodoStats = useMemo(
    () => ({
      total: state.todos.length,
      completed: state.todos.filter((t) => t.completed).length,
      active: state.todos.filter((t) => !t.completed).length,
      highPriority: state.todos.filter(
        (t) => t.priority === "high" && !t.completed
      ).length,
    }),
    [state.todos]
  );

  const value: TodoContextType = {
    todos: state.todos,
    filteredTodos,
    stats,
    filters,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    setFilters,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

// ─── Custom Hook ───────────────────────────────────────────────────
export function useTodos(): TodoContextType {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error("useTodos, TodoProvider içinde kullanılmalıdır!");
  }
  return context;
}
