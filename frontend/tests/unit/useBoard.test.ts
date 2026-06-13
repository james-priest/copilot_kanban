import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useBoard, getCard, getAllCards } from '@/hooks/useBoard';

describe('useBoard store', () => {
  describe('initial state', () => {
    it('should load dummy board with 5 columns', () => {
      const { result } = renderHook(() => useBoard());
      expect(result.current.board.columns).toHaveLength(5);
    });

    it('should have correct column titles', () => {
      const { result } = renderHook(() => useBoard());
      const titles = result.current.board.columns.map((col) => col.title);
      expect(titles).toContain('To Do');
      expect(titles).toContain('In Progress');
      expect(titles).toContain('Review');
      expect(titles).toContain('Testing');
      expect(titles).toContain('Done');
    });

    it('should load dummy cards', () => {
      const { result } = renderHook(() => useBoard());
      const allCardIds = result.current.board.columns.reduce(
        (acc, col) => acc + col.cardIds.length,
        0,
      );
      expect(allCardIds).toBeGreaterThan(0);
    });
  });

  describe('addCard', () => {
    it('should add a card to a column', () => {
      const { result } = renderHook(() => useBoard());
      const column = result.current.board.columns[0];
      const initialLength = column.cardIds.length;

      act(() => {
        result.current.addCard(column.id, 'New Task', 'Task details');
      });

      expect(result.current.board.columns[0].cardIds).toHaveLength(
        initialLength + 1,
      );
    });

    it('should create card with provided title and details', () => {
      const { result } = renderHook(() => useBoard());
      const column = result.current.board.columns[0];

      act(() => {
        result.current.addCard(column.id, 'Test Card', 'Test details');
      });

      const newCardId =
        result.current.board.columns[0].cardIds[
          result.current.board.columns[0].cardIds.length - 1
        ];
      const card = getCard(newCardId);

      expect(card?.title).toBe('Test Card');
      expect(card?.details).toBe('Test details');
    });

    it('should work with empty details', () => {
      const { result } = renderHook(() => useBoard());
      const column = result.current.board.columns[0];

      act(() => {
        result.current.addCard(column.id, 'Card without details', '');
      });

      const newCardId =
        result.current.board.columns[0].cardIds[
          result.current.board.columns[0].cardIds.length - 1
        ];
      const card = getCard(newCardId);

      expect(card?.title).toBe('Card without details');
      expect(card?.details).toBe('');
    });
  });

  describe('deleteCard', () => {
    it('should remove card from board', () => {
      const { result } = renderHook(() => useBoard());
      // Find a column with cards
      const columnWithCards = result.current.board.columns.find(
        (col) => col.cardIds.length > 0,
      );

      if (!columnWithCards) {
        return; // Skip if no cards
      }

      const cardToDelete = columnWithCards.cardIds[0];
      const initialLength = columnWithCards.cardIds.length;

      act(() => {
        result.current.deleteCard(cardToDelete);
      });

      const updatedColumn = result.current.board.columns.find(
        (col) => col.id === columnWithCards.id,
      );
      expect(updatedColumn?.cardIds).toHaveLength(initialLength - 1);
      expect(updatedColumn?.cardIds).not.toContain(cardToDelete);
    });

    it('should not affect other columns when deleting card', () => {
      const { result } = renderHook(() => useBoard());
      const col0 = result.current.board.columns[0];
      const col1 = result.current.board.columns[1];

      if (col0.cardIds.length === 0) {
        return; // Skip if no cards to delete
      }

      const col1InitialLength = col1.cardIds.length;
      const cardToDelete = col0.cardIds[0];

      act(() => {
        result.current.deleteCard(cardToDelete);
      });

      expect(result.current.board.columns[1].cardIds).toHaveLength(
        col1InitialLength,
      );
    });

    it('should handle deleting non-existent card gracefully', () => {
      const { result } = renderHook(() => useBoard());
      const columnLengths = result.current.board.columns.map(
        (col) => col.cardIds.length,
      );

      act(() => {
        result.current.deleteCard('non-existent-id');
      });

      // Should not change board state
      result.current.board.columns.forEach((col, idx) => {
        expect(col.cardIds).toHaveLength(columnLengths[idx]);
      });
    });
  });

  describe('renameColumn', () => {
    it('should update column title', () => {
      const { result } = renderHook(() => useBoard());
      const column = result.current.board.columns[0];

      act(() => {
        result.current.renameColumn(column.id, 'New Title');
      });

      expect(result.current.board.columns[0].title).toBe('New Title');
    });

    it('should not affect other columns when renaming', () => {
      const { result } = renderHook(() => useBoard());
      const originalTitle = result.current.board.columns[1].title;

      act(() => {
        result.current.renameColumn(
          result.current.board.columns[0].id,
          'New Title',
        );
      });

      expect(result.current.board.columns[1].title).toBe(originalTitle);
    });

    it('should handle renaming to same value', () => {
      const { result } = renderHook(() => useBoard());
      const column = result.current.board.columns[0];
      const originalTitle = column.title;

      act(() => {
        result.current.renameColumn(column.id, originalTitle);
      });

      expect(result.current.board.columns[0].title).toBe(originalTitle);
    });
  });

  describe('moveCard', () => {
    it('should move card to different column', () => {
      const { result } = renderHook(() => useBoard());
      const sourceCol = result.current.board.columns[0];
      const targetCol = result.current.board.columns[1];

      if (sourceCol.cardIds.length === 0) {
        return; // Skip if no cards
      }

      const cardToMove = sourceCol.cardIds[0];

      act(() => {
        result.current.moveCard(cardToMove, sourceCol.id, targetCol.id, 0);
      });

      const updatedSourceCol = result.current.board.columns.find(
        (col) => col.id === sourceCol.id,
      );
      const updatedTargetCol = result.current.board.columns.find(
        (col) => col.id === targetCol.id,
      );

      expect(updatedSourceCol?.cardIds).not.toContain(cardToMove);
      expect(updatedTargetCol?.cardIds).toContain(cardToMove);
    });

    it('should reorder card within same column', () => {
      const { result } = renderHook(() => useBoard());
      const column = result.current.board.columns[0];

      if (column.cardIds.length < 2) {
        return; // Skip if not enough cards
      }

      const cardToMove = column.cardIds[1];
      const initialOrder = [...column.cardIds];

      act(() => {
        result.current.moveCard(cardToMove, column.id, column.id, 0);
      });

      const updatedCol = result.current.board.columns.find(
        (col) => col.id === column.id,
      );
      const newOrder = updatedCol?.cardIds || [];

      // Verify card was moved and order changed
      expect(newOrder).toContain(cardToMove);
      expect(newOrder).not.toEqual(initialOrder);
      // Card should be at position 0 after moving to index 0
      if (newOrder.length > 0) {
        expect(newOrder[0]).toBe(cardToMove);
      }
    });

    it('should handle moving to specific index', () => {
      const { result } = renderHook(() => useBoard());
      const column = result.current.board.columns[0];

      if (column.cardIds.length < 2) {
        return;
      }

      const cardToMove = column.cardIds[0];

      act(() => {
        result.current.moveCard(
          cardToMove,
          column.id,
          column.id,
          column.cardIds.length - 1,
        );
      });

      const updatedCol = result.current.board.columns.find(
        (col) => col.id === column.id,
      );
      const newOrder = updatedCol?.cardIds || [];

      expect(newOrder[newOrder.length - 1]).toBe(cardToMove);
    });
  });

  describe('getCard helper', () => {
    it('should retrieve card by ID', () => {
      const { result } = renderHook(() => useBoard());
      const column = result.current.board.columns[0];

      if (column.cardIds.length === 0) {
        return; // Skip if no cards
      }

      const cardId = column.cardIds[0];
      const card = getCard(cardId);

      expect(card).toBeDefined();
      expect(card?.id).toBe(cardId);
    });

    it('should return undefined for non-existent card', () => {
      const card = getCard('non-existent-id');
      expect(card).toBeUndefined();
    });
  });

  describe('getAllCards helper', () => {
    it('should return all cards in board', () => {
      const { result } = renderHook(() => useBoard());
      const allCards = getAllCards();

      const expectedMinCount = result.current.board.columns.reduce(
        (acc, col) => acc + col.cardIds.length,
        0,
      );

      // getAllCards returns an object, so convert to array
      const cardArray = Object.values(allCards);
      // Should have at least as many cards as in the board
      expect(cardArray.length).toBeGreaterThanOrEqual(expectedMinCount);
    });

    it('should return cards with correct structure', () => {
      const allCards = getAllCards();
      const cardArray = Object.values(allCards);

      if (cardArray.length > 0) {
        const card = cardArray[0];
        expect(card).toHaveProperty('id');
        expect(card).toHaveProperty('title');
        expect(card).toHaveProperty('details');
      }
    });
  });
});
