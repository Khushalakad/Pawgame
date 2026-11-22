import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
      <h2 className="text-3xl font-black text-white">404 - Arena Not Found</h2>
      <p className="text-xs text-slate-400 mt-2 mb-4">The arena room you are looking for does not exist.</p>
      <Link href="/" className="px-4 py-2 rounded-xl bg-cyan-500 font-bold text-slate-950 text-xs">
        Return to Spin Royale
      </Link>
    </div>
  );
}
