'use client';

import { useDroppable } from '@dnd-kit/core';
import { useState } from 'react';
import { Column as ColumnType } from '@/types';
import { Card } from './Card';
import { ColumnHeader } from './ColumnHeader';
import { AddCardForm } from './AddCardForm';

interface ColumnProps {
  column: ColumnType;
  isOverlay?: boolean;
  onRenameColumn?: (columnId: string, newTitle: string) => void;
  onDeleteCard?: (cardId: string) => void;
  onAddCard?: (columnId: string, title: string, details: string) => void;
}

export function Column({
  column,
  isOverlay = false,
  onRenameColumn,
  onDeleteCard,
  onAddCard,
}: ColumnProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const { setNodeRef, isOver } = useDroppable({
    id: `col-${column.id}`,
    data: { type: 'Column', columnId: column.id },
  });

  const handleAddCard = (title: string, details: string) => {
    onAddCard?.(column.id, title, details);
    setShowAddForm(false);
  };

  return (
    <div
      data-testid="column"
      ref={setNodeRef}
      className={`rounded-lg p-4 min-h-96 flex flex-col w-full transition-colors ${
        isOver ? 'bg-blue-50 border-2 border-primary-blue' : 'bg-gray-50'
      }`}
    >
      <ColumnHeader
        title={column.title}
        onRename={(newTitle) => onRenameColumn?.(column.id, newTitle)}
      />

      <div
        className={`flex-1 overflow-y-auto mb-4 rounded ${
          isOver ? 'ring-2 ring-primary-blue ring-opacity-50' : ''
        }`}
      >
        {showAddForm && (
          <AddCardForm
            columnId={column.id}
            onAdd={handleAddCard}
            onCancel={() => setShowAddForm(false)}
          />
        )}

        {column.cardIds.length === 0 && !showAddForm ? (
          <div className="text-center py-8 text-text-gray text-sm">
            No cards yet
          </div>
        ) : (
          column.cardIds.map((cardId) => (
            <Card key={cardId} cardId={cardId} onDelete={onDeleteCard} />
          ))
        )}
      </div>

      {!showAddForm && (
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full py-2 px-4 bg-secondary-purple hover:bg-opacity-90 text-white rounded font-medium text-sm transition-all"
        >
          + Add Card
        </button>
      )}
    </div>
  );
}
