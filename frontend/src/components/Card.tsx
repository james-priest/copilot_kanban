'use client';

import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useState } from 'react';
import { Card as CardType } from '@/types';
import { getCard } from '@/hooks/useBoard';
import { DeleteConfirmation } from './DeleteConfirmation';

interface CardProps {
  cardId: string;
  onDelete?: (cardId: string) => void;
}

export function Card({ cardId, onDelete }: CardProps) {
  const card = getCard(cardId);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: `card-${cardId}`,
      data: { type: 'Card', cardId },
    });

  if (!card) {
    return null;
  }

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    setShowDeleteConfirm(false);
    onDelete?.(cardId);
  };

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        className={`rounded-lg shadow p-4 mb-3 border-l-4 border-accent-yellow transition-all cursor-grab active:cursor-grabbing ${
          isDragging ? 'opacity-50 shadow-lg' : 'bg-white hover:shadow-md'
        }`}
      >
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-navy-dark text-sm mb-1 break-words">
              {card.title}
            </h3>
            {card.details && (
              <p className="text-text-gray text-xs break-words">
                {card.details}
              </p>
            )}
          </div>
          {onDelete && (
            <button
              onClick={handleDeleteClick}
              className="flex-shrink-0 text-text-gray hover:text-secondary-purple transition-colors text-xs font-medium"
              aria-label="Delete card"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {showDeleteConfirm && (
        <DeleteConfirmation
          title="Delete Card"
          message={`Are you sure you want to delete "${card.title}"?`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setShowDeleteConfirm(false)}
        />
      )}
    </>
  );
}
