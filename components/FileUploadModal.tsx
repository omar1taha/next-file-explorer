'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";

export function FileUploadModal({ folderId, onClose }: { folderId: string; onClose: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit() {
    if (!file) {
      alert("Please select a file to upload.");
      return;
    }

    const formData = new FormData();

    formData.append("file", file, file.name);

    if (name.trim()) {
      const ext = file.name.split(".").pop() || "";
      const finalName = name.trim().endsWith(`.${ext}`) ? name.trim() : `${name.trim()}.${ext}`;
      formData.append("name", finalName);
    }

    setLoading(true);
    const res = await fetch(`/api/files/${folderId}`, {
      method: "POST",
      body: formData,
    });
    setLoading(false);

    if (res.ok) {
      onClose();
      router.refresh();
    } else {
      const { error } = await res.json();
      alert(error || "Upload failed");
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white dark:bg-gray-800 rounded p-4 w-full max-w-sm space-y-4 text-gray-900 dark:text-gray-100">
        <h2 className="text-lg font-semibold">Upload File</h2>
        <input
          type="text"
          placeholder="Optional file name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 px-2 py-1 rounded bg-white dark:bg-gray-700 dark:text-white"
        />
        <input
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="w-full"
          accept="image/*,video/*,application/pdf,text/*"
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="text-sm px-3 py-1 text-gray-700 dark:text-gray-300 hover:underline"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </div>
    </div>
  );
}
