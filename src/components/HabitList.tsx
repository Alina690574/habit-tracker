
export interface Habit {
    id: string
    name: string
    description?: string
    completed: boolean
}

interface HabitListProps {
    habits: Habit[]
    onToggle: (id: string) => void
    onDelete: (id: string) => void
    onEdit: (id: string, name: string, description: string) => void
}

function HabitList({
    habits,
    onToggle,
    onDelete,
    onEdit
}: HabitListProps) {

    const handleEdit = (habit: Habit) => {
        const newName = window.prompt('Enter new habit name:', habit.name)

        if (newName === null || !newName.trim()) return

        const newDescription = window.prompt(
            'Enter new description:',
            habit.description || ''
        )

        if (newDescription === null) return

        onEdit(habit.id, newName.trim(), newDescription)
    }

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">

            <h2 className="text-xl font-bold text-slate-800 mb-5">
                My Habits
            </h2>

            {habits.length === 0 ? (
                <p className="text-slate-400 text-center py-8">
                    No habits added yet. Start by adding your first habit!
                </p>
            ) : (
                <div className="space-y-4">

                    {habits.map((habit) => (
                        <div
                            key={habit.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-slate-100"
                        >

                            <div className="flex items-center gap-3">

                                <input
                                    type="checkbox"
                                    checked={habit.completed}
                                    onChange={() => onToggle(habit.id)}
                                    className="w-5 h-5 accent-indigo-600"
                                />

                                <div>
                                    <h3 className={`font-semibold ${habit.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                                        {habit.name}
                                    </h3>

                                    <p className="text-sm text-slate-400">
                                        {habit.description}
                                    </p>
                                </div>

                            </div>

                            <div className="flex gap-2">

                                <button
                                    onClick={() => handleEdit(habit)}
                                    className="px-4 py-2 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => onDelete(habit.id)}
                                    className="px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    )
}

export default HabitList
