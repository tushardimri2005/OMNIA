import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'
import NavLink from '@/components/NavLink'
import { TrendingUp, ArrowLeft, Filter, Download } from 'lucide-react'

interface LedgerEntry {
  id: string
  date: string
  description: string
  category: string
  type: 'income' | 'expense'
  amount: number
  balance: number
}

export default function FluxLedger() {
  const [entries, setEntries] = useState<LedgerEntry[]>([
    {
      id: '1',
      date: new Date().toISOString().split('T')[0],
      description: 'Sample Transaction',
      category: 'Food',
      type: 'expense',
      amount: 50,
      balance: 950,
    },
  ])
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all')

  const filteredEntries = entries.filter(
    (entry) => filter === 'all' || entry.type === filter
  )

  const totalIncome = entries
    .filter((e) => e.type === 'income')
    .reduce((sum, e) => sum + e.amount, 0)
  const totalExpenses = entries
    .filter((e) => e.type === 'expense')
    .reduce((sum, e) => sum + e.amount, 0)

  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/flux">
              <button className="text-slate-400 hover:text-slate-200 transition-colors">
                <ArrowLeft className="w-6 h-6" />
              </button>
            </Link>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-display font-bold aurora-text">Flux Ledger</h1>
              <p className="text-slate-400">Detailed Financial Records</p>
            </div>
          </div>
          <NavLink to="/omnia">Back to Dashboard</NavLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <GlassCard>
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-slate-400 text-sm">Total Income</span>
            </div>
            <p className="text-3xl font-bold text-green-400">${totalIncome.toFixed(2)}</p>
          </GlassCard>
          <GlassCard>
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-red-400 rotate-180" />
              <span className="text-slate-400 text-sm">Total Expenses</span>
            </div>
            <p className="text-3xl font-bold text-red-400">${totalExpenses.toFixed(2)}</p>
          </GlassCard>
          <GlassCard>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-slate-400 text-sm">Net Balance</span>
            </div>
            <p
              className={`text-3xl font-bold ${
                totalIncome - totalExpenses >= 0 ? 'text-green-400' : 'text-red-400'
              }`}
            >
              ${(totalIncome - totalExpenses).toFixed(2)}
            </p>
          </GlassCard>
        </div>

        <GlassCard className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-slate-100">Transaction History</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-slate-400" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as typeof filter)}
                  className="bg-glass-bg border border-glass-border rounded-lg px-4 py-2 text-slate-100 focus:outline-none focus:border-aurora-blue"
                >
                  <option value="all">All</option>
                  <option value="income">Income</option>
                  <option value="expense">Expenses</option>
                </select>
              </div>
              <button className="px-4 py-2 bg-glass-bg border border-glass-border rounded-lg text-slate-300 hover:bg-glass-bg/50 transition-colors flex items-center gap-2">
                <Download className="w-5 h-5" />
                Export
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-glass-border">
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Date</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Description</th>
                  <th className="text-left py-3 px-4 text-slate-400 font-semibold">Category</th>
                  <th className="text-right py-3 px-4 text-slate-400 font-semibold">Amount</th>
                  <th className="text-right py-3 px-4 text-slate-400 font-semibold">Balance</th>
                </tr>
              </thead>
              <tbody>
                {filteredEntries.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-8 text-slate-400">
                      No transactions found
                    </td>
                  </tr>
                ) : (
                  filteredEntries.map((entry) => (
                    <tr
                      key={entry.id}
                      className="border-b border-glass-border/50 hover:bg-glass-bg/50 transition-colors"
                    >
                      <td className="py-3 px-4 text-slate-300">
                        {new Date(entry.date).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4 text-slate-200">{entry.description}</td>
                      <td className="py-3 px-4">
                        <span className="text-xs px-2 py-1 bg-aurora-blue/20 text-aurora-blue rounded">
                          {entry.category}
                        </span>
                      </td>
                      <td
                        className={`py-3 px-4 text-right font-semibold ${
                          entry.type === 'income' ? 'text-green-400' : 'text-red-400'
                        }`}
                      >
                        {entry.type === 'expense' ? '-' : '+'}${entry.amount.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-300">
                        ${entry.balance.toFixed(2)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </PageLayout>
  )
}

