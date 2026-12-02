export default function Header({ name }) {
  return (
    <header className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800 sm:text-2xl">Welcome back, {name}!</h1>
          <p className="text-gray-500">Here's what's happening with your courses today.</p>
        </div>

        <div className="flex shrink-0 items-center gap-4">
          {/* Notification: dhibic cas oo dusha saaran (relative + absolute) */}
          <button className="relative rounded-full p-2 transition-colors hover:bg-gray-100" aria-label="Notifications">
            🔔
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-400 ring-2 ring-white" />
          </button>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple-400 to-pink-500 font-semibold text-white">
            {name[0]}
          </div>
        </div>
      </div>
    </header>
  );
}
