// ============================================================
// COMPONENT: Header
// Üst navigasyon çubuğu
// ============================================================

import React from "react";
import { CheckSquare, Plus } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import Button from "../ui/Button";

interface HeaderProps {
  onAddClick: () => void;
}

function Header({ onAddClick }: HeaderProps) {
  return (
    <header
      className="
        sticky top-0 z-40
        bg-white/80 dark:bg-slate-900/80
        backdrop-blur-md
        border-b border-slate-200 dark:border-slate-700
        transition-colors duration-300
      "
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
            <CheckSquare size={16} className="text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-800 dark:text-white leading-none">
              TaskFlow
            </h1>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Görev Yöneticisi
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button
            onClick={onAddClick}
            leftIcon={<Plus size={16} />}
            size="sm"
          >
            Yeni Görev
          </Button>
        </div>
      </div>
    </header>
  );
}

export default Header;
