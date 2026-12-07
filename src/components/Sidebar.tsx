
interface SidebarProps {
    onLogout: () => void
}

function Sidebar({ onLogout }: SidebarProps) {
    return (
        <aside className="w-full md:w-64 bg-white border-r border-slate-200 min-h-screen p-6">

            <h1 className="text-2xl font-bold text-indigo-600">
                HabitFlow
            </h1>

            <p className="text-sm text-slate-400 mt-1">
                Build better habits
            </p>

            <nav className="mt-10 space-y-3">

                <a
                    href="#dashboard"
                    className="block p-3 rounded-xl bg-indigo-50 text-indigo-600 font-semibold"
                >
                    Dashboard
                </a>

                <a
                    href="#habits"
                    className="block p-3 rounded-xl hover:bg-slate-100"
                >
                    My Habits
                </a>

                <a
                    href="#weekly"
                    className="block p-3 rounded-xl hover:bg-slate-100"
                >
                    Weekly Progress
                </a>

            </nav>

            <button
                onClick={onLogout}
                className="mt-10 w-full rounded-xl bg-red-50 text-red-600 p-3 hover:bg-red-100"
            >
                Logout
            </button>

        </aside>
    )
}

export default Sidebar
