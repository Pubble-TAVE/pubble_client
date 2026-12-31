const KILOBYTE = 1024;
const sizeUnits = ['B', 'KB', 'MB', 'GB'];

export function getFileExtension(fileName: string) {
  const dotIndex = fileName.lastIndexOf('.');
  return dotIndex > 0 ? fileName.slice(dotIndex + 1).toUpperCase() : '';
}

export function formatFileSize(bytes: number) {
  let size = bytes;
  let unitIndex = 0;
  while (size >= KILOBYTE && unitIndex < sizeUnits.length - 1) {
    size /= KILOBYTE;
    unitIndex += 1;
  }
  return `${Number(size.toFixed(1))}${sizeUnits[unitIndex]}`;
}

export function formatDuration(seconds: number) {
  const total = Math.floor(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const rest = String(total % 60).padStart(2, '0');
  return hours > 0 ? `${hours}:${String(minutes).padStart(2, '0')}:${rest}` : `${minutes}:${rest}`;
}
