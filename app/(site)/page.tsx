import { APP_DESCRIPTION, APP_NAME } from "@/config/website.config";

/** Placeholder home page, replaced when the Figma design is built. */
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center">
      <h1 className="text-3xl font-semibold text-heading">{APP_NAME}</h1>
      <p className="max-w-md text-muted">{APP_DESCRIPTION}</p>
    </main>
  );
}
