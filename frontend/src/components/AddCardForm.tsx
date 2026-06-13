'use client';

import { useState } from 'react';

interface AddCardFormProps {
  columnId: string;
  onAdd: (title: string, details: string) => void;
  onCancel: () => void;
}

export function AddCardForm({ columnId, onAdd, onCancel }: AddCardFormProps) {
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim(), details.trim());
      setTitle('');
      setDetails('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow p-4 mb-3 border-l-4 border-secondary-purple"
    >
      <input
        type="text"
        placeholder="Card title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full px-2 py-1 mb-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-primary-blue"
        autoFocus
        required
      />
      <textarea
        placeholder="Details (optional)"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        className="w-full px-2 py-1 mb-2 border border-gray-300 rounded text-sm resize-none focus:outline-none focus:border-primary-blue"
        rows={2}
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 py-1 px-2 bg-secondary-purple hover:bg-opacity-90 text-white rounded text-sm font-medium transition-all"
        >
          Add
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-1 px-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded text-sm font-medium transition-all"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
