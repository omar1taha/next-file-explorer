'use client';

import { useEffect, useState } from 'react';

type FileNode = {
  id: string;
  name: string;
  type: 'file';
};

export default function RecentFilesPage() {
  const [files, setFiles] = useState<FileNode[]>([]);

  useEffect(() => {
    fetch('/api/recent')
      .then((res) => res.json())
      .then((data) => setFiles(data))
      .catch(console.error);
  }, []);

  return (
    <div className="p-6 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">Recent Files</h1>

      {files.length === 0 ? (
        <p className="text-gray-500">No recent files found.</p>
      ) : (
        <ul className="space-y-3">
          {files.map((file) => (
            <li
              key={file.id}
              className="flex justify-between items-center p-3 border rounded bg-white shadow-sm"
            >
              <span>{file.name}</span>
              <time
                dateTime={new Date(Number(file.id)).toISOString()}
                className="text-sm text-gray-500"
              >
                {new Date(Number(file.id)).toLocaleString()}
              </time>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
