import Link from "next/link";
import { button } from "@/components/ui/button";

export default function NotFound(): React.JSX.Element {
  return (
    <main className="wrap py-section">
      <h1 className="mb-6 text-4xl">Page not found</h1>
      <Link className={button.primary} href="/">
        Go to Henry’s page
      </Link>
    </main>
  );
}
