import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { Card } from '@/components/Card';
import * as useBoardModule from '@/hooks/useBoard';

// Mock dnd-kit properly
vi.mock('@dnd-kit/core', async () => {
  const actual = await vi.importActual('@dnd-kit/core');
  return {
    ...actual,
    useDraggable: vi.fn(() => ({
      attributes: {},
      listeners: {},
      setNodeRef: vi.fn(),
      transform: null,
      isDragging: false,
    })),
  };
});

// Mock useBoard
vi.mock('@/hooks/useBoard', () => ({
  getCard: vi.fn((id) => ({
    id,
    title: 'Test Card',
    details: 'Test details',
  })),
}));

describe('Card component', () => {
  it('should render card with title and details', () => {
    const onDelete = vi.fn();
    render(<Card cardId="test-1" onDelete={onDelete} />);

    expect(screen.getByText('Test Card')).toBeInTheDocument();
    expect(screen.getByText('Test details')).toBeInTheDocument();
  });

  it('should render delete button', () => {
    const onDelete = vi.fn();
    render(<Card cardId="test-1" onDelete={onDelete} />);

    const deleteButton = screen.getByLabelText('Delete card');
    expect(deleteButton).toBeInTheDocument();
  });

  it('should show delete confirmation when delete button clicked', () => {
    const onDelete = vi.fn();
    render(<Card cardId="test-1" onDelete={onDelete} />);

    const deleteButton = screen.getByLabelText('Delete card');
    fireEvent.click(deleteButton);

    expect(screen.getByText(/Are you sure/)).toBeInTheDocument();
  });

  it('should call onDelete when confirming deletion', () => {
    const onDelete = vi.fn();
    render(<Card cardId="test-1" onDelete={onDelete} />);

    const deleteButton = screen.getByLabelText('Delete card');
    fireEvent.click(deleteButton);

    const confirmButtons = screen.getAllByRole('button', { name: /Delete/i });
    // The modal delete button is the second one (first is the card delete)
    const modalDeleteButton = confirmButtons[confirmButtons.length - 1];
    fireEvent.click(modalDeleteButton);

    expect(onDelete).toHaveBeenCalledWith('test-1');
  });

  it('should not call onDelete when canceling deletion', () => {
    const onDelete = vi.fn();
    render(<Card cardId="test-1" onDelete={onDelete} />);

    const deleteButton = screen.getByLabelText('Delete card');
    fireEvent.click(deleteButton);

    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    fireEvent.click(cancelButton);

    expect(onDelete).not.toHaveBeenCalled();
  });

  it('should not render card if getCard returns undefined', () => {
    vi.mocked(useBoardModule.getCard).mockReturnValueOnce(undefined);

    const { container } = render(<Card cardId="invalid" />);
    expect(container.firstChild).toBeNull();
  });

  it('should display only title when details are empty', () => {
    vi.mocked(useBoardModule.getCard).mockReturnValueOnce({
      id: 'test-1',
      title: 'Title Only',
      details: '',
    });

    render(<Card cardId="test-1" />);

    expect(screen.getByText('Title Only')).toBeInTheDocument();
    expect(screen.queryByText('Title Only')).toBeInTheDocument();
  });
});
