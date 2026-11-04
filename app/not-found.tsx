import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex h-dvh flex-col justify-center px-16 text-white">
      <p className="text-xs tracking-[0.18em] text-white/50 uppercase">Missing</p>
      <h1 className="mt-3 text-4xl font-light">That column is empty.</h1>
      <Link href="/" className="mt-8 text-white/80 underline decoration-white/30 underline-offset-4">
        Back to the menu
      </Link>
    </main>
  );
}
