// components/Header.tsx
import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-white border-b border-neutral-200">
      <div className="flex items-center justify-between pl-4 pr-4">
        {/* Left side: Search bar */}
        <div> <Image src="/tinycmo_logo.png" alt="TinyCMO Logo" width={100} height={100} />
          <span className="font-semibold text-primary-700 ml-2">TinyCMO</span></div>

        {/* Right side: User actions */}
        <div className="flex items-center gap-4">
          <button className="text-2xl p-1 rounded-full text-neutral-500 hover:text-neutral-700 transition-colors">
            <span>🔔</span>
          </button>
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
            <span className="font-semibold text-primary-700">JS</span>
          </div>
        </div>
      </div>
      <div className="flex">
      <div className="ml-auto relative pl-4 pr-4 pb-2">
          <span className="absolute inset-y-0 left-0 flex items-center pl-6">
            <svg className="w-5 h-5 text-neutral-400" viewBox="0 0 24 24" fill="none">
              <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search..."
            className="w-full max-w-xs py-2 pl-10 pr-4 text-neutral-700 bg-neutral-100 border border-transparent rounded-md focus:border-primary-500 focus:ring-primary-500 focus:outline-none focus:ring focus:ring-opacity-40"
          />
        </div>
        </div>
    </header>
  );
}