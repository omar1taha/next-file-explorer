
export function getFileIcon(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase();

  switch (ext) {
    case 'png':
    case 'jpg':
    case 'jpeg':
    case 'gif':
      return '🖼️'; // image icon
    case 'mp4':
    case 'webm':
      return '🎥'; // video icon
    case 'pdf':
      return '📄'; // pdf icon
    case 'txt':
      return '📃'; // text file icon
    case 'zip':
    case 'rar':
      return '🗜️'; // archive icon
    default:
      return '📁'; // generic file icon
  }
}