'use client';

import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useBoard } from '@/hooks/useBoard';
import { Column } from './Column';
import { useState } from 'react';

export function Board() {
  const { board, renameColumn, deleteCard, addCard, moveCard } = useBoard();
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = (event: DragOverEvent) => {
    // Preview position during drag
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    // Extract IDs - format is "type-id"
    const [activeType, ...activeParts] = activeId.split('-');
    const [overType, ...overParts] = overId.split('-');
    const actualActiveId = activeParts.join('-');
    const actualOverId = overParts.join('-');

    // If dragging a card
    if (activeType === 'card') {
      // Find source column
      const sourceColumn = board.columns.find((col) =>
        col.cardIds.includes(actualActiveId),
      );

      if (!sourceColumn) return;

      if (overType === 'col') {
        // Dropping on a column
        const targetColumn = board.columns.find(
          (col) => col.id === actualOverId,
        );
        if (targetColumn) {
          const targetIndex = targetColumn.cardIds.length;
          moveCard(
            actualActiveId,
            sourceColumn.id,
            targetColumn.id,
            targetIndex,
          );
        }
      } else if (overType === 'card') {
        // Dropping on another card
        const targetColumn = board.columns.find((col) =>
          col.cardIds.includes(actualOverId),
        );
        if (targetColumn) {
          const targetIndex = targetColumn.cardIds.indexOf(actualOverId);
          moveCard(
            actualActiveId,
            sourceColumn.id,
            targetColumn.id,
            targetIndex,
          );
        }
      }
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="p-6 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <h1 className="text-3xl font-bold text-navy-dark mb-8">Kanban Board</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {board.columns.map((column) => (
            <Column
              key={column.id}
              column={column}
              isOverlay={false}
              onRenameColumn={renameColumn}
              onDeleteCard={deleteCard}
              onAddCard={addCard}
            />
          ))}
        </div>
      </div>
    </DndContext>
  );
}
