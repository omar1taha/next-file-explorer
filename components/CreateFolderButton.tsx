'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Props = {
  parentId: string;
};

export function CreateFolderButton({ parentId }: Props) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const router = useRouter();

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="border px-2 py-1 rounded bg-white dark:bg-gray-800 dark:text-white dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
      >
        + Folder
      </button>

      {open && (
        <form
          className="fixed inset-0 flex items-center justify-center bg-black/40"
          onSubmit={async (e) => {
            e.preventDefault();
            const trimmed = name.trim();
            if (trimmed) {
              await fetch(`/api/folders/${parentId}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: trimmed }),
              });
              router.refresh();
            }
            setOpen(false);
            setName('');
          }}
        >
          <div className="bg-white dark:bg-gray-800 p-4 rounded space-y-2 w-72">
            <input
              autoFocus
              name="name"
              className="border border-gray-300 dark:border-gray-600 p-1 rounded w-full bg-white dark:bg-gray-700 dark:text-white"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className="flex gap-2 justify-end">
              <button
                type="submit"
                className="border px-2 py-1 rounded bg-gray-100 dark:bg-gray-700 dark:text-white dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                Create
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="border px-2 py-1 rounded bg-gray-100 dark:bg-gray-700 dark:text-white dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}
    </>
  );
}
