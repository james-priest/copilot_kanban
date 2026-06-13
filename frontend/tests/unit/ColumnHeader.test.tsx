import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ColumnHeader } from '@/components/ColumnHeader';

describe('ColumnHeader component', () => {
  it('should render column title', () => {
    render(<ColumnHeader title="To Do" />);
    expect(screen.getByText('To Do')).toBeInTheDocument();
  });

  it('should enter edit mode when clicked', () => {
    render(<ColumnHeader title="To Do" />);

    const titleElement = screen.getByText('To Do');
    fireEvent.click(titleElement);

    const input = screen.getByDisplayValue('To Do');
    expect(input).toBeInTheDocument();
  });

  it('should call onRename with new value on blur', async () => {
    const onRename = vi.fn();
    render(<ColumnHeader title="To Do" onRename={onRename} />);

    const titleElement = screen.getByText('To Do');
    fireEvent.click(titleElement);

    const input = screen.getByDisplayValue('To Do') as HTMLInputElement;
    await userEvent.clear(input);
    await userEvent.type(input, 'In Progress');

    fireEvent.blur(input);

    expect(onRename).toHaveBeenCalledWith('In Progress');
  });

  it('should call onRename when Enter is pressed', async () => {
    const onRename = vi.fn();
    render(<ColumnHeader title="To Do" onRename={onRename} />);

    const titleElement = screen.getByText('To Do');
    fireEvent.click(titleElement);

    const input = screen.getByDisplayValue('To Do') as HTMLInputElement;
    await userEvent.clear(input);
    await userEvent.type(input, 'New Title');
    await userEvent.keyboard('{Enter}');

    expect(onRename).toHaveBeenCalledWith('New Title');
  });

  it('should not call onRename if value unchanged', () => {
    const onRename = vi.fn();
    render(<ColumnHeader title="To Do" onRename={onRename} />);

    const titleElement = screen.getByText('To Do');
    fireEvent.click(titleElement);

    const input = screen.getByDisplayValue('To Do') as HTMLInputElement;
    fireEvent.blur(input);

    expect(onRename).not.toHaveBeenCalled();
  });

  it('should cancel edit when Escape is pressed', async () => {
    const onRename = vi.fn();
    render(<ColumnHeader title="To Do" onRename={onRename} />);

    const titleElement = screen.getByText('To Do');
    fireEvent.click(titleElement);

    const input = screen.getByDisplayValue('To Do') as HTMLInputElement;
    await userEvent.clear(input);
    await userEvent.type(input, 'New Title');
    await userEvent.keyboard('{Escape}');

    expect(onRename).not.toHaveBeenCalled();
    expect(screen.getByText('To Do')).toBeInTheDocument();
  });

  it('should trim whitespace when renaming', async () => {
    const onRename = vi.fn();
    render(<ColumnHeader title="To Do" onRename={onRename} />);

    const titleElement = screen.getByText('To Do');
    fireEvent.click(titleElement);

    const input = screen.getByDisplayValue('To Do') as HTMLInputElement;
    await userEvent.clear(input);
    await userEvent.type(input, '  New Title  ');
    await userEvent.keyboard('{Enter}');

    expect(onRename).toHaveBeenCalledWith('New Title');
  });

  it('should not rename if only whitespace entered', async () => {
    const onRename = vi.fn();
    render(<ColumnHeader title="To Do" onRename={onRename} />);

    const titleElement = screen.getByText('To Do');
    fireEvent.click(titleElement);

    const input = screen.getByDisplayValue('To Do') as HTMLInputElement;
    await userEvent.clear(input);
    await userEvent.type(input, '   ');
    await userEvent.keyboard('{Enter}');

    expect(onRename).not.toHaveBeenCalled();
  });

  it('should have proper styling on hover', () => {
    const { container } = render(<ColumnHeader title="To Do" />);

    const titleElement = screen.getByText('To Do').parentElement;
    expect(titleElement).toHaveClass('group');
  });

  it('should have cursor-pointer on title', () => {
    const { container } = render(<ColumnHeader title="To Do" />);

    const wrapper = screen.getByText('To Do').parentElement;
    expect(wrapper).toHaveClass('cursor-pointer');
  });
});
