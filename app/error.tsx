'use client';
import { button } from '@/components/ui/button';

export default function ErrorPage({ reset }: Readonly<{ error: Error & { digest?: string }; reset: () => void }>): React.JSX.Element {
  return <main className="wrap py-section"><h1 className="mb-6 text-4xl">This page did not load</h1><button type="button" className={button.primary} onClick={reset}>Try again</button></main>;
}
