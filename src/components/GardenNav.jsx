import React from 'react';
import {
  Sparkles,
  Flower2,
  Smile,
  Wand2,
  Gift,
  CloudSun,
} from 'lucide-react';

const PAGES = [
  { id: 'hello', label: 'hello', icon: Sparkles },
  { id: 'garden', label: 'garden', icon: Flower2 },
  { id: 'silly', label: 'silly', icon: Smile },
  { id: 'machine', label: 'machine', icon: Wand2 },
  { id: 'gifts', label: 'gifts', icon: Gift },
  { id: 'break', label: 'break', icon: CloudSun },
];

export default function GardenNav({ currentPage, onNavigate }) {
  return (
    <nav className="garden-nav" aria-label="Garden navigation">
      {PAGES.map((page) => {
        const Icon = page.icon;
        const isActive = currentPage === page.id;
        return (
          <button
            key={page.id}
            type="button"
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => onNavigate(page.id)}
            aria-current={isActive ? 'page' : undefined}
            title={page.label}
          >
            <Icon size={18} />
            <span className="nav-label">{page.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
