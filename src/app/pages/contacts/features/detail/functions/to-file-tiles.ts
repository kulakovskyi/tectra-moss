import { ContactFile } from '@moss-api/contacts';
import { ContactFileTile } from '../types/contact-file-tile.interface';
import { fileIcon } from './file-icon';

export function toFileTiles(files: readonly ContactFile[]): ContactFileTile[] {
  let images = 0;
  return files.map((file) => {
    const isImage = file.type.startsWith('image/');
    const tile: ContactFileTile = {
      file,
      icon: fileIcon(file.type, file.name),
      imageIndex: isImage ? images : null,
    };
    images += isImage ? 1 : 0;
    return tile;
  });
}
