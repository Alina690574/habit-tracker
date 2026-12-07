
interface WeeklyProgressProps {
    weeklyData: {
        day: string
        completed: number
        total: number
    }[]
}

function WeeklyProgress({ weeklyData }: WeeklyProgressProps) {
    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-lg font-bold text-slate-800">
                Weekly Progress
            </h2>

            <p className="text-sm text-slate-500 mb-6">
                Your habit completion over the last 7 days.
            </p>

            <div className="space-y-5">
                {weeklyData.map(item => {
                    const percentage = item.total
                        ? Math.min(100, Math.round(item.completed / item.total * 100))
                        : 0

                    return (
                        <div key={item.day}>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-medium text-slate-700">
                                    {item.day}
                                </span>
                                <span className="text-slate-500">
                                    {item.completed}/{item.total} ({percentage}%)
                                </span>
                            </div>

                            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-blue-600 rounded-full transition-all"
                                    style={{ width: `${percentage}%` }}
                                />
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default WeeklyProgress
