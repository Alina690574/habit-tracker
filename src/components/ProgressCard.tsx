
interface ProgressCardProps {
    completed: number
    total: number
}

function ProgressCard({ completed, total }: ProgressCardProps) {

    const progress = total > 0
        ? Math.round((completed / total) * 100)
        : 0

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-8">

            <div className="flex justify-between items-center mb-4">
                <div>
                    <h2 className="text-lg font-bold text-slate-800">
                        Today's Progress
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                        Keep going! You're doing great.
                    </p>
                </div>

                <span className="text-2xl font-bold text-indigo-600">
                    {progress}%
                </span>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-3">
                <div
                    className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <p className="text-sm text-slate-500 mt-3">
                {completed} of {total} habits completed today
            </p>

        </div>
    )
}

export default ProgressCard
