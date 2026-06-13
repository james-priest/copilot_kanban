'use client';

import { useState } from 'react';

interface ColumnHeaderProps {
  title: string;
  onRename?: (newTitle: string) => void;
}

export function ColumnHeader({ title, onRename }: ColumnHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(title);

  const handleSave = () => {
    if (editValue.trim() && editValue !== title) {
      onRename?.(editValue.trim());
    } else {
      setEditValue(title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditValue(title);
      setIsEditing(false);
    }
  };

  if (isEditing) {
    return (
      <div className="mb-4">
        <input
          data-testid="column-rename-input"
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          autoFocus
          className="w-full px-2 py-1 text-lg font-bold text-navy-dark border-b-2 border-accent-yellow bg-transparent focus:outline-none"
        />
      </div>
    );
  }

  return (
    <div
      onClick={() => setIsEditing(true)}
      className="mb-4 cursor-pointer group"
    >
      <h2 className="text-lg font-bold text-navy-dark pb-2 border-b-2 border-accent-yellow group-hover:opacity-80 transition-opacity">
        {title}
      </h2>
    </div>
  );
}
