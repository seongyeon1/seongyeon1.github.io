import Link from "next/link";

const NotFound = () => {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6">
      <p className="mb-6 text-8xl font-extrabold tabular-nums text-zinc-200 dark:text-zinc-800">404</p>
      <h1 className="mb-2 text-balance text-xl font-bold text-zinc-900 dark:text-zinc-100">
        Page not found
      </h1>
      <p className="mb-8 text-pretty text-zinc-500 dark:text-zinc-400">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 py-2.5 pl-4 pr-5 text-sm font-medium text-white transition-[background-color,scale] duration-150 ease-out-expo hover:bg-zinc-700 active:scale-[0.96] dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
