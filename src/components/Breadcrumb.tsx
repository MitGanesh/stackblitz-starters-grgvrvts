import Link from 'next/link';

export default function Breadcrumb({ name }: { name?: string }) {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 md:space-x-3">
        <li>
          <div className="flex items-center">
            <Link
              href="/"
              className="text-sm font-medium text-primary-500 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 transition-colors duration-200"
            >
              Home/
            </Link>
          </div>
        </li>
        {name && (
          <>
            <li aria-current="page">
              <div className="flex items-center">
                <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300 capitalize truncate max-w-[180px] md:max-w-xs">
                  {name}
                </span>
              </div>
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}
