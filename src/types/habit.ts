
export interface Habit {
    id: string
    name: string
    created_at: string
    user_id: string
}

export interface CreateHabit {
    name: string
    user_id: string
}

export interface HabitLog {
    id: string
    habit_id: string
    user_id: string
    completed_date: string
    completed: boolean
}
