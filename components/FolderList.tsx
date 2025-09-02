import type { FolderNode, FileNode } from "@/lib/data";
import { FolderItem } from "./FolderItem";
import { getFileIcon } from "@/lib/utils";

interface FolderListProps {
  nodes: Array<FolderNode | FileNode>;
}

export function FolderList({ nodes }: FolderListProps) {
  if (!nodes.length) {
    return <p className="text-gray-500 dark:text-gray-400">(empty)</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {nodes.map((node) =>
        node.type === "folder" ? (
          <FolderItem key={node.id} folder={node} />
        ) : (
          <li
            key={node.id}
            className="block border p-2 rounded bg-white dark:bg-gray-800 dark:border-gray-700 flex items-center gap-2 text-black dark:text-white"
          >
            <span>{getFileIcon(node.name)}</span>
            <span>{node.name}</span>
          </li>
        )
      )}
    </ul>
  );
}
