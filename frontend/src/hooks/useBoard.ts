'use client';

import { create } from 'zustand';
import { BoardState, Card, Column } from '@/types';
import { dummyBoard, dummyCards } from '@/data/dummyBoard';

// Initialize cards map from dummy data
const initialCardsMap: Record<string, Card> = dummyCards;

export const useBoard = create<BoardState>((set) => ({
  board: dummyBoard,

  addCard: (columnId: string, title: string, details: string) => {
    set((state) => {
      const newCardId = `card-${Date.now()}`;
      const newCard: Card = {
        id: newCardId,
        title,
        details,
      };

      // Add card to the map
      initialCardsMap[newCardId] = newCard;

      // Update column to include new card
      const updatedColumns = state.board.columns.map((col) =>
        col.id === columnId
          ? { ...col, cardIds: [...col.cardIds, newCardId] }
          : col,
      );

      return {
        board: {
          ...state.board,
          columns: updatedColumns,
        },
      };
    });
  },

  deleteCard: (cardId: string) => {
    set((state) => {
      // Remove card from map
      delete initialCardsMap[cardId];

      // Remove cardId from all columns
      const updatedColumns = state.board.columns.map((col) => ({
        ...col,
        cardIds: col.cardIds.filter((id) => id !== cardId),
      }));

      return {
        board: {
          ...state.board,
          columns: updatedColumns,
        },
      };
    });
  },

  renameColumn: (columnId: string, newTitle: string) => {
    set((state) => {
      const updatedColumns = state.board.columns.map((col) =>
        col.id === columnId ? { ...col, title: newTitle } : col,
      );

      return {
        board: {
          ...state.board,
          columns: updatedColumns,
        },
      };
    });
  },

  moveCard: (
    cardId: string,
    sourceColumnId: string,
    targetColumnId: string,
    targetIndex: number,
  ) => {
    set((state) => {
      const updatedColumns = state.board.columns.map((col) => {
        // Handle same column move
        if (sourceColumnId === targetColumnId && col.id === sourceColumnId) {
          const newCardIds = col.cardIds.filter((id) => id !== cardId);
          newCardIds.splice(targetIndex, 0, cardId);
          return {
            ...col,
            cardIds: newCardIds,
          };
        }

        // Remove from source column
        if (col.id === sourceColumnId) {
          return {
            ...col,
            cardIds: col.cardIds.filter((id) => id !== cardId),
          };
        }

        // Add to target column at specific index
        if (col.id === targetColumnId) {
          const newCardIds = [...col.cardIds];
          newCardIds.splice(targetIndex, 0, cardId);
          return {
            ...col,
            cardIds: newCardIds,
          };
        }

        return col;
      });

      return {
        board: {
          ...state.board,
          columns: updatedColumns,
        },
      };
    });
  },
}));

// Helper function to get card by ID
export const getCard = (cardId: string): Card | undefined => {
  return initialCardsMap[cardId];
};

// Helper to get all cards
export const getAllCards = (): Record<string, Card> => {
  return initialCardsMap;
};
