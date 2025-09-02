import Link from 'next/link';

interface BreadcrumbProps {
  path: Array<{ id: string; name: string }>;
}

export function Breadcrumb({ path }: BreadcrumbProps) {
  return (
    <nav className="text-sm text-gray-600 dark:text-gray-400" aria-label="Breadcrumb">
      <ol className="list-reset flex space-x-2">
        <li>
          <Link
            href="/"
            className="hover:underline text-blue-600 dark:text-blue-400"
          >
            📁 Root
          </Link>
          <span className="mx-2">/</span>
        </li>
        {path.map((folder, index) => {
          const isLast = index === path.length - 1;
          return (
            <li key={folder.id} className="flex items-center">
              {!isLast ? (
                <>
                  <Link
                    href={`/folder/${folder.id}`}
                    className="hover:underline text-blue-600 dark:text-blue-400"
                  >
                    {folder.name}
                  </Link>
                  <span className="mx-2">/</span>
                </>
              ) : (
                <span aria-current="page" className="font-semibold text-gray-900 dark:text-gray-100">
                  {folder.name}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
