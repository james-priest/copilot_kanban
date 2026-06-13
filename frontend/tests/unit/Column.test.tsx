import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Column } from '@/components/Column';
import { Column as ColumnType } from '@/types';
import * as useBoardModule from '@/hooks/useBoard';

// Mock dnd-kit properly
vi.mock('@dnd-kit/core', async () => {
  const actual = await vi.importActual('@dnd-kit/core');
  return {
    ...actual,
    useDroppable: vi.fn(() => ({
      setNodeRef: vi.fn(),
      isOver: false,
    })),
    useDraggable: vi.fn(() => ({
      attributes: {},
      listeners: {},
      setNodeRef: vi.fn(),
      transform: null,
      isDragging: false,
    })),
  };
});

vi.mock('@/hooks/useBoard', () => ({
  getCard: vi.fn((id) => ({
    id,
    title: 'Test Card',
    details: 'Test details',
  })),
}));

const mockColumn: ColumnType = {
  id: 'col-1',
  title: 'To Do',
  cardIds: ['card-1', 'card-2'],
};

describe('Column component', () => {
  it('should render column with title', () => {
    render(
      <Column
        column={mockColumn}
        onRenameColumn={vi.fn()}
        onDeleteCard={vi.fn()}
        onAddCard={vi.fn()}
      />,
    );

    expect(screen.getByText('To Do')).toBeInTheDocument();
  });

  it('should render Add Card button', () => {
    render(
      <Column
        column={mockColumn}
        onRenameColumn={vi.fn()}
        onDeleteCard={vi.fn()}
        onAddCard={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('button', { name: /Add Card/i }),
    ).toBeInTheDocument();
  });

  it('should show add card form when Add Card button clicked', async () => {
    render(
      <Column
        column={mockColumn}
        onRenameColumn={vi.fn()}
        onDeleteCard={vi.fn()}
        onAddCard={vi.fn()}
      />,
    );

    const addButton = screen.getByRole('button', { name: /Add Card/i });
    fireEvent.click(addButton);

    expect(screen.getByPlaceholderText('Card title')).toBeInTheDocument();
  });

  it('should call onAddCard when form is submitted', async () => {
    const onAddCard = vi.fn();
    render(
      <Column
        column={mockColumn}
        onRenameColumn={vi.fn()}
        onDeleteCard={vi.fn()}
        onAddCard={onAddCard}
      />,
    );

    const addButton = screen.getByRole('button', { name: /Add Card/i });
    fireEvent.click(addButton);

    const titleInput = screen.getByPlaceholderText('Card title');
    await userEvent.type(titleInput, 'New Task');

    const submitButton = screen.getByRole('button', { name: /^Add$/i });
    fireEvent.click(submitButton);

    expect(onAddCard).toHaveBeenCalledWith('col-1', 'New Task', '');
  });

  it('should hide form after adding card', async () => {
    const onAddCard = vi.fn();
    render(
      <Column
        column={mockColumn}
        onRenameColumn={vi.fn()}
        onDeleteCard={vi.fn()}
        onAddCard={onAddCard}
      />,
    );

    const addButton = screen.getByRole('button', { name: /Add Card/i });
    fireEvent.click(addButton);

    const titleInput = screen.getByPlaceholderText('Card title');
    await userEvent.type(titleInput, 'New Task');

    const submitButton = screen.getByRole('button', { name: /^Add$/i });
    fireEvent.click(submitButton);

    expect(screen.queryByPlaceholderText('Card title')).not.toBeInTheDocument();
  });

  it('should hide form when Cancel is clicked', async () => {
    render(
      <Column
        column={mockColumn}
        onRenameColumn={vi.fn()}
        onDeleteCard={vi.fn()}
        onAddCard={vi.fn()}
      />,
    );

    const addButton = screen.getByRole('button', { name: /Add Card/i });
    fireEvent.click(addButton);

    expect(screen.getByPlaceholderText('Card title')).toBeInTheDocument();

    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    fireEvent.click(cancelButton);

    expect(screen.queryByPlaceholderText('Card title')).not.toBeInTheDocument();
  });

  it('should display empty state message when no cards', () => {
    const emptyColumn: ColumnType = {
      id: 'col-1',
      title: 'To Do',
      cardIds: [],
    };

    render(
      <Column
        column={emptyColumn}
        onRenameColumn={vi.fn()}
        onDeleteCard={vi.fn()}
        onAddCard={vi.fn()}
      />,
    );

    expect(screen.getByText('No cards yet')).toBeInTheDocument();
  });

  it('should not show empty state when form is shown', async () => {
    const emptyColumn: ColumnType = {
      id: 'col-1',
      title: 'To Do',
      cardIds: [],
    };

    render(
      <Column
        column={emptyColumn}
        onRenameColumn={vi.fn()}
        onDeleteCard={vi.fn()}
        onAddCard={vi.fn()}
      />,
    );

    const addButton = screen.getByRole('button', { name: /Add Card/i });
    fireEvent.click(addButton);

    expect(screen.queryByText('No cards yet')).not.toBeInTheDocument();
  });

  it('should render columns with minimum height', () => {
    const { container } = render(
      <Column
        column={mockColumn}
        onRenameColumn={vi.fn()}
        onDeleteCard={vi.fn()}
        onAddCard={vi.fn()}
      />,
    );

    const columnDiv = container.firstChild as HTMLElement;
    expect(columnDiv).toHaveClass('min-h-96');
  });

  it('should not show add button when form is shown', async () => {
    render(
      <Column
        column={mockColumn}
        onRenameColumn={vi.fn()}
        onDeleteCard={vi.fn()}
        onAddCard={vi.fn()}
      />,
    );

    const addButton = screen.getByRole('button', { name: /Add Card/i });
    fireEvent.click(addButton);

    // After clicking, the "Add Card" button should be replaced by form buttons
    expect(
      screen.queryByRole('button', { name: /^Add Card$/i }),
    ).not.toBeInTheDocument();
  });
});
