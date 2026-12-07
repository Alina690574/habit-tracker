
import { useEffect, useState, type FormEvent } from 'react'
import { useAuth } from '../context/AuthContext'
import {
    getHabits,
    addHabit,
    updateHabit,
    deleteHabit,
    getHabitLogs,
    toggleHabitCompletion
} from '../services/habitService'
import type { Habit, HabitLog } from '../types/habit'
import WeeklyProgress from '../components/WeeklyProgress'

function Dashboard() {
    const { user, signOut } = useAuth()

    const [habits, setHabits] = useState<Habit[]>([])
    const [logs, setLogs] = useState<HabitLog[]>([])
    const [name, setName] = useState('')
    const [editingId, setEditingId] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)

    const today = (() => {
        const d = new Date()
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    })()

    const completed = (id: string) =>
        logs.some(log =>
            log.habit_id === id &&
            log.completed_date === today &&
            log.completed
        )

    const done = habits.filter(h => completed(h.id)).length
    const remaining = habits.length - done
    const percentage = habits.length
        ? Math.round(done / habits.length * 100)
        : 0

    const loadData = async () => {
        try {
            const [h, l] = await Promise.all([
                getHabits(),
                getHabitLogs()
            ])
            setHabits(h)
            setLogs(l)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadData()
    }, [])

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        if (!name.trim()) return

        try {
            if (editingId) {
                await updateHabit(editingId, name.trim())
            } else {
                await addHabit(name.trim())
            }

            setName('')
            setEditingId(null)
            await loadData()
        } catch (error) {
            console.error(error)
            alert('Unable to save habit.')
        }
    }

    const handleEdit = (habit: Habit) => {
        setName(habit.name)
        setEditingId(habit.id)
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this habit?')) return

        try {
            await deleteHabit(id)
            await loadData()
        } catch (error) {
            console.error(error)
            alert('Unable to delete habit.')
        }
    }

    const handleToggle = async (id: string) => {
        try {
            await toggleHabitCompletion(id, !completed(id))
            await loadData()
        } catch (error) {
            console.error(error)
            alert('Unable to update habit.')
        }
    }

    const weeklyData = Array.from({ length: 7 }, (_, i) => {
        const date = new Date()
        date.setDate(date.getDate() - 6 + i)

        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

        return {
            day: date.toLocaleDateString('en-US', {
                weekday: 'short'
            }),
            completed: logs.filter(
                l => l.completed_date === key && l.completed
            ).length,
            total: habits.length
        }
    })

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 md:flex">

            <aside className="w-full bg-white border-r border-slate-200 p-6 md:fixed md:inset-y-0 md:w-64">
                <h1 className="text-2xl font-extrabold text-blue-600 mb-10">
                    Habitlog
                </h1>

                <p className="text-xs font-bold text-slate-400 mb-4">
                    MENU
                </p>

                <nav className="space-y-2">
                    <a href="#dashboard" className="block rounded-xl hover:bg-slate-100 p-3">
                        Dashboard
                    </a>
                    <a href="#habits" className="block rounded-xl hover:bg-slate-100 p-3">
                        My Habits
                    </a>
                    <a href="#weekly" className="block rounded-xl hover:bg-slate-100 p-3">
                        Weekly Progress
                    </a>
                </nav>

                <button
                    onClick={() => signOut()}
                    className="mt-8 w-full text-left p-3 rounded-xl text-red-500 hover:bg-red-50"
                >
                    ↪ Logout
                </button>
            </aside>

            <main className="w-full p-5 md:ml-64 md:p-9">

                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-2xl font-bold">Dashboard</h2>
                        <p className="text-sm text-slate-500">
                            {new Date().toDateString()}
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 grid place-items-center font-bold">
                            {user?.email?.[0]?.toUpperCase() || 'A'}
                        </div>
                        <div className="hidden sm:block">
                            <p className="font-semibold text-sm">My Account</p>
                            <p className="text-xs text-slate-500">
                                {user?.email}
                            </p>
                        </div>
                    </div>
                </header>

                <section
                    id="dashboard"
                    className="rounded-3xl bg-[#9bcaf5] text-[#17365d] p-7 md:p-10 mb-8 shadow-lg shadow-blue-100"
                >
                    <p className="text-blue-100 text-sm font-semibold mb-2">
                        DAILY ROUTINE
                    </p>
                    <h1 className="text-3xl md:text-4xl font-bold mb-3">
                        Welcome back
                    </h1>
                    <p className="text-blue-100">
                        Stay consistent and make today count.
                    </p>

                    <div className="mt-7">
                        <div className="flex justify-between text-sm mb-2">
                            <span>Today's progress</span>
                            <span>{percentage}%</span>
                        </div>
                        <div className="h-3 bg-white/25 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-white rounded-full transition-all"
                                style={{ width: `${percentage}%` }}
                            />
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
                    {[
                        { title: 'Total Habits', value: habits.length, icon: '▤', color: 'blue' },
                        { title: 'Completed', value: done, icon: '✓', color: 'green' },
                        { title: 'Remaining', value: remaining, icon: '◷', color: 'orange' },
                        { title: 'Completion Rate', value: `${percentage}%`, icon: '%', color: 'purple' }
                    ].map(item => (
                        <div key={item.title} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-sm text-slate-500">
                                        {item.title}
                                    </p>
                                    <h3 className="text-3xl font-bold mt-2">
                                        {item.value}
                                    </h3>
                                </div>
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${item.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                                    item.color === 'green' ? 'bg-green-50 text-green-600' :
                                        item.color === 'orange' ? 'bg-orange-50 text-orange-600' :
                                            'bg-purple-50 text-purple-600'
                                    }`}>
                                    {item.icon}
                                </div>
                            </div>
                        </div>
                    ))}
                </section>

                <section id="weekly" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-8">
                    <h2 className="text-xl font-bold mb-1">
                        Weekly Progress
                    </h2>
                    <p className="text-sm text-slate-500 mb-5">
                        Your habit completion over the last 7 days.
                    </p>
                    <WeeklyProgress weeklyData={weeklyData} />
                </section>

                <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-8">
                    <h2 className="text-xl font-bold mb-5">
                        Today's Summary
                    </h2>

                    <div className="flex flex-col sm:flex-row items-center gap-6">
                        <div className="w-28 h-28 rounded-full border-[10px] border-blue-100 flex items-center justify-center">
                            <span className="text-2xl font-bold text-blue-600">
                                {percentage}%
                            </span>
                        </div>

                        <div className="flex-1 grid grid-cols-2 gap-4 w-full">
                            <div className="bg-green-50 rounded-xl p-4">
                                <p className="text-sm text-green-700">
                                    ✓ Completed
                                </p>
                                <p className="text-2xl font-bold text-green-700">
                                    {done}
                                </p>
                            </div>

                            <div className="bg-orange-50 rounded-xl p-4">
                                <p className="text-sm text-orange-700">
                                    ◷ Remaining
                                </p>
                                <p className="text-2xl font-bold text-orange-700">
                                    {remaining}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="habits" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
                        <div>
                            <h2 className="text-xl font-bold">My Habits</h2>
                            <p className="text-sm text-slate-500">
                                Manage your daily routine.
                            </p>
                        </div>

                        <span className="text-sm bg-[#e3efff] text-[#17365d] px-4 py-2 rounded-full font-semibold">
                            {habits.length} Habits
                        </span>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-6">
                        <input
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="Enter a habit..."
                            className="flex-1 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400"
                        />

                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold">
                            {editingId ? 'Update Habit' : '+ Add Habit'}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditingId(null)
                                    setName('')
                                }}
                                className="bg-slate-100 px-4 py-3 rounded-xl"
                            >
                                Cancel
                            </button>
                        )}
                    </form>

                    {loading ? (
                        <p className="text-center py-8 text-slate-500">
                            Loading habits...
                        </p>
                    ) : habits.length === 0 ? (
                        <p className="text-center py-10 text-slate-500">
                            No habits yet. Add your first habit!
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {habits.map(habit => (
                                <div key={habit.id} className="flex flex-wrap items-center justify-between gap-4 p-4 border border-slate-100 rounded-xl hover:border-blue-200 hover:bg-blue-50/30 transition">
                                    <div className="flex items-center gap-3">
                                        <button
                                            onClick={() => handleToggle(habit.id)}
                                            className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${completed(habit.id)
                                                ? 'bg-green-500 border-green-500 text-white'
                                                : 'border-slate-300 text-transparent'
                                                }`}
                                        >
                                            ✓
                                        </button>

                                        <div>
                                            <h3 className="font-semibold">
                                                {habit.name}
                                            </h3>
                                            <p className="text-xs text-slate-500">
                                                {completed(habit.id)
                                                    ? 'Completed today'
                                                    : 'Not completed yet'}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleToggle(habit.id)}
                                            className="text-sm bg-green-50 text-green-700 px-3 py-2 rounded-lg hover:bg-green-100"
                                        >
                                            {completed(habit.id) ? 'Undo' : 'Complete'}
                                        </button>

                                        <button
                                            onClick={() => handleEdit(habit)}
                                            className="text-sm bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-100"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(habit.id)}
                                            className="text-sm bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <footer className="text-center text-sm text-slate-400 mt-8">
                    HabitTrack · Build better habits, one day at a time.
                </footer>

            </main>
        </div>
    )
}

export default Dashboard
