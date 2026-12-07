
import { supabase } from './supabase'
import type { Habit, HabitLog } from '../types/habit'

// Get logged-in user's ID
async function getCurrentUserId(): Promise<string> {
    const { data, error } = await supabase.auth.getUser()

    if (error || !data.user) {
        throw new Error('User is not authenticated')
    }

    return data.user.id
}

// 1. Get all habits
export async function getHabits(): Promise<Habit[]> {
    const userId = await getCurrentUserId()

    const { data, error } = await supabase
        .from('habits')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

    if (error) throw error

    return data as Habit[]
}

// 2. Add a new habit
export async function addHabit(name: string): Promise<Habit> {
    const userId = await getCurrentUserId()

    const { data, error } = await supabase
        .from('habits')
        .insert({
            name,
            user_id: userId
        })
        .select()
        .single()

    if (error) throw error

    return data as Habit
}

// 3. Update an existing habit
export async function updateHabit(
    id: string,
    name: string
): Promise<Habit> {
    const { data, error } = await supabase
        .from('habits')
        .update({ name })
        .eq('id', id)
        .select()
        .single()

    if (error) throw error

    return data as Habit
}

// 4. Delete a habit
export async function deleteHabit(id: string): Promise<void> {
    const { error } = await supabase
        .from('habits')
        .delete()
        .eq('id', id)

    if (error) throw error
}

// 5. Get habit logs
export async function getHabitLogs(): Promise<HabitLog[]> {
    const userId = await getCurrentUserId()

    const { data, error } = await supabase
        .from('habit_logs')
        .select('*')
        .eq('user_id', userId)
        .order('completed_date', { ascending: false })

    if (error) throw error

    return data as HabitLog[]
}

// 6. Add a habit completion log
export async function addHabitLog(
    habitId: string,
    completedDate: string,
    completed: boolean
): Promise<HabitLog> {
    const userId = await getCurrentUserId()

    const { data, error } = await supabase
        .from('habit_logs')
        .insert({
            habit_id: habitId,
            user_id: userId,
            completed_date: completedDate,
            completed
        })
        .select()
        .single()

    if (error) throw error

    return data as HabitLog
}

export async function toggleHabitCompletion(
  habitId: string,
  completed: boolean
): Promise<HabitLog> {
  const userId = await getCurrentUserId()

  
  const today = [
    new Date().getFullYear(),
    String(new Date().getMonth() + 1).padStart(2, '0'),
    String(new Date().getDate()).padStart(2, '0')
  ].join('-')

  const { data, error } = await supabase
    .from('habit_logs')
    .upsert(
      {
        habit_id: habitId,
        user_id: userId,
        completed_date: today,
        completed
      },
      {
        onConflict: 'habit_id,completed_date'
      }
    )
    .select()
    .single()

  if (error) throw error

  return data as HabitLog
}