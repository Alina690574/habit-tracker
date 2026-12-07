
import { useState } from 'react'

interface HabitFormProps {
    onAddHabit: (name: string, description: string) => void
}

function HabitForm({ onAddHabit }: HabitFormProps) {

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!name.trim()) return

        onAddHabit(name, description)

        setName('')
        setDescription('')
    }

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">

            <h2 className="text-xl font-bold text-slate-800 mb-5">
                Add New Habit
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <input
                    type="text"
                    placeholder="Enter habit name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                />

                <textarea
                    placeholder="Enter habit description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full p-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                    rows={3}
                />

                <button
                    type="submit"
                    className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition"
                >
                    + Add Habit
                </button>

            </form>

        </div>
    )
}

export default HabitForm
