import { useState } from 'react'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'
import NavLink from '@/components/NavLink'
import { Target, Plus, CheckCircle, Circle, Trash2, Flame } from 'lucide-react'

interface Goal {
  id: string
  title: string
  description?: string
  completed: boolean
  targetDate?: string
  category: 'goal' | 'habit'
}

export default function Aether() {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      title: 'Sample Goal',
      description: 'This is a sample goal',
      completed: false,
      category: 'goal',
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<Omit<Goal, 'id'>>({
    title: '',
    description: '',
    completed: false,
    category: 'goal',
    targetDate: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newGoal: Goal = {
      ...formData,
      id: Date.now().toString(),
    }
    setGoals((prev) => [...prev, newGoal])
    setFormData({
      title: '',
      description: '',
      completed: false,
      category: 'goal',
      targetDate: '',
    })
    setShowForm(false)
  }

  const toggleGoal = (id: string) => {
    setGoals((prev) =>
      prev.map((goal) => (goal.id === id ? { ...goal, completed: !goal.completed } : goal))
    )
  }

  const deleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((goal) => goal.id !== id))
  }

  const goalsList = goals.filter((g) => g.category === 'goal')
  const habitsList = goals.filter((g) => g.category === 'habit')

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
              <Target className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold aurora-text">Aether</h1>
              <p className="text-slate-400">Goals & Habits</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Goal/Habit
            </button>
            <NavLink to="/omnia">Back to Dashboard</NavLink>
          </div>
        </div>

        {showForm && (
          <GlassCard className="mb-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
              <textarea
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-aurora-blue"
              />
              <div className="grid grid-cols-2 gap-4">
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as 'goal' | 'habit' })}
                  className="bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-aurora-blue"
                >
                  <option value="goal">Goal</option>
                  <option value="habit">Habit</option>
                </select>
                <input
                  type="date"
                  placeholder="Target Date"
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                  className="bg-glass-bg border border-glass-border rounded-lg px-4 py-3 text-slate-100 focus:outline-none focus:border-aurora-blue"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-2 bg-glass-bg border border-glass-border rounded-lg text-slate-300 hover:bg-glass-bg/50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </GlassCard>
        )}

        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-aurora-blue" />
              <h2 className="text-2xl font-semibold text-slate-100">Goals</h2>
            </div>
            <div className="space-y-4">
              {goalsList.length === 0 ? (
                <GlassCard className="text-center py-8">
                  <p className="text-slate-400">No goals yet. Add one to get started!</p>
                </GlassCard>
              ) : (
                goalsList.map((goal) => (
                  <GlassCard key={goal.id}>
                    <div className="flex items-start gap-4">
                      <button onClick={() => toggleGoal(goal.id)} className="mt-1">
                        {goal.completed ? (
                          <CheckCircle className="w-6 h-6 text-green-400" />
                        ) : (
                          <Circle className="w-6 h-6 text-slate-400" />
                        )}
                      </button>
                      <div className="flex-1">
                        <h3
                          className={`text-xl font-semibold mb-2 ${
                            goal.completed ? 'line-through text-slate-500' : 'text-slate-100'
                          }`}
                        >
                          {goal.title}
                        </h3>
                        {goal.description && (
                          <p className="text-slate-400 mb-2">{goal.description}</p>
                        )}
                        {goal.targetDate && (
                          <p className="text-sm text-slate-500">
                            Target: {new Date(goal.targetDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => deleteGoal(goal.id)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </GlassCard>
                ))
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <Flame className="w-5 h-5 text-orange-400" />
              <h2 className="text-2xl font-semibold text-slate-100">Habits</h2>
            </div>
            <div className="space-y-4">
              {habitsList.length === 0 ? (
                <GlassCard className="text-center py-8">
                  <p className="text-slate-400">No habits yet. Add one to build consistency!</p>
                </GlassCard>
              ) : (
                habitsList.map((habit) => (
                  <GlassCard key={habit.id}>
                    <div className="flex items-start gap-4">
                      <button onClick={() => toggleGoal(habit.id)} className="mt-1">
                        {habit.completed ? (
                          <CheckCircle className="w-6 h-6 text-green-400" />
                        ) : (
                          <Circle className="w-6 h-6 text-slate-400" />
                        )}
                      </button>
                      <div className="flex-1">
                        <h3
                          className={`text-xl font-semibold mb-2 ${
                            habit.completed ? 'line-through text-slate-500' : 'text-slate-100'
                          }`}
                        >
                          {habit.title}
                        </h3>
                        {habit.description && (
                          <p className="text-slate-400">{habit.description}</p>
                        )}
                      </div>
                      <button
                        onClick={() => deleteGoal(habit.id)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </GlassCard>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}

