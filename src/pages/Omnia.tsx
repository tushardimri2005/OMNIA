import { Link } from 'react-router-dom'
import PageLayout from '@/components/PageLayout'
import GlassCard from '@/components/GlassCard'
import { 
  Sparkles, Mic, Users, Link2, CheckSquare, Calendar, 
  DollarSign, FileText, BookOpen, Target, Heart, 
  Plane, Folder, TrendingUp 
} from 'lucide-react'

interface DashboardCard {
  title: string
  description: string
  route: string
  icon: React.ReactNode
  gradient: string
}

const dashboardCards: DashboardCard[] = [
  {
    title: 'Lumina',
    description: 'AI Assistant with streaming chat',
    route: '/lumina',
    icon: <Sparkles className="w-8 h-8" />,
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Vox',
    description: 'Voice memos with AI transcription',
    route: '/vox',
    icon: <Mic className="w-8 h-8" />,
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Orbis',
    description: 'Contact manager',
    route: '/orbis',
    icon: <Users className="w-8 h-8" />,
    gradient: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'Beacon',
    description: 'Personal link hub',
    route: '/beacon',
    icon: <Link2 className="w-8 h-8" />,
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'Nexus',
    description: 'Task & project management',
    route: '/nexus',
    icon: <CheckSquare className="w-8 h-8" />,
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Chronos',
    description: 'Time tracking & calendar',
    route: '/chronos',
    icon: <Calendar className="w-8 h-8" />,
    gradient: 'from-red-500 to-pink-500',
  },
  {
    title: 'Flux',
    description: 'Finance & budget tracker',
    route: '/flux',
    icon: <DollarSign className="w-8 h-8" />,
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Prisma',
    description: 'Notes & ideas capture',
    route: '/prisma',
    icon: <FileText className="w-8 h-8" />,
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    title: 'Saga',
    description: 'Journal & diary',
    route: '/saga',
    icon: <BookOpen className="w-8 h-8" />,
    gradient: 'from-rose-500 to-pink-500',
  },
  {
    title: 'Aether',
    description: 'Goals & habits',
    route: '/aether',
    icon: <Target className="w-8 h-8" />,
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Elan',
    description: 'Health & wellness',
    route: '/elan',
    icon: <Heart className="w-8 h-8" />,
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    title: 'Voyageur',
    description: 'Travel planning',
    route: '/voyageur',
    icon: <Plane className="w-8 h-8" />,
    gradient: 'from-sky-500 to-blue-500',
  },
  {
    title: 'Porta',
    description: 'Document storage',
    route: '/porta',
    icon: <Folder className="w-8 h-8" />,
    gradient: 'from-slate-500 to-gray-500',
  },
]

export default function Omnia() {
  return (
    <PageLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-6xl font-display font-bold mb-4 aurora-text">
            OMNIA
          </h1>
          <p className="text-xl text-slate-400 font-serif">
            Your Personal Life Dashboard
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {dashboardCards.map((card, index) => (
            <Link key={card.route} to={card.route}>
              <GlassCard
                className="h-full hover:scale-105 transition-transform duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white mb-4`}>
                  {card.icon}
                </div>
                <h2 className="text-2xl font-display font-semibold mb-2 text-slate-100">
                  {card.title}
                </h2>
                <p className="text-slate-400 text-sm">
                  {card.description}
                </p>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}

