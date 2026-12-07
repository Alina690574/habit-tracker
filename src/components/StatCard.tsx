
interface StatsCardsProps {
    totalHabits: number
    completedToday: number
    completionRate: number
}

function StatsCards({
    totalHabits,
    completedToday,
    completionRate
}: StatsCardsProps) {

    const stats = [
        {
            title: 'Total Habits',
            value: totalHabits,
            icon: '🎯'
        },
        {
            title: 'Completed Today',
            value: completedToday,
            icon: '✅'
        },
        {
            title: 'Completion Rate',
            value: `${completionRate}%`,
            icon: '📈'
        }
    ]

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {stats.map((stat) => (
                <div
                    key={stat.title}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"
                >
                    <p className="text-sm text-slate-500">
                        {stat.title}
                    </p>

                    <div className="flex justify-between items-center mt-3">
                        <h2 className="text-3xl font-bold text-slate-800">
                            {stat.value}
                        </h2>

                        <span className="text-2xl">
                            {stat.icon}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default StatsCards
