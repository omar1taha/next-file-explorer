import { findFolder } from '@/lib/data';
import { CreateFolderButton } from '@/components/CreateFolderButton';
import { FolderList } from '@/components/FolderList';
import { DarkModeToggle } from '@/components/DarkModeToggle';

export default function Home() {
  const folder = findFolder('root');

  return (
    <div className="space-y-4 dark:bg-gray-900 dark:text-white min-h-screen p-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">{folder?.name}</h1>
        <CreateFolderButton parentId="root" />
      </div>
      {folder && <FolderList nodes={folder.children} />}
    </div>
  );
}
