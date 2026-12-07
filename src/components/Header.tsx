
interface HeaderProps {
    email?: string
}

function Header({ email }: HeaderProps) {
    const today = new Date()

    const formattedDate = today.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })

    return (
        <header className="mb-8">
            <p className="text-sm text-slate-500">
                Habit Tracker Dashboard
            </p>

            <h1 className="text-3xl font-bold text-slate-800 mt-2">
                Welcome Back! 👋
            </h1>

            <p className="text-slate-500 mt-2">
                {email}
            </p>

            <p className="text-sm text-slate-400 mt-1">
                {formattedDate}
            </p>
        </header>
    )
}

export default Header
