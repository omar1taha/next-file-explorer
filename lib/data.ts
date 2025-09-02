export type FileNode = {
  id: string;
  name: string;
  type: "file";
};

export type FolderNode = {
  id: string;
  name: string;
  type: "folder";
  children: Array<FolderNode | FileNode>;
};

export const root: FolderNode = {
  id: "root",
  name: "root",
  type: "folder",
  children: [
    { id: "folder-1", name: "Folder 1", type: "folder", children: [] },
    { id: "folder-2", name: "Folder 2", type: "folder", children: [] },
  ],
};

/**
 * Find folder by id recursively
 */
export function findFolder(
  id: string,
  current: FolderNode = root
): FolderNode | null {
  if (current.id === id) return current;
  for (const child of current.children) {
    if (child.type === "folder") {
      const result = findFolder(id, child);
      if (result) return result;
    }
  }
  return null;
}

/**
 * Find parent folder of a child node by child's id
 */
export function findParentFolder(
  childId: string,
  current: FolderNode = root,
  parent: FolderNode | null = null
): FolderNode | null {
  if (current.id === childId) return parent;

  for (const child of current.children) {
    if (child.type === "folder") {
      const result = findParentFolder(child.id, child, current);
      if (result) return result;
    }
  }

  return null;
}

/**
 * Get all files recursively, sorted by descending id (timestamp)
 */
export function getAllFilesSortedById(
  current: FolderNode = root
): FileNode[] {
  let files: FileNode[] = [];

  for (const child of current.children) {
    if (child.type === "file") {
      files.push(child);
    } else if (child.type === "folder") {
      files = files.concat(getAllFilesSortedById(child));
    }
  }

  // Sort files by descending id as number, newest first
  return files.sort((a, b) => Number(b.id) - Number(a.id));
}
