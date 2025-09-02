import Link from 'next/link';
import { findFolder, findParentFolder } from '@/lib/data';
import { CreateFolderButton } from '@/components/CreateFolderButton';
import { FolderList } from '@/components/FolderList';
import { Breadcrumb } from '@/components/Breadcrumb';

interface Props {
  params: { id: string };
}

interface BreadcrumbPathItem {
  id: string;
  name: string;
}

export default function FolderPage({ params }: Props) {
  const folder = findFolder(params.id);
  const parent = findParentFolder(params.id);

  if (!folder) {
    return (
      <p className="text-red-500 dark:text-red-400 p-4">Folder not found</p>
    );
  }

  const breadcrumbPath = buildPath(params.id);

  return (
    <div className="space-y-4 dark:bg-gray-900 dark:text-white min-h-screen p-4">
       <div className="flex items-center gap-4">
        {/* Breadcrumb */}
        <Breadcrumb path={breadcrumbPath} />

        {/* Back Button */}
        {parent && (
          <Link
            href={`/folder/${parent.id}`}
            className="text-sm inline-flex items-center px-3 py-1 rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            ← Back
          </Link>
        )}
      </div>

      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">{folder.name}</h1>
        <CreateFolderButton parentId={params.id} />
      </div>

      <FolderList nodes={folder.children} />
    </div>
  );
}

// Helper to build path
function buildPath(id: string): BreadcrumbPathItem[] {
  const path: BreadcrumbPathItem[] = [];
  let currentId = id;

  while (true) {
    const folder = findFolder(currentId);
    if (!folder) break;

    path.unshift({ id: folder.id, name: folder.name });

    const parent = findParentFolder(currentId);
    if (!parent) break;

    currentId = parent.id;
  }

  return path.filter((item) => item.id !== 'root');
}
