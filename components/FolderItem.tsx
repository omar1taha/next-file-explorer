'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { FolderNode } from '@/lib/data';
import { FileUploadModal } from './FileUploadModal';

interface Props {
  folder: FolderNode;
}

export function FolderItem({ folder }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <li className="border p-3 rounded bg-white dark:bg-gray-800 dark:border-gray-700 flex items-center justify-between">
      <Link
        href={`/folder/${folder.id}`}
        className="text-blue-600 hover:underline dark:text-blue-400 dark:hover:text-blue-600"
      >
        📁 {folder.name}
      </Link>
      <button
        onClick={() => setOpen(true)}
        title="Add file"
        className="text-blue-500 text-xl hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-600 transition"
      >
        ➕
      </button>

      {open && <FileUploadModal folderId={folder.id} onClose={() => setOpen(false)} />}
    </li>
  );
}
