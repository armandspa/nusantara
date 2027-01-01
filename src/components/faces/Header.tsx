export default function Header() {
    return (<>
    
<header className="border-b border-gray-100 bg-white">
  <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8">

    {/* <!-- Logo --> */}
    <a  className="flex items-center gap-2">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-500 text-xl font-bold text-white">
        N
      </div>

      <div>
        <h1 className="text-xl font-bold tracking-wide text-gray-800">
          OUR<span className="text-sky-500">NEWS</span>
        </h1>
        <p className="text-[10px] uppercase tracking-[2px] text-gray-400">
          Information & Inspiration
        </p>
      </div>
    </a>

    {/* <!-- Description --> */}
    <div className="text-center sm:text-right">
      <p className="text-sm font-medium text-gray-700">
        Welcome to Our News
      </p>
      <p className="mt-1 text-xs text-gray-400">
        Discover stories, ideas, and the latest information.
      </p>
    </div>

  </div>

  {/* <!-- Decorative Line --> */}
  <div className="h-1 w-full bg-gradient-to-r from-sky-300 via-sky-500 to-sky-300"></div>
</header>
</>)
}