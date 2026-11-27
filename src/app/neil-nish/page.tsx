import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Not Found',
  robots: { index: false, follow: false },
};

// The hidden page was retired. Keep this route as a 404 so old links do not
// expose or attempt to load the deleted HTML file.
export default function NeilNishPage(): never {
  notFound();
}
