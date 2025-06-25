import { nanoid } from 'nanoid';

export function generateCustomId(): string {
  const randomPart = nanoid(6);

  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0'); // Bulan dimulai dari 0
  const year = String(now.getFullYear()).slice(-2); // Ambil dua digit terakhir

  const datePart = `${day}-${month}-${year}`;

  return `${randomPart}${datePart}`;
}