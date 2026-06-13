import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AddCardForm } from '@/components/AddCardForm';

describe('AddCardForm component', () => {
  it('should render form with title input', () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />);

    expect(screen.getByPlaceholderText('Card title')).toBeInTheDocument();
  });

  it('should render form with details textarea', () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />);

    expect(
      screen.getByPlaceholderText('Details (optional)'),
    ).toBeInTheDocument();
  });

  it('should render Add and Cancel buttons', () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />);

    expect(screen.getByRole('button', { name: /Add/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Cancel/i })).toBeInTheDocument();
  });

  it('should call onAdd with title and details when submitted', async () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />);

    const titleInput = screen.getByPlaceholderText('Card title');
    const detailsInput = screen.getByPlaceholderText('Details (optional)');

    await userEvent.type(titleInput, 'New Task');
    await userEvent.type(detailsInput, 'Task details');

    const addButton = screen.getByRole('button', { name: /Add/i });
    fireEvent.click(addButton);

    expect(onAdd).toHaveBeenCalledWith('New Task', 'Task details');
  });

  it('should not submit with empty title', async () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />);

    const addButton = screen.getByRole('button', { name: /Add/i });
    fireEvent.click(addButton);

    expect(onAdd).not.toHaveBeenCalled();
  });

  it('should submit with title but no details', async () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />);

    const titleInput = screen.getByPlaceholderText('Card title');
    await userEvent.type(titleInput, 'Title Only');

    const addButton = screen.getByRole('button', { name: /Add/i });
    fireEvent.click(addButton);

    expect(onAdd).toHaveBeenCalledWith('Title Only', '');
  });

  it('should call onCancel when Cancel button clicked', () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />);

    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    fireEvent.click(cancelButton);

    expect(onCancel).toHaveBeenCalled();
  });

  it('should trim whitespace from title', async () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />);

    const titleInput = screen.getByPlaceholderText('Card title');
    await userEvent.type(titleInput, '  Task with spaces  ');

    const addButton = screen.getByRole('button', { name: /Add/i });
    fireEvent.click(addButton);

    expect(onAdd).toHaveBeenCalledWith('Task with spaces', '');
  });

  it('should trim whitespace from details', async () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />);

    const titleInput = screen.getByPlaceholderText('Card title');
    const detailsInput = screen.getByPlaceholderText('Details (optional)');

    await userEvent.type(titleInput, 'Task');
    await userEvent.type(detailsInput, '  details with spaces  ');

    const addButton = screen.getByRole('button', { name: /Add/i });
    fireEvent.click(addButton);

    expect(onAdd).toHaveBeenCalledWith('Task', 'details with spaces');
  });

  it('should clear inputs after adding card', async () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />);

    const titleInput = screen.getByPlaceholderText(
      'Card title',
    ) as HTMLInputElement;
    const detailsInput = screen.getByPlaceholderText(
      'Details (optional)',
    ) as HTMLTextAreaElement;

    await userEvent.type(titleInput, 'Task');
    await userEvent.type(detailsInput, 'Details');

    const addButton = screen.getByRole('button', { name: /Add/i });
    fireEvent.click(addButton);

    expect(titleInput.value).toBe('');
    expect(detailsInput.value).toBe('');
  });

  it('should autofocus title input', () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />);

    const titleInput = screen.getByPlaceholderText('Card title');
    expect(titleInput).toHaveFocus();
  });

  it('should have proper styling', () => {
    const onAdd = vi.fn();
    const onCancel = vi.fn();

    const { container } = render(
      <AddCardForm columnId="col-1" onAdd={onAdd} onCancel={onCancel} />,
    );

    const form = container.querySelector('form');
    expect(form).toHaveClass('bg-white');
    expect(form).toHaveClass('rounded-lg');
    expect(form).toHaveClass('shadow');
  });
});
